---
title: "CS-GY 6313 B: Information Visualization - Fall 2026 Detailed Schedule"
permalink: /2026-InfoVis-CSE/schedule
author_profile: true
---

[← Back to Course Home](/2026-InfoVis-CSE/) | [Course Syllabus](/2026-InfoVis-CSE/syllabus) | [Resources](/2026-InfoVis-CSE/resources)

⚠️ **Work in progress:** This schedule is **tentative** and is being actively updated ahead of and during the semester. Topics, readings, lab sessions, and due dates may change. Check back regularly and watch course announcements and Discord.

## Detailed Schedule

### **Week 1** (Sept 4) - Introduction and Evaluation
**Learning Objectives:** Understand what visualization is, when to use it, and how to evaluate effectiveness

**Lecture:** [Week 1 - Course Introduction & Syllabus](slides/week1-syllabus.html)
- Course overview and expectations
- What is information visualization? 
- Visualization taxonomy and design space
- Evaluation frameworks and criteria
- Introduction to tools landscape (Vega-Lite, D3, Tableau, etc.)

**Required Readings:**
- [Chapter 1: Information Visualization](https://courses.cs.washington.edu/courses/cse512/25sp/uwnetid/readings/value/CMS-Chap1.pdf), in Readings in Information Visualization. Card, Mackinlay, and Shneiderman. 1999.
- [Introduction to Vega-Lite](https://observablehq.com/@uwdata/introduction-to-vega-lite-json) (Observable notebook)

**Optional Reading:**
- [Decision to Launch the Challenger](https://courses.cs.washington.edu/courses/cse512/25sp/uwnetid/readings/value/Tufte-Challenger.pdf), in Visual Explanations. Edward Tufte.

**Lab:** [Week 1 Lab - Introduction to Observable and Vega-Lite](labs/week1-lab.html)
- Setup Observable accounts
- Create first basic charts in Vega-Lite
- Explore provided datasets
- Chart gallery exploration

**Assignment:** Exercise 1 - Visualization critique and basic Vega-Lite charts (due Sept 10)

### **Week 2** (Sept 11) - Analytical Questions and Data Transformation  
**Learning Objectives:** Transform questions into visual queries; understand data transformation pipelines

**Lecture:** [Week 2 - Analytical Questions and Data Transformation](slides/week2-data-transformation.html) 
- From questions to visual mappings
- Data types and structures
- Data transformation operations (filter, aggregate, derive)
- Query-based visualization systems
- Introduction to Observable notebooks

**Required Readings:**
- [Data Types, Graphical Marks, and Visual Encoding Channels](https://observablehq.com/@uwdata/data-types-graphical-marks-encoding-channels-json) (Observable)
- [Polaris: A System for Query, Analysis and Visualization of Multi-dimensional Relational Databases](https://courses.cs.washington.edu/courses/cse512/25sp/uwnetid/readings/multidimensional/Stolte_Polaris_TVCG.pdf). Stolte, Tang, and Hanrahan. IEEE TVCG 2002.

**Optional Reading:**
- [The Eyes Have It: A Task by Data Type Taxonomy](https://courses.cs.washington.edu/courses/cse512/25sp/uwnetid/readings/models/shneiderman96eyes.pdf), Shneiderman. 1996.

**Lab:** [Week 2 Lab - Intro to Vega-Lite Data Transformations, Working with Real Datasets](labs/week2-lab.html) 
- Vega-Lite data transformations
- Working with real datasets in Observable
- Data aggregation and filtering
- Creating derived fields

**Assignment:** Exercise 2 - Data questions and transformations using Vega-Lite (due Sept 17)

### **Week 3** (Sept 18) - Fundamental Graphs and Visual Encoding
**Learning Objectives:** Master basic chart types and understand when to use each; apply grammar of graphics

**Lecture:** [Week 3 - Fundamental Graphs and Visual Encoding](slides/week3-fundamental-graphs.html)
- Chart types and their purposes
- Marks and channels theory
- Grammar of graphics principles
- Comparison strategies
- When to use different chart types

**Materials:**
- [Fundamental Graphs and Visual Encoding](/2026-InfoVis-CSE/slides/week3-fundamental-graphs.html)

**Required Readings:**
- Chapter 1: Graphical Excellence, in The Visual Display of Quantitative Information. Tufte.
- Chapter 2: Graphical Integrity, in The Visual Display of Quantitative Information. Tufte.
- [Multi-View Composition](https://observablehq.com/@uwdata/multi-view-composition-json) (Observable)

**Optional Reading:**
- [Vega-Lite: A Grammar of Interactive Graphics](https://www.youtube.com/watch?v=9uaHRWj04D4). Wongsuphasawat et al. OpenVis Conf 2017.

**Lab:** [Lab: Fundamental Graphs and Visual Encoding](/2026-InfoVis-CSE/labs/week3-lab.html) 
- Creating multiple chart types in Vega-Lite
- Exploring encoding alternatives for same data
- Small multiples and faceting
- Combining multiple views

**Assignment:** Exercise 3 - Chart design and encoding alternatives (due Sept 24)

### **Week 4** (Sept 25) - Visual Perception and D3 Foundations
**Learning Objectives:** Understand human visual perception principles; begin D3 programming

**Lecture:** [Week 4 - Visual Perception and D3 Foundations](slides/week4-perception.html)
- Pre-attentive processing and visual attention
- Gestalt principles in visualization
- Color perception and accessibility
- Introduction to D3.js: concepts and architecture
- DOM manipulation basics

**Required Readings:**
- [The Science of Visual Data Communication: What Works](https://journals.sagepub.com/doi/full/10.1177/15291006211051956). Franconeri et al. Psychological Science in the Public Interest. 2021.
- [39 Studies About Human Perception in 30 Minutes](https://medium.com/@kennelliott/39-studies-about-human-perception-in-30-minutes-4728f9e31a73). Kennedy Elliott.

**Optional Reading:**
- [Graphical Perception: Theory, Experimentation and Application](https://courses.cs.washington.edu/courses/cse512/25sp/uwnetid/readings/perception/Cleveland_GraphicalPerception.pdf). Cleveland & McGill. 1984.

**Lab:** [Lab: First D3 programming session, DOM manipulation, Data binding](/2026-InfoVis-CSE/labs/week4-lab.html)
- First D3 programming session
- DOM manipulation exercises
- Data binding concepts
- Create simple bar chart in D3

**Assignment:** Exercise 4 - Perception-based design decisions + D3 implementation (due Oct 1)

### **Week 5** (Oct 2) - Color and D3 Scales
**Learning Objectives:** Master color theory for visualization; implement D3 scales and color schemes

**Lecture:** [Week 5 - Color and D3 Scales](slides/week5-color.html)
- Color theory fundamentals
- Perceptual color spaces (RGB, HSL, LAB)
- Colorblindness and accessibility
- Color palette design strategies
- D3 scales: linear, ordinal, time, color

**Required Readings:**
- [Which color scale to use when visualizing data](https://blog.datawrapper.de/which-color-scale-to-use-in-data-vis/). Lisa Charlotte Rost.
- [Modeling Color Difference for Visualization Design](https://courses.cs.washington.edu/courses/cse512/25sp/uwnetid/readings/color/szafir2017modeling.pdf). Danielle Szafir. IEEE TVCG, 2017.

**Optional Readings:**
- [Somewhere Over the Rainbow: An Empirical Assessment of Quantitative Colormaps](http://idl.cs.washington.edu/papers/quantitative-color/). Liu & Heer. ACM CHI 2018.
- [Color Use Guidelines for Mapping and Visualization](https://courses.cs.washington.edu/courses/cse512/25sp/uwnetid/readings/color/Brewer_1994b.pdf). Cynthia Brewer. 1994.

**Lab:** [Color scale exercises, Choropleth maps, Accessibility testing](/2026-InfoVis-CSE/labs/week5-lab.html)
- D3 scales implementation
- Color scheme creation and testing
- Accessibility testing tools
- Apply color theory to previous D3 examples

**Assignment:** Exercise 5 - Color design with D3 scales (due Oct 8)

### **Week 6** (Oct 9) - Group Projects and Design Ethics
**Learning Objectives:** Understand group project requirements and milestones; identify misleading visualizations; recognize ethical design principles

**Lecture:** [Week 6 - Group Projects](slides/week6-group-projects.html)
- Group project overview and timeline
- Five milestones: Proposal, Data & Sketches, First Draft, Second Draft, Final
- Team formation and collaboration strategies
- Choosing topics and datasets (focus on NYC urban data)
- Example projects and evaluation criteria
- **Plus:** Deceptive visualization and design ethics discussion

**Required Readings:**
- Chapter 2: Graphical Integrity, in *The Visual Display of Quantitative Information*. Edward Tufte. 2001.
- [Misinformed by Visualization: What Do We Learn From Misinformative Visualizations?](https://arxiv.org/pdf/2104.14332.pdf). Lo, Gupta & Shigyo. EuroVis 2022.

**Optional Readings:**
- [Truncating the Y-Axis: Threat or Menace?](https://arxiv.org/pdf/1907.02035.pdf). Correll, Bertini & Franconeri. 2020.
- [Viral Visualizations: How Coronavirus Skeptics Use Orthodox Data Practices to Promote Unorthodox Science Online](https://arxiv.org/pdf/2101.07993.pdf). Lee et al. ACM CHI 2021.

**Lab:** [Lab: Intro to Interactions and Deceptive Visualizations](/2026-InfoVis-CSE/labs/week6-lab.html)
- Team formation activities
- NYC Open Data exploration
- Project brainstorming and proposal planning
- Start forming teams on Discord #project-teams

**Assignment:**
- Form teams by Oct 16
- Browse NYC Open Data for project ideas
- Exercise 6 - Design misleading vs. honest versions of same data (due Oct 15)

*Note: Fall Break falls on Monday, October 12, and does not affect Friday sessions.*

### **Week 7** (Oct 16) - Interaction in Visualization
**Learning Objectives:** Understand why interaction is essential for data exploration; master the 12 interactive dynamics; design effective interactive visualizations

**Lecture:** [Week 7 - Interactivity in Information Visualization](slides/week7-interaction.html)
- Why interaction matters: From presentation to exploration
- Bridging the gulfs (HCI concepts)
- Shneiderman's Visual Information Seeking Mantra
- The 12 interactive dynamics (Heer & Shneiderman taxonomy):
  - **Data & View Specification:** Visualize, Filter, Sort, Derive
  - **View Manipulation:** Select, Navigate, Coordinate, Organize
  - **Process & Provenance:** Record, Annotate, Share, Guide
- Modern interaction frameworks (Libra)
- Case studies: FilmFinder, VisTrails, TaxiVis

**Required Readings:**
- [The Eyes Have It: A Task by Data Type Taxonomy](/2026-InfoVis-CSE/refs/Shneiderman_1996_The_Eyes_Have_It.pdf). Shneiderman. IEEE Symposium on Visual Languages 1996.
- [Interactive Dynamics for Visual Analysis](/2026-InfoVis-CSE/refs/Heer_Shneiderman_2012_Interactive_Dynamics_Visual_Analysis.pdf). Heer & Shneiderman. ACM Queue 2012.

**Recommended Readings:**
- [Toward a Deeper Understanding of the Role of Interaction in Information Visualization](/2026-InfoVis-CSE/refs/Yi_2007_Toward_Deeper_Understanding_Interaction.pdf). Yi et al. IEEE TVCG 2007.
- [The Science of Interaction](/2026-InfoVis-CSE/refs/Pike_2009_Science_of_Interaction.pdf). Pike et al. Information Visualization 2009.
- [Libra: Composable Interactions](/2026-InfoVis-CSE/refs/Zhao_2025_Libra_Composable_Interactions.pdf). Zhao et al. CHI 2025.

**Lab:** [Lab: Building Interactive Visualizations](labs/week7-lab.html)
- D3 event handling (hover, click, brush)
- Implementing filtering and dynamic queries
- Tooltip and details-on-demand
- Brushing and linking across multiple views
- Creating coordinated visualizations

**Assignment:** Exercise 7 - Interactive visualization design and implementation (due Oct 22)

### **Week 8** (Oct 23) - Foundations of Geovisualization: 2D Maps
**Learning Objectives:** Understand map projections and geographic data; create effective choropleth and point maps

**Lecture:** [Week 8 - Foundations of Geovisualization](slides/week8-geovis-2d-maps.html)
- When to use a map (and when a bar chart is better)
- Map projections and their trade-offs
- Map taxonomy: choropleth, proportional symbol, cartogram, flow
- Four choropleth pitfalls: normalization, classification, color, geography
- When to abandon geographic accuracy (the London Tube map)
- Supplemental: GeoJSON/TopoJSON, classification methods, Leaflet.js

**Required Readings:**
- [GeoLinter: A Linting Framework for Choropleth Maps](https://arxiv.org/pdf/2310.13707). Lei, Fan, MacEachren & Maciejewski. IEEE TVCG 2023.
- [When Maps Shouldn't Be Maps](https://www.ericson.net/content/2011/10/when-maps-shouldnt-be-maps/). Matthew Ericson. 2011.

**Optional Readings:**
- [Datawrapper Guide to Choropleth Maps](https://www.datawrapper.de/blog/choroplethmaps)
- [Surprise! Bayesian Weighting for De-Biasing Thematic Maps](https://idl.cs.washington.edu/files/2017-SurpriseMaps-InfoVis.pdf). Correll & Heer. IEEE TVCG 2017.
- [Research Challenges in Geovisualization](https://www.researchgate.net/publication/313573280_Research_challenges_in_geovisualization_Cartography_Geograph). MacEachren & Kraak. Cartography and Geographic Information Science 2001.
- *How to Lie with Maps*. Mark Monmonier. University of Chicago Press.
  
**Lab:** [Plotting and Troubleshooting GeoJSON with D3](/2026-InfoVis-CSE/labs/week8-lab.html)
- D3 geo projection setup
- Loading and displaying maps
- Creating choropleth maps with real data
- Point mapping exercises

**Assignment:** **Mini-project 1 begins** - Geographic visualization (due Nov 5)

### **Week 9** (Oct 30) - Urban Visualization I: Flows, Time & Interactivity
**Learning Objectives:** Design visual query models for large spatio-temporal urban data; understand brushing and linking at scale

**Lecture:** [Week 9 - Urban Visualization I](slides/week9-urban-flows-interactivity.html)
- Urban data characteristics (scale, density, complexity, dynamism)
- Visual query models for spatio-temporal data
- TaxiVis case study: temporal and spatial queries, origin-destination flows
- Brushing and linking across coordinated views
- Performance optimization (k-d trees, level-of-detail rendering)
- Case studies: social inequality, transportation hubs, Hurricane Sandy

**Required Readings:**
- [Visual Exploration of Big Spatio-Temporal Urban Data: A Study of New York City Taxi Trips](https://ieeexplore.ieee.org/document/6634127/). Ferreira, Poco, Vo, Freire & Silva. IEEE TVCG 2013.
- [NYC Taxi Open Data](https://www1.nyc.gov/site/tlc/about/tlc-trip-record-data.page)

**Optional Readings:**
- [Hägerstrand's Space-Time Cube](https://en.wikipedia.org/wiki/Space-time_cube)
- [Peuquet's Triad Framework](https://doi.org/10.1111/j.1538-4632.1994.tb00302.x)

**Lab:** [Building interactive spatio-temporal visualization](/2026-InfoVis-CSE/labs/week9-lab.html)
- D3 time scales and axes
- Building coordinated linked views
- Brushing and zooming over spatio-temporal data
- Origin-destination flow rendering

**Assignment:** **Mini-project 2 begins** - Temporal visualization (due Nov 19)

### **Week 10** (Nov 6) - Urban Visualization II: 3D Form, Design & Simulation
**Learning Objectives:** Link 3D city models with 2D data views; reason critically about when 3D is warranted

**Lecture:** [Week 10 - Urban Visualization II](slides/week10-urban-3d-simulation.html)
- Kevin Lynch's "Image of the City"
- Challenges of 3D urban planning visualization
- The Urbane framework: linking 3D city models with 2D data views
- Interactive impact analysis (sky exposure, shadows, viewsheds)
- Performance-driven design: exploring thousands of building variants
- Critical reflection on when to use 3D vs 2D

**Required Readings:**
- [Urbane: A 3D Framework to Support Data Driven Decision Making in Urban Development](https://hvo.github.io/papers/urbane.pdf). Ferreira et al. IEEE VIS 2015.
- Lynch (1960). The Image of the City (excerpts).

**Optional Readings:**
- [CesiumJS](https://cesium.com/platform/cesiumjs/) - 3D geospatial visualization
- [Deck.gl](https://deck.gl/) - GPU-powered visualization layers

**Lab:** [3D Visualization: Transformations](/2026-InfoVis-CSE/labs/week10-lab.html)
- Common Libraries for 3D Visualizations
- Re-Visiting Algebra
- 2D Transformations
- Homogeneous Coordinates
- 3D Transformations
- Model-View-Projection

**Assignment:** Continue Mini-project 2 (due Nov 19)

### **Week 11** (Nov 13) - Clustering and Dimensionality Reduction
**Presenter:** Giancarlo Pereira
**Learning Objectives:** Understand how to compute, judge and visualize clusterings; understand PCA, t-SNE, and UMAP for high-dimensional data visualization; recognize critical pitfalls in dimensionality reduction

**Lecture:** [Week 11 - Clustering and Dimensionality Reduction](slides/week11-clustering.html)
- Clustering Iris: K-means, DBSCAN, hierarchical methods, and when each fails
- Judging a clustering: against labels, choosing k (elbow and silhouette), dendrograms
- Seeing a clustering: arbitrary cluster colors, clustered heatmaps, silhouette plots
- Dimensionality reduction fundamentals and the manifold hypothesis
- Principal Component Analysis (PCA)
- t-SNE: power and pitfalls
- UMAP: modern alternative
- Critical visualization principles for non-linear methods
- Judging a projection: trustworthiness and continuity

**Required Readings:**
- [How to Use t-SNE Effectively](https://distill.pub/2016/misread-tsne/). Wattenberg, Viégas & Johnson. Distill 2016. **ESSENTIAL!**
- [Understanding UMAP](https://pair-code.github.io/understanding-umap/). Coenen & Pearce. Google PAIR.

**Optional Readings:**
- [Visualizing Data using t-SNE](http://jmlr.org/papers/v9/vandermaaten08a.html). van der Maaten & Hinton. JMLR 2008.
- [UMAP: Uniform Manifold Approximation and Projection](https://arxiv.org/abs/1802.03426). McInnes, Healy & Melville. ArXiv 2018.
- [Wolfram Clustering Tutorial](https://www.wolfram.com/language/introduction-machine-learning/clustering/)

**Lab:** [Dimensionality Reduction & Clustering](/2026-InfoVis-CSE/labs/week11-lab.html) (Observable notebook)
- Re-exploring the Iris dataset
- Principal Component Analysis in JavaScript
- K-means clustering in JavaScript
- Group project and AI-policy reminders

**Assignment:** **Mini-project 3 begins** - Network visualization (due date announced in lab)

### **Week 12** (Nov 20) - Visualizing Time-Oriented Data
**Learning Objectives:** Design effective time series visualizations; understand sequential, cyclic, and hierarchical time structures

**Lecture:** [Week 12 - Visualizing Time-Oriented Data](slides/week11-temporal-data.html)
- Temporal data fundamentals (event vs measurement data)
- Time structures: sequential, cyclic, hierarchical
- Line charts and aspect ratios (Banking to 45°)
- Multiple time series: spaghetti plots vs small multiples
- Stacked area charts and their limitations
- Semantic vs geometric zoom
- Heat maps and calendar visualizations
- Periodic patterns: radial layouts and spirals
- Horizon charts and sparklines
- Measles by state and year: the WSJ heat map (1928-2012), 2025-2026 weekly cases, and an updated 1928-2026 heat map
- Opening example: NYC taxi and for-hire trips, 2009-2025

**Required Readings:**
- [The Shape Parameter of a Two-Variable Graph](https://doi.org/10.1080/01621459.1988.10478613). Cleveland, McGill & McGill. JASA 1988.
- [Sizing the Horizon: The Effects of Chart Size and Layering on the Graphical Perception of Time Series Visualizations](https://doi.org/10.1145/1518701.1518897). Heer, Kong & Agrawala. ACM CHI 2009.

**Optional Readings:**
- [Graphical Perception of Multiple Time Series](https://idl.cs.washington.edu/files/2009-GraphicalPerceptionMultiple-InfoVis.pdf). Heer, Kong & Agrawala. IEEE InfoVis 2009.
- [The Connected Scatterplot for Presenting Paired Time Series](https://eagereyes.org/papers/the-connected-scatterplot-for-presenting-paired-time-series). Haroz, Kosara & Franconeri. IEEE TVCG 2016.
- [Visualizing Time-Series on Spirals](https://doi.org/10.1109/INFVIS.2001.963273). Weber, Alexa & Müller. IEEE InfoVis 2001.

**Lab:** [Group Project Evaluation](/2026-InfoVis-CSE/labs/week12-lab.html)
- Group project milestone reminders
- What makes a good project; evaluation criteria
- Exercise: critiquing existing visualizations and dashboards

**Assignment:** Continue Mini-project 3

### **Thanksgiving Recess** (Nov 26-27) - **NO CLASS**
**Assignment:** Continue Mini-project 3 and prepare group project presentations

### **Week 13** (Dec 4) - Visualizing Network Data
**Learning Objectives:** Master network and tree visualization techniques; understand layout algorithms; design effective hierarchical visualizations

**Lecture:** [Week 13 - Visualizing Network Data](slides/week13-network-data.html)
- Network data structures and properties
- Node-link diagrams and force-directed layouts
- Fixed layout patterns (circular, linear, grid)
- Matrix representations and adjacency views
- Tree visualization techniques:
  - Dendrograms and hierarchical clustering
  - Treemaps and space-filling layouts
  - Sunburst and icicle plots
  - Decision tree visualization
- Edge bundling for hierarchical data
- Interactive network exploration (live D3 force simulation)
- Course wrap-up (last lecture)

**Required Readings:**
- [Hierarchical Edge Bundles: Visualization of Adjacency Relations in Hierarchical Data](http://www.aviz.fr/wiki/uploads/Teaching2014/bundles_infovis.pdf). Danny Holten. IEEE InfoVis 2006.
- [Squarified Treemaps](https://courses.cs.washington.edu/courses/cse512/25sp/uwnetid/readings/trees/Bruls_SquarifiedTreemaps.pdf). Bruls, Huizing & van Wijk. 2000.

**Optional Readings:**
- [ManyNets: An Interface for Multiple Network Analysis and Visualization](http://dmrussell.net/CHI2010/docs/p213.pdf). Freire et al. ACM CHI 2010.
- [D3 Graph Theory](https://d3gt.com/). Interactive D3 graph algorithm visualizations.

**Lab:** In-class network visualization exercises
- D3 force simulation implementation
- Creating node-link diagrams with interactive layouts
- Matrix view creation and comparison
- Treemap implementation
- Network layout algorithm exploration

**Assignment:** Complete Mini-project 3 (due Dec 4), submit group project Milestone 5 (due Dec 7), and prepare final project presentations

### **Week 14** (Dec 11) - Final Project Presentations and Course Wrap-up
**Learning Objectives:** Present and critique visualization projects; reflect on learning; plan continued development

**Presentations:**
- Group project presentations (Milestone 5)
- Peer feedback and evaluation
- Q&A and critique sessions

**Wrap-up:**
- Course reflection and key takeaways
- Resources for continued learning
- Career advice and next steps
- Course evaluations