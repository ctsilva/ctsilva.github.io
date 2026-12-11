// Minimal WebGL2 volume renderer with optional organ surfaces, for a reveal.js slide. No dependencies.
// Usage: VolRen.mount(containerElement, CHEST_CT, CHEST_ORGANS)
//   CHEST_CT     from data/chest-ct.js     (make_chest_data.py): the CT volume, ray cast.
//   CHEST_ORGANS from data/chest-organs.js (make_chest_organs.py): triangle meshes, rasterized first; the ray
//                caster stops at their depth, so volume in front of a surface still covers it.
// Transfer functions are the three panels of ~/src/vis-book/tools/figs/volume.py, in the file's CT numbers.
(function () {
  "use strict";

  const PRESETS = {
    "Bone": [[-200, "#000000", 0.0], [200, "#e8e0c0", 0.0], [300, "#e8e0c0", 0.8], [900, "#fffbe8", 1.0]],
    "Bone + tissue": [[-200, "#000000", 0.0], [-20, "#8b1a1a", 0.0], [40, "#a02a2a", 0.03], [150, "#b04040", 0.06],
                      [250, "#d8cf9a", 0.5], [400, "#fffbe8", 0.95], [900, "#fffbe8", 1.0]],
    "Soft tissue": [[-200, "#000000", 0.0], [-20, "#8b1a1a", 0.0], [30, "#a8321f", 0.12], [120, "#c8553a", 0.35],
                    [250, "#e6c9a0", 0.6], [400, "#fffbe8", 0.95], [900, "#fffbe8", 1.0]],
    "MIP": null,
  };
  // Camera constants shared by both passes, as GLSL float literals. FOV = tan(half the view angle).
  const NEAR = "0.05", FAR = "10.0", FOV = "0.42";

  // ---- Pass 1: organ surfaces into an offscreen colour + depth target ----
  const MESH_VS = `#version 300 es
  in vec3 pos; in vec3 nrm;
  uniform mat3 rot; uniform float dist;
  out vec3 wp; out vec3 wn;
  void main() {
    wp = pos; wn = nrm;
    vec3 v = transpose(rot) * (pos - rot * vec3(0.0, 0.0, dist));   // world -> camera
    const float N = ${NEAR}, F = ${FAR};
    gl_Position = vec4(v.xy / ${FOV}, -(F + N) / (F - N) * v.z - 2.0 * F * N / (F - N), -v.z);
  }`;
  const MESH_FS = `#version 300 es
  precision highp float;
  in vec3 wp; in vec3 wn; out vec4 o;
  uniform vec3 color; uniform vec3 eye; uniform float clipZ;
  void main() {
    if (wp.z > clipZ) discard;
    vec3 n = normalize(wn), L = normalize(eye - wp);
    float d = abs(dot(n, L));
    o = vec4(color * (0.25 + 0.75 * d) + 0.18 * pow(d, 40.0), 1.0);
  }`;

  // ---- Pass 2: full-screen ray caster ----
  const VS = `#version 300 es
  in vec2 pos; out vec2 ndc;
  void main() { ndc = pos; gl_Position = vec4(pos, 0.0, 1.0); }`;
  const FS = `#version 300 es
  precision highp float; precision highp sampler3D;
  in vec2 ndc; out vec4 outColor;
  uniform sampler3D vol; uniform sampler2D tf; uniform sampler2D meshCol; uniform sampler2D meshDepth;
  uniform mat3 rot; uniform float dist; uniform vec3 half_; uniform float clipZ; uniform vec2 res;
  uniform int mip; uniform int volOn; uniform float opScale; uniform float mipLo; uniform float mipHi;
  const float STEP = 1.0 / 450.0; const float REF = 1.0 / 128.0;
  const float N = ${NEAR}, F = ${FAR};

  // World axes: x = volume x, y (up) = -volume z (head at the top), z (toward viewer) = -volume y (anterior view).
  vec3 tex(vec3 p) { vec3 t = p / (2.0 * half_) + 0.5; return vec3(t.x, t.z, 1.0 - t.y); }

  void main() {
    vec3 ro = rot * vec3(0.0, 0.0, dist);
    vec3 rd = normalize(rot * vec3(ndc * ${FOV}, -1.0));

    // Nearest organ surface along this ray, from pass 1: depth buffer -> camera depth -> distance along the ray.
    vec2 uv = gl_FragCoord.xy / res;
    float dz = texture(meshDepth, uv).r;
    bool hit = dz < 1.0;
    vec3 mc = texture(meshCol, uv).rgb;
    float tm = 1e9;
    if (hit) { float zn = dz * 2.0 - 1.0; tm = 2.0 * F * N / (F + N - zn * (F - N)) * length(vec3(ndc * ${FOV}, 1.0)); }

    vec3 inv = 1.0 / rd;
    vec3 t0 = (-half_ - ro) * inv, t1 = (half_ - ro) * inv;
    vec3 tmin = min(t0, t1), tmax = max(t0, t1);
    float tn = max(max(tmin.x, tmin.y), tmin.z), tf_ = min(min(tmax.x, tmax.y), tmax.z);
    tn = max(tn, 0.0);
    tf_ = min(tf_, tm);
    if (volOn == 0) tf_ = tn;

    vec3 L = -rd;
    vec4 acc = vec4(0.0); float mx = 0.0;
    float jitter = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) * STEP;
    for (float t = tn + jitter; t < tf_; t += STEP) {
      vec3 p = ro + rd * t;
      if (p.z > clipZ) continue;
      vec3 tp = tex(p);
      float v = texture(vol, tp).r;
      if (mip == 1) { mx = max(mx, v); continue; }
      vec4 c = texture(tf, vec2(v, 0.5));
      float a = 1.0 - pow(1.0 - clamp(c.a * opScale, 0.0, 0.999), STEP / REF);
      if (a < 0.002) continue;
      vec3 e = 1.0 / vec3(textureSize(vol, 0));
      vec3 g = vec3(texture(vol, tp + vec3(e.x, 0, 0)).r - texture(vol, tp - vec3(e.x, 0, 0)).r,
                    texture(vol, tp - vec3(0, 0, e.z)).r - texture(vol, tp + vec3(0, 0, e.z)).r,
                    texture(vol, tp - vec3(0, e.y, 0)).r - texture(vol, tp + vec3(0, e.y, 0)).r);
      vec3 col = c.rgb;
      float gl = length(g);
      if (gl > 0.004) {
        float d = abs(dot(g / gl, L));
        col = col * (0.3 + 0.7 * d) + 0.25 * pow(d, 24.0);
      }
      acc.rgb += (1.0 - acc.a) * a * col;
      acc.a += (1.0 - acc.a) * a;
      if (acc.a > 0.98) break;
    }
    vec3 behind = hit ? mc : vec3(0.0);
    if (mip == 1) {
      float g = clamp((mx - mipLo) / (mipHi - mipLo), 0.0, 1.0);
      outColor = vec4(max(behind, vec3(g)), 1.0); return;
    }
    outColor = vec4(acc.rgb + (1.0 - acc.a) * behind, 1.0);
  }`;

  function hex(c) { return [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)); }

  // 256-entry RGBA table indexed by the quantized byte: ct = lo + i * step; control points shifted by `shift`.
  function tfTable(points, meta, shift) {
    const out = new Uint8Array(256 * 4);
    for (let i = 0; i < 256; i++) {
      const ct = meta.lo + i * meta.step - shift;
      let k = 0;
      while (k < points.length - 2 && ct > points[k + 1][0]) k++;
      const [x0, c0, a0] = points[k], [x1, c1, a1] = points[k + 1];
      const f = Math.min(1, Math.max(0, (ct - x0) / (x1 - x0)));
      const r0 = hex(c0), r1 = hex(c1);
      for (let j = 0; j < 3; j++) out[i * 4 + j] = Math.round(r0[j] + f * (r1[j] - r0[j]));
      out[i * 4 + 3] = Math.round(255 * (a0 + f * (a1 - a0)));
    }
    return out;
  }

  async function decode(b64) {
    const bin = Uint8Array.from(atob(b64), c => c.charCodeAt(0));
    const stream = new Blob([bin]).stream().pipeThrough(new DecompressionStream("deflate"));
    return new Uint8Array(await new Response(stream).arrayBuffer());
  }

  function mat3(yaw, pitch) {
    const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
    // R = Ry(yaw) * Rx(pitch), column-major for WebGL
    return new Float32Array([cy, 0, -sy, sy * sp, cp, cy * sp, sy * cp, -sp, cy * cp]);
  }

  function program(gl, vs, fs) {
    const p = gl.createProgram();
    for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) {
      const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
      gl.attachShader(p, s);
    }
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    const U = {};
    return { p, u: n => (U[n] ??= gl.getUniformLocation(p, n)) };
  }

  // Unpack meshes: uint16 positions (normalized to the world box) and uint16 triangle indices per group.
  // Vertex normals are the area-weighted sum of the adjacent face normals.
  function buildMeshes(gl, mp, organs, bytes) {
    const h = organs.half;
    return organs.groups.map(g => {
      const q = new Uint16Array(bytes.buffer, bytes.byteOffset + g.pos, g.nv * 3);
      const idx = new Uint16Array(bytes.buffer.slice(bytes.byteOffset + g.idx, bytes.byteOffset + g.idx + g.nt * 6));
      const pos = new Float32Array(g.nv * 3), nrm = new Float32Array(g.nv * 3);
      for (let i = 0; i < g.nv * 3; i++) pos[i] = (q[i] / 65535 - 0.5) * 2 * h[i % 3];
      for (let t = 0; t < g.nt; t++) {
        const [a, b, c] = [idx[3 * t] * 3, idx[3 * t + 1] * 3, idx[3 * t + 2] * 3];
        const u = [pos[b] - pos[a], pos[b + 1] - pos[a + 1], pos[b + 2] - pos[a + 2]];
        const v = [pos[c] - pos[a], pos[c + 1] - pos[a + 1], pos[c + 2] - pos[a + 2]];
        const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
        for (const k of [a, b, c]) for (let j = 0; j < 3; j++) nrm[k + j] += n[j];
      }
      const vao = gl.createVertexArray(); gl.bindVertexArray(vao);
      for (const [name, arr] of [["pos", pos], ["nrm", nrm]]) {
        const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, arr, gl.STATIC_DRAW);
        const loc = gl.getAttribLocation(mp.p, name);
        gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 3, gl.FLOAT, false, 0, 0);
      }
      const ib = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib);
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.STATIC_DRAW);
      gl.bindVertexArray(null);
      return { ...g, vao, rgb: hex(g.color).map(x => x / 255) };
    });
  }

  async function mount(root, meta, organs) {
    const canvas = root.querySelector("canvas");
    const status = root.querySelector(".vr-status");
    const gl = canvas.getContext("webgl2", { antialias: false, preserveDrawingBuffer: true });
    if (!gl) { status.textContent = "WebGL2 is not available in this browser."; return; }
    let rp, mp;
    try { rp = program(gl, VS, FS); mp = program(gl, MESH_VS, MESH_FS); }
    catch (e) { status.textContent = e.message; return; }
    const W = canvas.width, H = canvas.height;

    // Full-screen quad for the ray caster
    const quad = gl.createVertexArray(); gl.bindVertexArray(quad);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const ql = gl.getAttribLocation(rp.p, "pos");
    gl.enableVertexAttribArray(ql); gl.vertexAttribPointer(ql, 2, gl.FLOAT, false, 0, 0);
    gl.bindVertexArray(null);

    status.textContent = "Loading volume…";
    const [data, meshBytes] = await Promise.all([decode(meta.b64), organs ? decode(organs.b64) : null]);
    const [nx, ny, nz] = meta.dims;

    const tex2d = (unit, filter) => {
      gl.activeTexture(gl.TEXTURE0 + unit);
      const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      return t;
    };
    // unit 0: volume
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_3D, gl.createTexture());
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    gl.texImage3D(gl.TEXTURE_3D, 0, gl.R8, nx, ny, nz, 0, gl.RED, gl.UNSIGNED_BYTE, data);
    for (const p of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_3D, p, gl.LINEAR);
    for (const p of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T, gl.TEXTURE_WRAP_R])
      gl.texParameteri(gl.TEXTURE_3D, p, gl.CLAMP_TO_EDGE);
    // unit 1: transfer function; units 2, 3: organ colour and depth from pass 1
    tex2d(1, gl.LINEAR);
    const colTex = tex2d(2, gl.NEAREST);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, W, H, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    const depTex = tex2d(3, gl.NEAREST);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT24, W, H, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null);
    const fbo = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, colTex, 0);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, depTex, 0);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);

    gl.useProgram(rp.p);
    gl.uniform1i(rp.u("vol"), 0); gl.uniform1i(rp.u("tf"), 1);
    gl.uniform1i(rp.u("meshCol"), 2); gl.uniform1i(rp.u("meshDepth"), 3);
    gl.uniform2f(rp.u("res"), W, H);

    // Physical extent, scaled so the largest side is 1. World y is the volume's z axis.
    const ext = [nx * meta.spacing[0], ny * meta.spacing[1], nz * meta.spacing[2]];
    const m = Math.max(...ext);
    gl.uniform3f(rp.u("half_"), ext[0] / m / 2, ext[2] / m / 2, ext[1] / m / 2);
    const halfZ = ext[1] / m / 2;

    const meshes = organs ? buildMeshes(gl, mp, organs, meshBytes) : [];

    const st = { yaw: 0, pitch: 0, dist: 2.0, preset: "Bone + tissue", shift: 0, op: 1, clip: 1, vol: true };
    let pending = false;
    function draw() {
      pending = false;
      const R = mat3(st.yaw, st.pitch);
      const clipZ = -halfZ + 2 * halfZ * st.clip + 1e-3;
      // Pass 1
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
      gl.viewport(0, 0, W, H);
      gl.clearColor(0, 0, 0, 0); gl.clearDepth(1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      const on = meshes.filter(g => g.on);
      if (on.length) {
        gl.enable(gl.DEPTH_TEST);
        gl.useProgram(mp.p);
        gl.uniformMatrix3fv(mp.u("rot"), false, R);
        gl.uniform1f(mp.u("dist"), st.dist);
        gl.uniform3f(mp.u("eye"), R[6] * st.dist, R[7] * st.dist, R[8] * st.dist);
        gl.uniform1f(mp.u("clipZ"), clipZ);
        for (const g of on) {
          gl.uniform3fv(mp.u("color"), g.rgb);
          gl.bindVertexArray(g.vao);
          gl.drawElements(gl.TRIANGLES, g.nt * 3, gl.UNSIGNED_SHORT, 0);
        }
        gl.disable(gl.DEPTH_TEST);
      }
      // Pass 2
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, W, H);
      gl.useProgram(rp.p);
      gl.bindVertexArray(quad);
      gl.uniformMatrix3fv(rp.u("rot"), false, R);
      gl.uniform1f(rp.u("dist"), st.dist);
      gl.uniform1f(rp.u("clipZ"), clipZ);
      gl.uniform1f(rp.u("opScale"), st.op);
      gl.uniform1i(rp.u("volOn"), st.vol ? 1 : 0);
      gl.uniform1i(rp.u("mip"), PRESETS[st.preset] === null ? 1 : 0);
      gl.uniform1f(rp.u("mipLo"), (-200 - st.shift - meta.lo) / meta.step / 255);
      gl.uniform1f(rp.u("mipHi"), (900 - st.shift - meta.lo) / meta.step / 255);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      gl.bindVertexArray(null);
    }
    const redraw = () => { if (!pending) { pending = true; requestAnimationFrame(draw); } };
    function setTF() {
      const pts = PRESETS[st.preset];
      if (pts) {
        gl.activeTexture(gl.TEXTURE1);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, 256, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, tfTable(pts, meta, st.shift));
      }
      root.querySelectorAll(".vr-presets button").forEach(b => b.classList.toggle("on", b.dataset.p === st.preset));
      redraw();
    }
    const quiet = el => el.addEventListener("keydown", e => e.stopPropagation());  // keys stay out of reveal.js

    // Controls: transfer-function presets and sliders
    const presetBox = root.querySelector(".vr-presets");
    for (const name of Object.keys(PRESETS)) {
      const b = document.createElement("button"); b.textContent = name; b.dataset.p = name;
      b.onclick = () => { st.preset = name; setTF(); };
      presetBox.appendChild(b);
    }
    const bind = (sel, key, fmt) => {
      const el = root.querySelector(sel), out = root.querySelector(sel + "-v");
      const upd = () => { st[key] = +el.value; if (out) out.textContent = fmt(st[key]); key === "shift" ? setTF() : redraw(); };
      el.addEventListener("input", upd); upd(); quiet(el);
    };
    bind(".vr-shift", "shift", v => (v > 0 ? "+" : "") + v);
    bind(".vr-op", "op", v => v.toFixed(1) + "×");
    bind(".vr-clip", "clip", v => v >= 1 ? "off" : Math.round((1 - v) * 100) + "%");
    root.querySelector(".vr-reset").onclick = () => {
      Object.assign(st, { yaw: 0, pitch: 0, dist: 2.0 });
      for (const [sel, v] of [[".vr-shift", 0], [".vr-op", 1], [".vr-clip", 1]]) {
        const el = root.querySelector(sel); el.value = v; el.dispatchEvent(new Event("input"));
      }
    };

    // Controls: volume and organ switches
    const list = root.querySelector(".vr-organs");
    if (list) {
      const row = (label, color, checked, onChange) => {
        const l = document.createElement("label");
        l.innerHTML = `<input type="checkbox"${checked ? " checked" : ""}><span class="vr-sw" style="background:${color}"></span>${label}`;
        const cb = l.querySelector("input");
        cb.addEventListener("change", () => { onChange(cb.checked); redraw(); }); quiet(cb);
        list.appendChild(l);
        return cb;
      };
      row("Volume rendering", "linear-gradient(90deg,#8b1a1a,#fffbe8)", true, v => { st.vol = v; }).parentElement.classList.add("vr-volrow");
      const boxes = meshes.map(g => row(g.name, g.color, g.on, v => { g.on = v; }));
      const all = root.querySelector(".vr-all"), none = root.querySelector(".vr-none");
      const setAll = v => { meshes.forEach((g, i) => { g.on = v; boxes[i].checked = v; }); redraw(); };
      if (all) all.onclick = () => setAll(true);
      if (none) none.onclick = () => setAll(false);
    }

    // Orbit (drag) and zoom (wheel); pointer events stop here so reveal.js does not treat them as swipes.
    let drag = null;
    canvas.addEventListener("pointerdown", e => { drag = [e.clientX, e.clientY]; canvas.setPointerCapture(e.pointerId); e.stopPropagation(); });
    canvas.addEventListener("pointermove", e => {
      if (!drag) return;
      st.yaw -= (e.clientX - drag[0]) * 0.008;
      st.pitch = Math.max(-1.5, Math.min(1.5, st.pitch - (e.clientY - drag[1]) * 0.008));
      drag = [e.clientX, e.clientY]; redraw();
    });
    canvas.addEventListener("pointerup", () => { drag = null; });
    canvas.addEventListener("wheel", e => {
      e.preventDefault(); e.stopPropagation();
      st.dist = Math.max(1.0, Math.min(5, st.dist * Math.exp(e.deltaY * 0.001))); redraw();
    }, { passive: false });
    ["touchstart", "touchmove"].forEach(t => canvas.addEventListener(t, e => e.stopPropagation(), { passive: true }));

    setTF();
    status.textContent = "Drag to rotate · scroll to zoom";
    return { st, meshes, redraw, setTF };
  }

  window.VolRen = { mount };
})();
