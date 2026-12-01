# Unit 7: Open GIS

**Syllabus:** U07 | **Teaching time:** 7 hours | **High-yield focus:** Open GIS and Web GIS

## U07-T01 Open concepts in GIS

**Priority:** P3 | **Study time:** 25 minutes | **PYQ:** 2079 Q3

Open GIS combines open standards, open-source software, open data, transparent methods, and interoperable services. These ideas are related but distinct.

- Open source concerns software source code and license rights.
- Open data concerns legal permission to access and reuse data.
- Open standards define public interfaces or encodings that independent systems can implement.
- Open science emphasizes reproducible methods and evidence.

Benefits include transparency, reduced vendor lock-in, adaptability, community review, local capacity, and interoperability. Limitations include skill requirements, fragmented support, variable data quality, maintenance burden, and license compatibility.

**Quick recall:** Distinguish open source, open data, and open standards. State three benefits and three limitations. Does free-of-cost mean open?

## U07-T02 Open-source software for spatial analysis

**Priority:** P3 | **Study time:** 30 minutes | **PYQ:** 2079 Q3

Examples include QGIS for desktop workflows, GRASS GIS and SAGA for analysis, GDAL/OGR for data translation and raster/vector processing, PostGIS for spatial databases, GeoServer for web services, and Leaflet or OpenLayers for browser mapping.

A good exam answer names the role, not just the product. A typical open stack is PostGIS storage -> GeoServer services -> OpenLayers client, with QGIS for editing and analysis.

Selection criteria include required functions, license, standards support, active maintenance, documentation, security, performance, staff skills, plugin quality, and total cost of ownership.

**Quick recall:** Give six tools and roles. Why is open source not zero-cost? What is GDAL used for? Desktop versus server software?

## U07-T03 Web GIS systems

**Priority:** P1 | **Study time:** 55 minutes | **PYQs:** 2079 Q3; 2080 Q12b; 2081 Q11

**Web GIS** delivers geospatial data, maps, analysis, or editing through web technologies over a network. It separates presentation, application/service logic, and data management.

```text
Browser client
  | HTTP requests: tiles, features, queries
Web/GIS server
  | SQL and spatial operations
Spatial database / files
```

The client handles interaction and display. The web/GIS server authenticates requests, renders maps or provides features, and executes business logic. The database stores geometry, attributes, indexes, and permissions.

Benefits: platform-independent access, centralized updates, broad sharing, collaboration, near-real-time information, integration with other web systems, and reduced client installation. Limitations: network dependence, latency, security/privacy risks, browser/device variation, server load, offline limitations, and data generalization needs.

Map images protect complex styling and reduce client work but provide less feature flexibility. Vector features enable rich interaction but can be heavy and may expose sensitive detail. Tiles/cache improve speed at the cost of freshness and storage.

**Common mistakes:** Defining Web GIS as a static map image; omitting the data tier; claiming it always requires open-source software; ignoring authentication and scale-dependent generalization.

**Quick recall:** Define Web GIS. Draw three-tier architecture. State five benefits and four limitations. Tiles versus features? Why cache?

## U07-T04 Open-source GIS data

**Priority:** P3 | **Study time:** 25 minutes

Open geospatial data may come from government portals, OpenStreetMap, Earth-observation programs, scientific repositories, and community mapping. Assess license, completeness, positional and attribute quality, date, resolution, CRS, lineage, geographic bias, and fitness for purpose before use.

An open license should specify permissions and obligations such as attribution, share-alike, or notice retention. A downloadable dataset with no license is not automatically reusable.

**Quick recall:** List six evaluation criteria. Why is completeness spatially uneven? What does attribution require? Open data versus authoritative data?

## U07-T05 GIS application case studies

**Priority:** P3 | **Study time:** 30 minutes

### Disaster response

Inputs: hazard extent, buildings, roads, population, shelters, field reports. Analysis: overlay exposure, network accessibility, service areas, and priority ranking. Outputs: evacuation maps and operational dashboards. Risks: outdated roads, double-counted population, and publishing sensitive household locations.

### Urban site selection

Inputs: land ownership, slope, roads, utilities, protected areas, and demand. Analysis: exclusions, standardized criteria, weighted overlay, candidate ranking, and sensitivity analysis. Outputs: alternatives with reasons and uncertainty, not one “perfect” site.

### Agricultural monitoring

Inputs: multispectral time series, parcels, weather, soils, and field samples. Analysis: vegetation indices, anomaly detection, zonal summaries, and validation. Outputs: crop-condition maps and targeted field inspection.

Case-study answer structure: objective -> input data -> preparation -> analysis -> output -> decision -> limitation/ethics.

**Quick recall:** Apply the seven-part case structure. Why perform sensitivity analysis? What ground truth is needed for crop monitoring?

## Unit 7 rapid revision

- Open source, open data, and open standards are separate concepts.
- A Web GIS normally uses client, service, and data tiers.
- Name open tools with their roles.
- Evaluate open data by license, quality, date, completeness, CRS, and purpose.
- A strong case study links inputs, method, output, decision, and limitation.

**Linked resources:** Family `F-OPEN-WEB-GIS` and Unit 7 practice filters.
