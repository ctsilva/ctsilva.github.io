---
title: "CS-GY 6313 B: Information Visualization - Fall 2026"
permalink: /2026-InfoVis-CSE/
author_profile: true
---

**Instructor:** Claudio Silva (csilva@nyu.edu)
**TA (Labs):** Ryan Kim ([rkim.dev](https://www.rkim.dev))
**Grader:** Ryan Kim ([rkim.dev](https://www.rkim.dev))
**Meeting Times:** Fridays 11:00 AM - 1:30 PM
**Classroom:** Jacobs Hall, 6 MetroTech Center, Room 315, Brooklyn Campus
**Semester:** September 4 - December 11, 2026

[Course Syllabus](/2026-InfoVis-CSE/syllabus) | [Detailed Schedule](/2026-InfoVis-CSE/schedule) | [Resources](/2026-InfoVis-CSE/resources)

## Announcements

**Welcome to Fall 2026!** Course materials will be posted here as the semester progresses. Start by reading the [syllabus](/2026-InfoVis-CSE/syllabus) and setting up an [Observable](https://observablehq.com) account before the first class on September 4.

⚠️ **Work in progress:** This site is **tentative** and is being actively updated ahead of and during the semester. Schedule, lab sessions, assignments, and posted materials may all change. Students will be notified via Discord and course announcements.

## Schedule

### Week 1 (Sept 4) - Introduction and Evaluation
- **Slides:** [Course Introduction & Syllabus](/2026-InfoVis-CSE/slides/week1-syllabus.html) | [Lab: Observable & Vega-Lite](/2026-InfoVis-CSE/labs/week1-lab.html)
- **Topics:** Course overview, What is visualization?, Evaluation frameworks
- **Lab:** Setup Observable accounts, Create first Vega-Lite charts
- **Assignment:** Exercise 1 - Visualization critique and basic Vega-Lite charts (due Sept 10)
- **Readings:** [Card & Mackinlay (1999) - Using Vision to Think](/2026-InfoVis-CSE/refs/Card_Mackinlay_Shneiderman_1999_Using_Vision_to_Think_Chapter1.pdf)

### Week 2 (Sept 11) - Analytical Questions and Data Transformation
- **Slides:** [Analytical Questions and Data Transformation](/2026-InfoVis-CSE/slides/week2-data-transformation.html) | [Lab: Intro to Vega-Lite Data Transformations...](/2026-InfoVis-CSE/labs/week2-lab.html)
- **Topics:** Visual queries, Data types, Transformation operations
- **Lab:** Vega-Lite data transformations, Working with real datasets
- **Assignment:** Exercise 2 - Data questions and transformations (due Sept 17)
- **Readings:** [Shneiderman (1996) - The Eyes Have It](/2026-InfoVis-CSE/refs/Shneiderman_1996_The_Eyes_Have_It.pdf); [Wickham (2014) - Tidy Data](/2026-InfoVis-CSE/refs/Wickham_2014_Tidy_Data.pdf)

### Week 3 (Sept 18) - Fundamental Graphs and Visual Encoding
- **Slides:** [Fundamental Graphs and Visual Encoding](/2026-InfoVis-CSE/slides/week3-fundamental-graphs.html) | [Lab: Fundamental Graphs and Visual Encoding](/2026-InfoVis-CSE/labs/week3-lab.html)
- **Topics:** Five fundamental chart types, Marks and channels, Expressiveness and effectiveness, Scale choices
- **Lab:** Chart comparison and design exercises, Scale choice scenarios
- **Assignment:** Exercise 3 - Chart design and encoding alternatives (due Sept 24)
- **Readings:** Tufte Ch 1-2 (Graphical Excellence & Integrity)

### Week 4 (Sept 25) - Visual Perception and D3 Foundations
- **Slides:** [Visual Perception and D3 Foundations](/2026-InfoVis-CSE/slides/week4-perception.html) | [Lab: First D3 programming session, DOM manipulation, Data binding](/2026-InfoVis-CSE/labs/week4-lab.html)
- **Topics:** Pre-attentive processing, Gestalt principles, Perceptual accuracy, D3.js introduction
- **Lab:** First D3 programming session, DOM manipulation, Data binding
- **Assignment:** Exercise 4 - Perception-based design + D3 implementation (due Oct 1)
- **Readings:** Franconeri et al. (2021); Kennedy Elliott - 39 Studies
- **Optional Reference:** *Visual Thinking for Information Design* (2nd Ed.) by Colin Ware - Chapters on perception

### Week 5 (Oct 2) - Color Theory and D3 Scales
- **Slides:** [Color Theory and D3 Scales](/2026-InfoVis-CSE/slides/week5-color.html) | [Lab: Color scale exercises, Choropleth maps, Accessibility testing](/2026-InfoVis-CSE/labs/week5-lab.html)
- **Topics:** Color perception (biology/physics), Color spaces (RGB, HSL, LAB), Sequential/diverging/categorical scales, Color accessibility, D3 scale implementation
- **Lab:** Color scale exercises, Choropleth maps, Accessibility testing
- **Assignment:** Exercise 5 - Color scale design and implementation (due Oct 8)
- **Required Readings:**
  - [Which Color Scale to Use](https://blog.datawrapper.de/which-color-scale-to-use-in-data-vis/) - Lisa Charlotte Rost
  - [Modeling Color Difference](https://doi.org/10.1109/TVCG.2017.2744359) - Szafir (2018)
  - [D3 Scale Chromatic](https://observablehq.com/@d3/color-schemes) - Observable notebook
- **Optional Reference:** *Visual Thinking for Information Design* (2nd Ed.) by Colin Ware - Chapters on color

### Week 6 (Oct 9) - Group Projects and Design Ethics
- **Slides:** [Group Projects](/2026-InfoVis-CSE/slides/week6-group-projects.html) | [Lab: Intro to Interactions and Deceptive Visualizations](/2026-InfoVis-CSE/labs/week6-lab.html)
- **Topics:** Group project overview, 5 milestones (Proposal through Final), Team formation, Dataset selection, Deceptive visualization and ethics
- **Lab:** Team formation activities, Dataset exploration, Project brainstorming
- **Action Items:**
  - Form teams by Oct 16 (use Discord #project-teams)
  - Browse datasets for project ideas
  - Exercise 6 - Misleading vs. honest visualization (due Oct 15)
  - **Project Proposal due Oct 19**
- **Required Readings:**
  - Tufte Ch 2 - Graphical Integrity
  - [Misinformed by Visualization](https://arxiv.org/pdf/2104.14332.pdf) - Lo, Gupta & Shigyo (EuroVis 2022)

### Week 7 (Oct 16) - Interaction in Visualization
- **Slides:** [Interactivity in Information Visualization](/2026-InfoVis-CSE/slides/week7-interaction.html) | [Lab: Building Interactive Visualizations](/2026-InfoVis-CSE/labs/week7-lab.html)
- **Topics:** Why interaction matters, Shneiderman's Mantra, 12 interactive dynamics (Visualize, Filter, Sort, Derive, Select, Navigate, Coordinate, Organize, Record, Annotate, Share, Guide), Modern interaction frameworks (Libra)
- **Lab:** Interactive D3 techniques, Brushing and linking, Dynamic queries
- **Assignment:** Exercise 7 - Interactive visualization design and implementation (due Oct 22)
- **Required Readings:**
  - [Shneiderman (1996) - The Eyes Have It](/2026-InfoVis-CSE/refs/Shneiderman_1996_The_Eyes_Have_It.pdf)
  - [Heer & Shneiderman (2012) - Interactive Dynamics for Visual Analysis](/2026-InfoVis-CSE/refs/Heer_Shneiderman_2012_Interactive_Dynamics_Visual_Analysis.pdf)
- **Recommended Readings:**
  - [Yi et al. (2007) - Toward a Deeper Understanding of Interaction](/2026-InfoVis-CSE/refs/Yi_2007_Toward_Deeper_Understanding_Interaction.pdf)
  - [Pike et al. (2009) - The Science of Interaction](/2026-InfoVis-CSE/refs/Pike_2009_Science_of_Interaction.pdf)
  - [Zhao et al. (2025) - Libra: Composable Interactions](/2026-InfoVis-CSE/refs/Zhao_2025_Libra_Composable_Interactions.pdf)

### Week 8 (Oct 23) - Foundations of Geovisualization: 2D Maps
- **Slides:** [Foundations of Geovisualization](/2026-InfoVis-CSE/slides/week8-geovis-2d-maps.html) | [Live Demo: Leaflet.js](/2026-InfoVis-CSE/slides/examples/leaflet_example.html) | **Lab:** [Plotting and Troubleshooting GeoJSON with D3](/2026-InfoVis-CSE/labs/week8-lab.html)
- **Topics:** Map projections (Mercator, Albers, Azimuthal), Choropleth pitfalls (normalization, classification, color, MAUP), Map taxonomy (choropleth, proportional symbol, cartogram, flow), GeoJSON/TopoJSON formats, Leaflet.js implementation
- **Lab:** Creating interactive geographic visualizations with Leaflet and D3
- **Assignment:** Exercise 8 - Geographic visualization with proper normalization and projection (due Oct 29)
- **Required Readings:**
  - [GeoLinter: A Linting Framework for Choropleth Maps](https://arxiv.org/pdf/2310.13707) - Lei, Fan, MacEachren & Maciejewski, IEEE TVCG 2023
  - [When Maps Shouldn't Be Maps](https://www.ericson.net/content/2011/10/when-maps-shouldnt-be-maps/) - Matthew Ericson (NYT)
- **Optional Readings:**
  - [Datawrapper Guide to Choropleth Maps](https://www.datawrapper.de/blog/choroplethmaps)
  - [Surprise! Bayesian Weighting for De-Biasing Thematic Maps](https://idl.cs.washington.edu/files/2017-SurpriseMaps-InfoVis.pdf) - Correll & Heer, IEEE TVCG 2017
  - [Research Challenges in Geovisualization](https://www.researchgate.net/publication/313573280_Research_challenges_in_geovisualization_Cartography_Geograph) - MacEachren & Kraak, 2001
- **Recommended Resources:**
  - [The True Size Of...](https://thetruesize.com/) - Interactive projection demo
  - [Reuters: The True Size of Africa](https://www.reuters.com/graphics/AFRICA-MAP/lgpdaqrdyvo/)
  - [Tissot's Indicatrix Explorer](https://mgimond.github.io/tissot/)
- **Supplemental Material:** GeoJSON format, TopoJSON optimization, Data classification methods (Equal Interval, Quantile, Jenks), Leaflet.js tutorial

### Week 9 (Oct 30) - Urban Visualization I: Flows, Time & Interactivity **[WIP - DRAFT]**
- **Slides:** [Urban Visualization I](/2026-InfoVis-CSE/slides/week9-urban-flows-interactivity.html) *(draft - figures needed)* | **Lab:** [Building interactive spatio-temporal visualization](/2026-InfoVis-CSE/labs/week9-lab.html)
- **Topics:** Urban data characteristics (scale, density, complexity, dynamism), Visual query models, TaxiVis case study (brushing & linking, temporal/spatial queries, origin-destination flows), Performance optimization (k-d trees, LOD rendering), Case studies (social inequality, transportation hubs, Hurricane Sandy)
- **Lab:** Building interactive spatio-temporal visualizations, Implementing linked views
- **Assignment:** Exercise 9 - Urban data exploration and visual queries (due Nov 5)
- **Required Readings:**
  - [Visual Exploration of Big Spatio-Temporal Urban Data: A Study of New York City Taxi Trips](https://ieeexplore.ieee.org/document/6634127/) - Ferreira, Poco, Vo, Freire & Silva, IEEE TVCG 2013
  - [NYC Taxi Open Data](https://www1.nyc.gov/site/tlc/about/tlc-trip-record-data.page)
- **Recommended Resources:**
  - [Hägerstrand's Space-Time Cube](https://en.wikipedia.org/wiki/Space-time_cube)
  - [Peuquet's Triad Framework](https://doi.org/10.1111/j.1538-4632.1994.tb00302.x)
- **Supplemental Material:** Visual analytics framework, Confirmatory vs exploratory analysis, Real-time data indexing

### Week 10 (Nov 6) - Urban Visualization II: 3D Form, Design & Simulation **[WIP - DRAFT]**
- **Slides:** [Urban Visualization II](/2026-InfoVis-CSE/slides/week10-urban-3d-simulation.html) *(draft - figures needed)* | **Lab:** [3D Visualization: Transformations](/2026-InfoVis-CSE/labs/week10-lab.html)
- **Topics:** Kevin Lynch's "Image of the City", 3D urban planning challenges, Urbane framework (linking 3D city models with 2D data views), Interactive impact analysis (sky exposure, shadows, viewsheds), Performance-driven design (exploring thousands of building variants), Critical reflection on when to use 3D
- **Lab:** 3D Visualization: Transformations, Matrix Operations, Model-View-Projections
- **Assignment:** Exercise 10 - 3D urban visualization and impact analysis (due Nov 12)
- **Required Readings:**
  - Poco et al. (2015) - [Exploring the Design Space of Interactive Urban Visualization](https://www.microsoft.com/en-us/research/wp-content/uploads/2016/02/urbane-2015.pdf) - IEEE VIS 2015
  - Lynch (1960) - The Image of the City (excerpts)
- **Recommended Resources:**
  - [CesiumJS](https://cesium.com/platform/cesiumjs/) - 3D geospatial visualization
  - [Deck.gl](https://deck.gl/) - GPU-powered visualization layers
  - [3D Building Models](https://www.openstreetmap.org/#map=5/38.007/-95.844)
- **Supplemental Material:** When to use 2D vs 3D, Hybrid visualization approaches, Precomputation for real-time queries

### Week 11 (Nov 13) - Clustering and Dimensionality Reduction
- **Presenter:** Giancarlo Pereira
- **Slides:** [Clustering and Dimensionality Reduction](/2026-InfoVis-CSE/slides/week11-clustering.html) | **Lab:** [Dimensionality Reduction & Clustering](/2026-InfoVis-CSE/labs/week11-lab.html)
- **Topics:** Clustering Iris (K-means, DBSCAN, hierarchical clustering, when each fails), Judging a clustering (elbow, silhouette, dendrograms), Visualizing clusterings (cluster colors, clustered heatmaps, silhouette plots), Dimensionality reduction fundamentals, Linear methods (PCA), Non-linear methods (t-SNE, UMAP), Judging a projection (trustworthiness and continuity), Critical visualization principles for high-dimensional data
- **Lab:** Re-exploring Iris; PCA and K-means clustering in JavaScript (Observable)
- **Assignment:** Exercise 11 - Temporal data visualization (due Nov 19)
- **Required Readings:**
  - van der Maaten & Hinton (2008) - [Visualizing Data using t-SNE](https://jmlr.org/papers/v9/vandermaaten08a.html) - JMLR
  - Wattenberg et al. (2016) - [How to Use t-SNE Effectively](https://distill.pub/2016/misread-tsne/) - Distill
- **Recommended Resources:**
  - Bernard - [Introduction to Machine Learning: Clustering](https://www.wolfram.com/language/introduction-machine-learning/clustering/) - Wolfram
  - [Understanding UMAP](https://pair-code.github.io/understanding-umap/) - Google PAIR
  - [PCA Explained Visually](https://setosa.io/ev/principal-component-analysis/)
- **Supplemental Material:** Curse of dimensionality, Cluster validation metrics, Choosing perplexity parameters

### Week 12 (Nov 20) - Visualizing Time-Oriented Data
- **Slides:** [Visualizing Time-Oriented Data](/2026-InfoVis-CSE/slides/week11-temporal-data.html) | **Lab:** [Group Project Evaluation](/2026-InfoVis-CSE/labs/week12-lab.html)
- **Topics:** Temporal data fundamentals (event vs measurement data), Time structures (sequential, cyclic, hierarchical), Line charts and aspect ratios (Banking to 45°), Multiple time series (spaghetti plots, small multiples), Stacked area charts and limitations, Interaction techniques (semantic vs geometric zoom), Heat maps and calendar visualizations, Periodic patterns (radial layouts, spirals), Horizon charts and sparklines, Measles heat maps from 1928 to 2026 (WSJ and an updated version) with 2025-2026 weekly cases
- **Lab:** What makes a good project, evaluation criteria, critiquing existing dashboards
- **Assignment:** Continue Mini-project 3
- **Required Readings:**
  - Cleveland et al. (1988) - [The Shape Parameter of a Two-Variable Graph](https://doi.org/10.1080/01621459.1988.10478613) - JASA
  - Heer et al. (2009) - [Sizing the Horizon: Chart Size and Layering Effects](https://doi.org/10.1145/1518701.1518897) - CHI
- **Recommended Resources:**
  - [WSJ Vaccine Impact Visualization](https://graphics.wsj.com/infectious-diseases-and-vaccines/) - Famous heat map example
  - [CDC Measles Cases and Outbreaks](https://www.cdc.gov/measles/data-research/) - Current data behind the updated heat map
  - [D3 Time Scales Documentation](https://github.com/d3/d3-scale#time-scales)
  - Weber et al. (2001) - [Visualizing Time-Series on Spirals](https://doi.org/10.1109/INFVIS.2001.963273) - IEEE InfoVis
- **Supplemental Material:** Aggregation trade-offs, Baseline bias in stacked charts, When to use radial vs linear layouts

### No Class (Nov 27) - Thanksgiving Recess

### Week 13 (Dec 4) - Visualizing Network Data
- **Slides:** [Visualizing Network Data](/2026-InfoVis-CSE/slides/week13-network-data.html)
- **Topics:** Network fundamentals (nodes, edges, attributes), Force-directed layouts with a live D3 simulation of the *Les Misérables* network, Fixed layouts and hierarchical edge bundling, Matrix representations and ordering, Clutter reduction and motif simplification, Tree visualization (node-link diagrams, dendrograms, decision trees, treemaps, sunburst/icicle plots), Course wrap-up (last lecture)
- **Lab:** In-class network visualization exercises
- **Assignment:** Mini-Project 3 (networks) due Dec 4; Group project Milestone 5 (final submission) due Dec 7
- **Required Readings:**
  - Holten (2006) - [Hierarchical Edge Bundles](https://doi.org/10.1109/TVCG.2006.147) - IEEE TVCG
  - Bruls, Huizing & van Wijk (2000) - [Squarified Treemaps](https://doi.org/10.1007/978-3-7091-6783-0_4)
- **Recommended Resources:**
  - Munzner (2014) - Visualization Analysis & Design, Chapter 9 (Networks)
  - Bostock - [D3 Force-Directed Graph](https://observablehq.com/@d3/force-directed-graph)
  - [Force-Directed Graph Gallery](https://observablehq.com/@d3/gallery#networks)
  - [Hierarchical Edge Bundling](https://observablehq.com/@d3/hierarchical-edge-bundling)
- **Supplemental Material:** Force simulation parameters, Layout algorithms comparison, When to use matrices vs node-link diagrams

### Week 14 (Dec 11) - Final Project Poster Session
- **Topics:** Group project poster session (Milestone 5)
- **Format:** One poster per team, presented in class: the problem and motivation, key visualizations and findings, conclusions and recommendations. This year posters replace the 10-minute presentations.
- **Final Deliverables (due Dec 7):**
  - Final notebook
  - Code repository
  - Team contribution statement

## Assignments

### Exercises (35% of grade)
- Exercise 1: Visualization critique and basic Vega-Lite charts - *Due Sept 10*
- Exercise 2: Data questions and transformations - *Due Sept 17*
- Exercise 3: Chart design and encoding alternatives - *Due Sept 24*
- Exercise 4: Perception-based design + D3 implementation - *Due Oct 1*
- Exercise 5: Color scale design and implementation - *Due Oct 8*
- More exercises TBA

### Mini-Projects (35% of grade)
- Mini-Project 1: Geographic data visualization - *Details TBA*
- Mini-Project 2: Temporal data visualization - *Details TBA*
- Mini-Project 3: Network data visualization - *Due Dec 4*

### Group Project (25% of grade)
- **Milestone 1:** Project Proposal - *Due Oct 19*
- **Milestone 2:** Data Analysis & Sketches - *Due Nov 2*
- **Milestone 3:** First Draft (D3 implementations) - *Due Nov 16*
- **Milestone 4:** Second Draft (Complete article) - *Due Nov 30*
- **Milestone 5:** Final Submission & Poster Session - *Due Dec 7* (Poster session Dec 11)

## Quick Links

- **Discord:** Invite link to be posted before the first class
- **Brightspace:** [Course materials and submissions]
- **Observable:** [Create account at observablehq.com](https://observablehq.com)
- **Office Hours:** Fridays 1:30-2:30 PM, 370 Jay Street, Room 1153
