"""Build data/chest-organs.js: approximate organ isosurfaces for the Week 1 interactive volume-rendering slide.

Pipeline:
  1. chest-ct-128.vti (see make_chest_data.py) -> NIfTI. The file has no orientation metadata; the affine
     diag(-sx, sy, -sz) (index axes = patient Left, Anterior, Inferior) is inferred from renderings and is
     confirmed by the segmentation itself (liver on the right, spleen on the left, T1..L2 in head-to-foot order).
  2. TotalSegmentator (Wasserthal et al., Radiology: AI 2023), --fast (3 mm model), on CPU. This is an automatic
     segmentation of a downsampled scan, not a clinical one; surfaces are approximate.
  3. Per group of labels: Gaussian-smoothed mask (sigma 0.7 voxel), marching cubes at 0.5, decimation, then
     vertices mapped to the renderer's world space (see tex() in libs/volren.js) and quantized to uint16.

Usage (in a venv with TotalSegmentator, pyvista and scikit-image installed):
  python data/make_chest_organs.py [path/to/chest-ct-128.vti] [path/to/existing/seg.nii]
"""

import base64, json, sys, tempfile, zlib
from pathlib import Path

import nibabel as nib
import numpy as np
import pyvista as pv
from scipy.ndimage import gaussian_filter
from skimage.measure import marching_cubes

SRC = Path(sys.argv[1] if len(sys.argv) > 1 else Path.home() / "src/vis-book/data/small/chest-ct-128.vti")
SEG = Path(sys.argv[2]) if len(sys.argv) > 2 else None
DST = Path(__file__).resolve().parent / "chest-organs.js"

# (label shown on the slide, colour, on by default, TotalSegmentator 'total' class names, target triangles)
GROUPS = [
    ("Lungs", "#f2a7b0", False, ["lung_upper_lobe_left", "lung_lower_lobe_left", "lung_upper_lobe_right",
                                  "lung_middle_lobe_right", "lung_lower_lobe_right"], 24000),
    ("Heart", "#c62828", True, ["heart", "atrial_appendage_left"], 8000),
    ("Arteries", "#ff5252", True, ["aorta", "brachiocephalic_trunk", "subclavian_artery_right",
                                    "subclavian_artery_left", "common_carotid_artery_right",
                                    "common_carotid_artery_left"], 8000),
    ("Veins", "#3f6fd8", True, ["superior_vena_cava", "inferior_vena_cava", "brachiocephalic_vein_left",
                                 "brachiocephalic_vein_right", "pulmonary_vein", "portal_vein_and_splenic_vein"], 8000),
    ("Airway", "#7fd3e8", True, ["trachea"], 3000),
    ("Esophagus", "#d9a066", False, ["esophagus"], 3000),
    ("Liver", "#8d4b2a", True, ["liver"], 10000),
    ("Spleen", "#7b3f9e", True, ["spleen"], 4000),
    ("Stomach", "#e8b04a", True, ["stomach"], 5000),
    ("Kidneys (partial)", "#a0522d", False, ["kidney_left", "kidney_right", "adrenal_gland_left",
                                             "adrenal_gland_right"], 3000),
    ("Spinal cord", "#f5e050", False, ["spinal_cord"], 3000),
    ("Skeleton", "#ece6d2", False, [f"vertebrae_{v}" for v in ["C7"] + [f"T{i}" for i in range(1, 13)] +
                                    ["L1", "L2"]] + [f"rib_{s}_{i}" for s in ("left", "right") for i in range(1, 13)]
                                   + ["sternum", "costal_cartilages", "clavicula_left", "clavicula_right",
                                      "scapula_left", "scapula_right", "humerus_left", "humerus_right"], 40000),
]

vol = pv.read(SRC)
nx, ny, nz = vol.dimensions
sp = vol.spacing
ct = vol.point_data["CT"].reshape(nz, ny, nx).transpose(2, 1, 0).astype(np.int16)  # (x, y, z)

if SEG is None:
    from totalsegmentator.python_api import totalsegmentator
    tmp = Path(tempfile.mkdtemp())
    nib.save(nib.Nifti1Image(ct, np.diag([-sp[0], sp[1], -sp[2], 1.0])), tmp / "chest.nii.gz")
    totalsegmentator(tmp / "chest.nii.gz", tmp / "seg.nii", fast=True, ml=True, device="cpu")
    SEG = tmp / "seg.nii"
labels = np.asarray(nib.load(SEG).dataobj).astype(np.int16)
assert labels.shape == ct.shape, (labels.shape, ct.shape)
from totalsegmentator.map_to_binary import class_map
name_to_id = {v: k for k, v in class_map["total"].items()}

# World space of libs/volren.js: half extents h, p = (t - 0.5) * 2h with t = (u.x, 1 - u.z, u.y),
# u = voxel texture coordinate ((i + 0.5) / n).
ext = np.array([nx * sp[0], ny * sp[1], nz * sp[2]])
m = ext.max()
h = np.array([ext[0], ext[2], ext[1]]) / m / 2

meta, chunks, off = [], [], 0
for name, color, on, classes, target in GROUPS:
    mask = np.isin(labels, [name_to_id[c] for c in classes]).astype(np.float32)
    if mask.sum() == 0:
        print("empty:", name); continue
    f = gaussian_filter(np.pad(mask, 2), 0.7)
    verts, faces, _, _ = marching_cubes(f, 0.5)
    verts -= 2  # undo padding
    mesh = pv.PolyData(verts, np.hstack([np.full((len(faces), 1), 3), faces]).astype(np.int64))
    if mesh.n_cells > target:
        mesh = mesh.decimate_pro(1 - target / mesh.n_cells, preserve_topology=True)
    mesh = mesh.smooth_taubin(n_iter=20, pass_band=0.1)
    v = np.asarray(mesh.points)
    fc = mesh.faces.reshape(-1, 4)[:, 1:]
    u = (v + 0.5) / np.array([nx, ny, nz])
    t = np.stack([u[:, 0], 1 - u[:, 2], u[:, 1]], 1)
    p = (t - 0.5) * 2 * h
    q = np.clip(np.rint((p / (2 * h) + 0.5) * 65535), 0, 65535).astype(np.uint16)
    assert len(q) < 65536, name
    pos_b, idx_b = q.tobytes(), fc.astype(np.uint16).tobytes()
    meta.append({"name": name, "color": color, "on": on, "nv": len(q), "nt": len(fc),
                 "pos": off, "idx": off + len(pos_b)})
    off += len(pos_b) + len(idx_b)
    chunks += [pos_b, idx_b]
    print(f"{name:20s} {len(q):6d} verts {len(fc):6d} tris")

payload = base64.b64encode(zlib.compress(b"".join(chunks), 9)).decode("ascii")
DST.write_text("// Generated by data/make_chest_organs.py; do not edit.\n"
               f"const CHEST_ORGANS = {json.dumps({'half': h.tolist(), 'groups': meta})};\n"
               f'CHEST_ORGANS.b64 = "{payload}";\n')
print(f"-> {DST} ({DST.stat().st_size / 1e6:.2f} MB)")
