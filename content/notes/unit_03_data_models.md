# Unit 3: Spatial Data Structure and Database Design

**Syllabus:** U03 | **Teaching time:** 6 hours | **High-yield focus:** raster/vector models and topology

## U03-T01 Geographic phenomena, objects, fields and spatial modeling

**Priority:** P2 | **Study time:** 30 minutes | **PYQ:** 2080 Q1 (part)

A **geographic phenomenon** is something located in space that can be observed or inferred, such as a road, rainfall, or land ownership. Spatial modeling creates a purposeful digital abstraction of that phenomenon.

The **object view** treats reality as identifiable entities with boundaries: parcels, buildings, wells. The **field view** assigns a value at every location: elevation, temperature, pollution. Boundaries can be crisp or fuzzy. The analyst chooses a model based on the question, scale, available measurements, and acceptable uncertainty.

Modeling steps: define purpose -> identify phenomena -> choose object/field representation -> select geometry and attributes -> set CRS and scale -> define relationships and constraints -> validate against reality.

**Common mistake:** Assuming the model is reality. A model omits detail and embeds decisions.

**Quick recall:** Define geographic phenomenon and spatial model. Object versus field? Why does purpose determine representation?

## U03-T02 Vector and raster data models

**Priority:** P1 | **Study time:** 55 minutes | **PYQs:** 2080 Q1, 2081 Q1

### Vector

Vector data represents discrete entities with coordinates: point, polyline, and polygon. It supports precise boundaries, compact storage for sparse features, topology, and high-quality cartography. Its analysis can be geometrically complex.

### Raster

Raster data divides space into a regular grid. Each cell stores a value. It naturally represents continuous fields, imagery, and map algebra. Its quality depends strongly on cell size, alignment, extent, and classification; fine rasters consume storage.

| Dimension | Vector | Raster |
|---|---|---|
| Structure | Coordinate geometries | Regular cells |
| Best for | Discrete objects | Continuous fields and imagery |
| Boundary | Precise coordinate line | Stair-step approximation |
| Overlay | Geometric intersection | Cell-by-cell calculation |
| Topology | Can be explicit | Neighborhood is implicit |
| Storage | Efficient for sparse features | Depends on rows, columns, bands |

```text
Vector:  • well  ---- road  [polygon parcel]
Raster:  +---+---+---+
         | 2 | 2 | 5 |
         +---+---+---+
         | 1 | 4 | 5 |
         +---+---+---+
```

**Conversion:** rasterization assigns cells from vector geometry using a cell size and rule. Vectorization traces raster regions or lines into geometry, followed by cleaning and attribution. Both can lose information.

**Example:** Parcels are best stored as polygons; satellite reflectance as raster bands. For flood risk, both can be combined by rasterizing parcels or performing zonal statistics.

**Common mistakes:** Claiming one model is always more accurate; ignoring raster origin/alignment; using raster conversion without stating cell size.

**Quick recall:** Give three strengths of each model. What controls raster detail? Rasterization versus vectorization? Choose models for roads, elevation, and land cover.

## U03-T03 Spatial relationships and topology

**Priority:** P1 | **Study time:** 50 minutes | **PYQs:** 2079 Q1, 2081 Q8

**Topology** records relationships that remain under continuous transformation, especially **connectivity, adjacency, and containment**.

- Connectivity: road arcs meet at a shared node, enabling route tracing.
- Adjacency: two ward polygons share a boundary.
- Containment: a school point lies inside a municipality polygon.

A **spaghetti model** stores each feature independently. Shared boundaries may be duplicated and gaps/overlaps are easy to introduce. A **topological model** stores shared nodes, arcs, faces, and relationships explicitly or enforces equivalent rules.

| Spaghetti | Topological |
|---|---|
| Simple capture and display | More structured creation and maintenance |
| Duplicate shared coordinates | Shared boundaries represented consistently |
| Relationships calculated when needed | Relationships stored or enforced |
| Poor network tracing | Supports connectivity and adjacency queries |
| Editing one feature may create gaps | Rules can detect gaps, overlaps, dangles |

```text
Spaghetti: |A| |B|  separate boundary lines
Topology:  |A|B|    one shared arc, two faces
Network:   node o----arc----o node
```

To draw in the exam, label nodes, arcs, and left/right polygons. Show a dangling arc as a possible error. Mention that topological validity does not guarantee positional accuracy.

**Common mistakes:** Defining topology only as connectivity; claiming raster has no spatial relations; confusing a geometry that looks connected with a network that is topologically connected.

**Quick recall:** Define three core relations. Why does topology reduce shared-boundary inconsistency? What is a dangle? Can topologically correct data be inaccurate?

## U03-T04 GIS data formats and data conversion

**Priority:** P3 | **Study time:** 25 minutes | **PYQ:** 2080 Q4 (part)

Common vector formats include GeoPackage, Shapefile, GeoJSON, KML, and database geometry. Common raster formats include GeoTIFF and imagery-specific products. Formats differ in geometry support, field names/types, CRS metadata, indexing, file organization, and interoperability.

Conversion workflow: inspect source and metadata -> define target purpose and schema -> transform CRS if required -> convert -> validate feature count, geometry, attributes, nulls, extents, and units -> document lineage.

Shapefile is widely supported but has multiple companion files and field limitations. GeoPackage is a single SQLite-based container that can store vector and raster tables. GeoJSON is convenient for web interchange but may be inefficient for large datasets.

**Quick recall:** Name three vector and two raster formats. What must be validated after conversion? Why can conversion lose information?

## U03-T05 Spatial database and geodatabase design

**Priority:** P2 | **Study time:** 40 minutes | **PYQ:** 2080 Q11

A **geodatabase** stores spatial geometry, attributes, coordinate reference, relationships, constraints, and often behavior in a managed database.

Design procedure:

1. Define users, decisions, queries, scale, update frequency, and quality requirements.
2. Inventory source data and standards.
3. Build a conceptual model of entities and relationships.
4. Create a logical schema: tables, keys, geometry types, domains, subtypes, and cardinalities.
5. Select CRS and tolerances.
6. Define topology and integrity rules.
7. Design metadata, versioning, security, backup, and editing workflow.
8. Implement a prototype, load data, index it, test queries, validate, and document.

```text
PARCEL(parcel_id PK, land_use, geom Polygon)
OWNER(owner_id PK, name)
PARCEL_OWNER(parcel_id FK, owner_id FK, share)
```

The linking table resolves a many-to-many relationship. Spatial indexes accelerate candidate searches using bounding boxes before exact geometry tests.

**Common mistakes:** Starting with software tables before requirements; using feature names as keys; choosing CRS after loading; omitting metadata and update responsibility; storing derived values without a refresh rule.

**Quick recall:** Conceptual versus logical versus physical design? Why use domains? What does a spatial index do? How is many-to-many represented?

## Unit 3 rapid revision

- Object and field views are complementary abstractions.
- Vector favors discrete entities; raster favors continuous fields and cell-based analysis.
- Topology supports connectivity, adjacency, containment, and integrity rules.
- Conversion must preserve schema, CRS, meaning, and lineage.
- Database design starts with purpose and constraints, not file format.

**Linked resources:** Families `F-DATA-MODELS`, `F-TOPOLOGY`, `F-GEODATABASE`, and `F-GIS-BENEFITS-CONVERSION`.
