# Unit 1: Introduction to Geographic Information System

**Syllabus:** U01 | **Teaching time:** 5 hours | **Exam role:** definitions, functions, components, benefits, and spatial versus attribute data

## U01-T01 GIS overview, concepts and components

**Priority:** P2 | **Study time:** 25 minutes | **Prerequisite:** basic computer and map concepts

### Understand it

A **Geographic Information System (GIS)** is a computer-based system for working with information that has a location. A spreadsheet can tell us how many dengue cases occurred; GIS can also show where they occurred, whether they form clusters, and which health posts are nearest. Location is the organizing key.

GIS solves questions such as **what is where**, **what is near what**, **what has changed**, and **where is the best place**. It combines a map with a database and analytical tools.

### Examination-ready explanation

GIS is an integrated system of **hardware, software, data, people, and methods** used to capture, store, manage, query, analyze, and display geographically referenced data.

| Component | Role | Example |
|---|---|---|
| Hardware | Input, processing, storage, output | GNSS receiver, workstation, server, plotter |
| Software | Data management, analysis, visualization | QGIS, GRASS GIS, PostGIS |
| Data | Spatial geometry and descriptive attributes | Roads plus road class and width |
| People | Design, operate, interpret, decide | Surveyor, analyst, planner |
| Methods | Standards and repeatable procedures | Digitizing rules, quality checks |

```text
Real world -> Capture -> Spatial database -> Query/analysis -> Map/report -> Decision
```

For an exam diagram, draw six boxes with arrows. Label the database at the center and show people using the output. Do not omit **data**, because it is the core resource.

**Example:** A municipality stores parcel polygons, owner records, roads, and flood zones. An overlay identifies parcels at risk and a network analysis finds evacuation routes.

**Common mistakes:** Calling GIS only “mapping software”; omitting people and procedures; confusing GIS with GPS.

**Quick recall:** Define GIS. Name five components. Which questions can GIS answer? Why is location a useful database key?

## U01-T02 Origin and history of GIS and geospatial technology

**Priority:** P3 | **Study time:** 15 minutes

Modern GIS grew from cartography, surveying, geography, statistics, computer graphics, and database management. Early computer mapping automated thematic maps. The **Canada Geographic Information System**, developed in the 1960s for land inventory, is commonly recognized as an early operational GIS. Later developments included raster analysis, topological vector structures, desktop GIS, GNSS, satellite remote sensing, Web GIS, cloud processing, and volunteered geographic information.

An exam answer should present a sequence rather than isolated dates: manual maps -> computer mapping -> database-linked GIS -> desktop GIS -> network and Web GIS -> mobile, cloud, sensor, and open geospatial ecosystems.

**Limitation:** Historical accounts vary in what they call the “first GIS”; avoid an absolute claim without qualification.

**Quick recall:** Which disciplines contributed to GIS? Why was database linkage a major advance? List three modern geospatial technologies.

## U01-T03 Functions and benefits of GIS

**Priority:** P1 | **Study time:** 35 minutes | **PYQs:** 2079 Q4 (5), 2080 Q4 (part), 2081 Q1 (3)

### Core functions

1. **Data capture:** surveying, GNSS, digitizing, scanning, imagery, field forms.
2. **Storage and management:** organize geometries, attributes, relationships, metadata, and indexes.
3. **Editing and transformation:** correct errors, georeference, convert formats and projections.
4. **Query:** select by attribute (`population > 5000`) or location (schools within a flood zone).
5. **Spatial analysis:** buffer, overlay, network, terrain, interpolation, raster algebra.
6. **Visualization and output:** maps, charts, dashboards, 3D scenes, reports, web services.

### Benefits

GIS integrates diverse datasets, improves consistency, exposes spatial patterns, tests alternatives, reduces repeated manual work, supports evidence-based decisions, and communicates complex results visually. Its value depends on data quality and a sound analysis design.

**GPS and remote sensing connection:** GPS/GNSS supplies accurate positions and field observations. Remote sensing supplies repeated, wide-area measurements. GIS stores these observations, relates them to other layers, analyzes them, and produces decision-ready outputs.

**Answer frame for 5 marks:** definition (0.5), five functions (2.5), GPS and RS roles (1.5), example (0.5).

**Common mistakes:** Listing applications instead of functions; saying GIS automatically makes correct decisions; treating remote sensing as a synonym for GIS.

**Quick recall:** State the six functional stages. Give one location query. How does GIS support a decision without replacing the decision-maker?

## U01-T04 Scope and application areas of GIS

**Priority:** P3 | **Study time:** 15 minutes

Applications include urban planning, cadastral management, agriculture, forestry, disaster risk reduction, public health, transport, utilities, hydrology, environmental monitoring, business location, archaeology, defense, and citizen services.

A strong application answer links **data -> analysis -> decision**. Example: in landslide management, terrain, geology, rainfall, land cover, and road layers are weighted to create a susceptibility map; planners then prioritize slope stabilization and route inspection.

**Quick recall:** Give four application domains. For one domain, name inputs, analysis, and decision. Why is GIS valuable for multi-sector planning?

## U01-T05 DBMS, spatial data and attribute data

**Priority:** P2 | **Study time:** 35 minutes | **PYQ:** 2081 Q4 (5)

A **DBMS** defines, stores, queries, secures, and maintains data. A spatial DBMS adds geometry types, spatial reference systems, spatial indexes, and operations such as intersects and distance.

| Spatial data | Attribute data |
|---|---|
| Describes location, shape, and spatial relation | Describes non-spatial characteristics |
| Point, line, polygon, raster cell | Name, class, population, date |
| Displayed as geometry or surface | Displayed in a table |
| Queried with contains, intersects, near | Queried with equals, greater than, text match |

They are joined using a stable **key**. A ward polygon with `ward_id = 12` connects to a census row carrying the same ID. A one-to-one join adds one record per feature; one-to-many data may require a relationship table or aggregation. A **spatial join** transfers attributes using a spatial relationship, such as assigning each school point the ward polygon that contains it.

```text
Geometry table: ward_id | polygon
Attribute table: ward_id | name | population
                         ^ common key
```

**Common mistakes:** Joining on a name with inconsistent spelling; confusing an attribute join with a spatial join; ignoring duplicate keys; assuming a DBMS fixes inaccurate source data.

**Quick recall:** Define spatial and attribute data. What is a primary key? Attribute join versus spatial join? Why use a spatial index?

## Unit 1 rapid revision

- GIS integrates location, attributes, analysis, and visualization.
- Remember the five components: **hardware, software, data, people, methods**.
- The functional chain is capture -> manage -> transform -> query/analyze -> visualize -> decide.
- Spatial and attribute data connect through keys or explicit spatial relationships.

**Linked resources:** Question bank families `F-GIS-FUNCTIONS`, `F-GIS-BENEFITS-CONVERSION`, and `F-SPATIAL-ATTRIBUTE`; Unit 1 quiz and flashcard filters.
