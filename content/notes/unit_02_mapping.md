# Unit 2: Digital Mapping Concepts and Visualization

**Syllabus:** U02 | **Teaching time:** 5 hours | **High-yield focus:** map projections, coordinate systems, datum/geoid/ellipsoid, map elements

## U02-T01 Geographic features, attributes and database mapping

**Priority:** P3 | **Study time:** 20 minutes

A real-world phenomenon is represented as a discrete **feature** or a continuous **field**. A well is a point, a road is a line, and a municipality is a polygon. Elevation and temperature are continuous fields commonly represented by rasters or sampled points. Attributes describe features, and a feature table maintains one row per feature.

Representation depends on purpose and scale. A city may be a point on a national map and a polygon on a municipal map. This is **cartographic abstraction**, not an error.

**Quick recall:** Feature versus field? When can the same object use different geometries? What connects a map feature to a database record?

## U02-T02 Thematic maps, layers, scale, resolution and representation

**Priority:** P2 | **Study time:** 30 minutes | **PYQs:** 2080 Q12c, 2081 Q12b

A **map layer** groups related features in a common coordinate system and schema. Layers allow roads, rivers, land use, and wards to be managed separately and combined when needed.

A **thematic map** emphasizes a variable or theme. Common types include choropleth maps for normalized rates, graduated symbols for quantities, dot-density maps for distributions, isolines for continuous fields, and categorical maps for classes.

**Scale** is the ratio of map distance to ground distance. At 1:50,000, 1 cm represents 50,000 cm or 500 m. A large-scale map such as 1:5,000 shows a small area in greater detail; a small-scale map such as 1:1,000,000 shows a large area with less detail.

**Spatial resolution** is the smallest distinguishable spatial unit. For a raster it is normally cell size. Smaller cells mean finer spatial resolution but larger storage and greater processing cost. Resolution is not the same as positional accuracy.

**Worked example:** At 1:25,000, a road measures 8.4 cm. Ground distance = 8.4 × 25,000 cm = 210,000 cm = 2.1 km.

**Practice:** A 6 km river appears 12 cm long. Find the representative fraction. Answer: 12 cm : 600,000 cm = 1:50,000.

**Common mistakes:** Reversing large and small scale; mapping raw counts in a choropleth when area or population differs; assuming a 10 m cell is accurate to 10 m.

**Quick recall:** Define layer, scale, and resolution. Why normalize choropleth values? Fine versus coarse resolution? Calculate ground distance from RF.

## U02-T03 Map outputs, elements, design and layout

**Priority:** P2 | **Study time:** 25 minutes | **PYQs:** 2079 Q12c, 2081 Q12a

Essential map elements are **title, map body, legend, scale, north indication, source, author/date, coordinate or projection information**, and often an inset/location map and neatline. Include only elements that help interpretation.

Visual hierarchy should make the subject most prominent. Use legible symbols, balanced spacing, consistent typography, sensible color contrast, and a legend that matches visible symbols. Classification method and number of classes can change the perceived pattern, so both require justification.

```text
+----------------------------------+
| Title                 North arrow|
|                                  |
|             MAP BODY             |
|                                  |
| Legend   Scale bar   Source/CRS   |
+----------------------------------+
```

To reproduce by hand, draw a clean rectangle and label each element. Keep the map body largest. Do not draw a decorative north arrow larger than the actual map.

**Common mistakes:** Missing units on scale; legend items absent from the map; misleading color order; overcrowding; no source or coordinate reference.

**Quick recall:** List seven map elements. What is visual hierarchy? When is a north arrow unnecessary? Why cite data source and projection?

## U02-T04 Coordinate systems, projection systems and conversion

**Priority:** P0 | **Study time:** 75 minutes | **PYQs:** 2079 Q5, Q6, Q12a; 2080 Q3; 2081 Q7

### Earth models

The **geoid** is an irregular equipotential gravity surface approximating mean sea level. An **ellipsoid** is a smooth mathematical surface formed by rotating an ellipse, used for calculations. A **datum** connects an ellipsoid to the Earth and defines its origin, orientation, and scale. Coordinates are meaningful only with their datum and coordinate reference system (CRS).

```text
Terrain:    /\___/\
Geoid:      ~~~~~~~~  irregular gravity surface
Ellipsoid:  (______)  smooth mathematical model
```

### Geographic and projected coordinates

A **geographic coordinate system** uses angular latitude and longitude on an ellipsoid. A **projected coordinate system** transforms the curved surface to a plane and normally uses linear units such as metres. No flat map preserves shape, area, distance, and direction everywhere.

| Projection property | Preserves | Typical use |
|---|---|---|
| Conformal | Local angles and shapes | Topographic mapping, navigation |
| Equal-area | Area | Population, land-cover comparison |
| Equidistant | Selected distances | Distance from a center or line |
| Azimuthal | Selected directions | Navigation from a center |

Projection surfaces are cylindrical, conic, or planar/azimuthal. They may be tangent or secant and oriented normally, transversely, or obliquely.

### UTM

The **Universal Transverse Mercator (UTM)** system divides the world from 80°S to 84°N into 60 zones, each 6° of longitude wide. Each zone uses a Transverse Mercator projection centered on its central meridian. A false easting of 500,000 m avoids negative eastings; the southern hemisphere uses a 10,000,000 m false northing. UTM is conformal and well suited to regional mapping within a zone, but unsuitable for a dataset spanning many zones without careful handling.

### Projection parameters

Important parameters include central meridian, latitude of origin, standard parallel(s), scale factor, false easting, false northing, angular unit, linear unit, ellipsoid, and datum.

### Coordinate conversion

**Reprojection** transforms coordinates between CRSs. **Datum transformation** may also be required because identical latitude/longitude values on different datums can locate different ground positions. “Define projection” only labels coordinates; “project” changes coordinate values. Assigning the wrong CRS does not repair data.

**Worked reasoning:** For a study area centered at 85°E, zone number = floor((85 + 180)/6) + 1 = 45. Nepal spans UTM zones 44 and 45, so a national project must choose its CRS deliberately rather than merging zone coordinates blindly.

**Exam diagram:** Draw globe -> projection surface -> flat grid. Label distortion and the property preserved. For UTM, sketch vertical 6° zones and one central meridian.

**Common mistakes:** Confusing datum and projection; writing that Mercator preserves area; treating degrees as metres; calculating distance before projecting appropriately; using Web Mercator for precise area measurement.

**Quick recall:** Relate geoid, ellipsoid, and datum. Geographic versus projected CRS? Four preservation properties? State four UTM facts. Define versus project? Why can datum transformation be necessary?

## Unit 2 rapid revision

- Large scale means larger representative fraction and more detail.
- Resolution is distinguishable detail, not guaranteed accuracy.
- Map design is communication, not decoration.
- Every projection distorts something. Choose according to purpose and extent.
- A CRS includes datum, coordinate system, projection, parameters, and units.

**Linked resources:** Families `F-PROJECTIONS`, `F-GEOID-DATUM`, and `F-MAP-DESIGN`.
