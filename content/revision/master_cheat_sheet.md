# Master Cheat Sheet

## Definitions that must be exact

- GIS: integrated hardware, software, data, people, and methods for geographically referenced data capture, management, query, analysis, and display.
- Topology: spatial relationships such as connectivity, adjacency, and containment.
- Map projection: mathematical transformation from the curved Earth to a plane.
- Datum: reference framework that positions and orients an ellipsoid relative to Earth.
- Remote sensing: non-contact information acquisition by measuring reflected/emitted electromagnetic energy.
- GPS: satellite positioning, navigation, and timing system within GNSS.
- SDI: coordinated framework enabling discovery, access, sharing, and use of geospatial information.
- Metadata: structured information describing a dataset or service.
- Interpolation: estimation at unsampled locations from sampled observations.

## Comparison triggers

| Prompt | First distinction |
|---|---|
| Raster vs vector | cells/continuous fields vs coordinates/discrete objects |
| Spaghetti vs topology | independent duplicated geometry vs relationships/shared boundaries |
| Accuracy vs precision | closeness to truth vs repeatability |
| Active vs passive | sensor-provided energy vs natural energy |
| Local vs focal | corresponding cell vs neighborhood |
| Clip vs intersect | cookie-cutter input subset vs common analytical geometry and attributes |
| GIS vs GPS vs RS | system for integration/analysis vs positioning vs wide-area sensing |

## Formula and numerical reminders

- Ground distance = map distance × scale denominator.
- `RMSE = sqrt(sum(error²)/n)`.
- `pseudorange = c × travel time`.
- `NDVI = (NIR - Red)/(NIR + Red)`.
- `IDW estimate = sum(wi*zi)/sum(wi)`, `wi = 1/di^p`.
- `h = H + N` for ellipsoidal, orthometric, and geoid heights.
- UTM zone = `floor((longitude + 180)/6) + 1` for ordinary longitudes.

## Diagrams to reproduce

1. Five GIS components around a spatial database.
2. Geoid, ellipsoid, and terrain.
3. Globe to cylinder/cone/plane; UTM strips.
4. Vector versus raster representation.
5. Spaghetti duplicate boundary versus shared topological arc.
6. Four GPS satellites and receiver.
7. Remote sensing energy path and spectrum.
8. Client -> GIS server -> spatial database.
9. Two overlay polygons and their intersection.
10. 3×3 focal neighborhood.

## Common mark-losing errors

- No labels on a diagram.
- A comparison written as two unrelated paragraphs instead of dimensions.
- Area/distance calculated in angular degrees.
- “Three satellites are enough” without receiver-clock qualification.
- “Passive sensor uses no energy.”
- “High resolution means high accuracy.”
- Clip and intersect described as identical.
- NoData treated as zero.
- UTM described as one worldwide flat coordinate grid.
- A smooth interpolation map accepted without validation.

## Answer length guide

- 2.5 marks: definition + 3 precise points or a compact labeled diagram.
- 5 marks: definition + 4-6 developed points + example/diagram.
- 10 marks: structured sections + comparison/process + diagram + examples + limitation/quality note.
