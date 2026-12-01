# Model Answers for Supplied Previous-Year Questions

These answers cover every extracted question through 19 canonical families. Original variants remain separately traceable in `data/questions.json`. Suggested mark distributions are illustrative study aids, not official TU marking schemes.

## F-TOPOLOGY: Spaghetti and topological vector models

**Covers:** 2079 Q1 (10), 2081 Q8 (5)

**What is asked:** Compare storage structures and explain topology relationships with examples.

**Examination-ready answer:** A spaghetti vector model stores every point, line, and polygon independently as coordinate strings. If two polygons share a boundary, that boundary is commonly stored twice. It is easy to create and display, but duplicate boundaries can disagree and spatial relationships must be computed when needed.

A topological vector model represents features using nodes, arcs/edges, and faces and maintains their relationships. A shared polygon boundary is one arc referenced by both faces. **Connectivity** states which arcs meet at a node, such as connected road segments. **Adjacency** states which polygons share an edge, such as neighboring wards. **Containment** states that one feature lies within another, such as a school point in a municipality.

| Basis | Spaghetti | Topological |
|---|---|---|
| Shared boundary | Duplicated | Shared arc |
| Relationships | Derived when queried | Stored or enforced |
| Integrity | Gaps/overlaps easy | Rules detect gaps, overlaps, dangles |
| Network tracing | Weak without preprocessing | Connectivity supports tracing |
| Editing | Simple but inconsistent | Structured but more complex |

Draw two adjacent polygons. In the spaghetti diagram draw two nearly coincident middle lines. In the topology diagram draw one middle arc and label its left and right faces. Add two road arcs meeting at a labeled node.

**Keywords:** node, arc, face, connectivity, adjacency, containment, shared boundary, integrity.

**Illustrative breakdown:** definition 2; comparison 3; three relations with examples 3; diagram 2. For 5 marks, use the definition, four-row table, and one labeled diagram.

**Mistakes:** Saying topology means only “connection”; claiming topological data is necessarily positionally accurate.

**Rapid outline:** independent coordinates and duplication -> nodes/arcs/faces -> connectivity, adjacency, containment -> integrity advantage.

## F-RASTER-OVERLAY: Raster overlay operations

**Covers:** 2079 Q2 (10)

**What is asked:** Classify cell-by-cell overlay operations and demonstrate suitable uses.

**Examination-ready answer:** Raster overlay combines aligned raster layers so each output cell is calculated from input cells at the same location. Inputs should have compatible CRS, extent, cell size, origin, and NoData rules.

- Arithmetic: add, subtract, multiply, divide. Example: change = current elevation surface minus earlier surface.
- Relational: greater than, equal to, less than. Example: `slope > 30` produces a Boolean steep-slope mask.
- Boolean: AND, OR, NOT. Example: suitable land = gentle slope AND outside flood zone.
- Reclassification: replace original values with common suitability scores.
- Weighted overlay: `S = sum(wi*xi)` after standardization. Example: site suitability from slope 0.4, road access 0.35, land use 0.25.
- Conditional: select one result when a condition is true and another when false.

Local overlay is cell-by-cell. Focal overlay also considers neighborhoods, zonal analysis summarizes by zones, and global analysis can depend on paths across the raster.

Draw two 2×2 input grids and an output grid. For Boolean AND use `A=[1,0;1,1]`, `B=[1,1;0,1]`, output `[1,0;0,1]`.

**Keywords:** alignment, map algebra, arithmetic, Boolean, relational, reclassification, weighted overlay, NoData.

**Illustrative breakdown:** definition/conditions 2; types 5; worked grid 2; limitation 1.

**Mistakes:** Adding unstandardized criteria with incompatible units; interpreting NoData as zero; using different grid origins.

**Rapid outline:** align inputs -> arithmetic/relational/Boolean -> reclassify -> weighted sum -> validate sensitivity.

## F-OPEN-WEB-GIS: Open GIS and Web GIS

**Covers:** 2079 Q3 (10), 2080 Q12b (2.5), 2081 Q11 (5)

**Examination-ready answer:** Open GIS uses open-source software, open standards, open data, and interoperable services to reduce barriers to geospatial use. Examples include QGIS, GRASS GIS, GDAL, PostGIS, GeoServer, OpenLayers, and Leaflet. Open source refers to software rights; open data refers to data reuse rights; open standards refer to implementable interfaces and formats.

A Web GIS provides maps, spatial data, queries, or analysis through web technologies. A three-tier architecture contains: (1) browser/mobile client for interaction and display, (2) web/GIS server for authentication, map rendering, feature and processing services, and (3) spatial database/files for persistent geometry and attributes.

```text
Client browser -> web/GIS services -> spatial database
```

Benefits are broad access, centralized updates, platform independence, collaboration, integration, and rapid publication. Limitations are network dependence, latency, security/privacy risks, server load, offline restrictions, and the need for scale-dependent generalization.

For a 2.5-mark note: definition, three-tier diagram, two benefits. For 5 marks: add limitations. For 10 marks: distinguish the open concepts, name tools with roles, and explain architecture.

**Keywords:** open source, open standards, interoperability, client, service, database, tiles, features.

**Illustrative breakdown:** Open GIS 2; examples/roles 2; Web GIS architecture 3; benefits/limitations 2; diagram 1.

**Mistakes:** Equating “free of cost” with open; defining Web GIS as a static image; omitting licensing and security.

**Rapid outline:** open concepts -> tool examples -> client/server/data tiers -> benefits -> limitations.

## F-GIS-FUNCTIONS: GIS functions and relation to GPS/remote sensing

**Covers:** 2079 Q4 (5), 2081 Q1 (function part)

**Examination-ready answer:** GIS performs data capture, storage and management, editing/transformation, attribute and spatial query, spatial analysis, and visualization/output. GPS/GNSS contributes positions, tracks, ground control, and field observations. Remote sensing contributes repeated wide-area raster observations. GIS integrates both with administrative, environmental, and infrastructure layers, analyzes relationships, and produces maps or decisions.

Example: satellite imagery maps flood water, GNSS records high-water marks, and GIS overlays population and roads to estimate exposure and evacuation access.

**Keywords:** capture, manage, query, analysis, visualization, integration.

**Illustrative breakdown:** definition 0.5; five functions 2.5; GPS/RS roles 1.5; example 0.5.

**Mistakes:** Listing only applications; describing GPS as GIS; claiming remote sensing alone performs the final decision analysis.

**Rapid outline:** capture -> manage -> transform -> query/analyze -> display; GPS positions, RS imagery, GIS integrates.

## F-PROJECTIONS: Projection systems, parameters, and UTM

**Covers:** 2079 Q5 (5), 2079 Q12a (2.5), 2080 Q3 (projection part), 2081 Q7 (5)

**Examination-ready answer:** A map projection is a mathematical transformation from the curved Earth to a plane. Every projection introduces distortion. By preserved property, projections may be conformal (local angles/shapes), equal-area, equidistant along selected lines/points, or azimuthal for selected directions. By developable surface they are cylindrical, conic, or planar/azimuthal; each may be tangent or secant and normally, transversely, or obliquely oriented.

Important parameters are central meridian, latitude of origin, standard parallel(s), scale factor, false easting, false northing, ellipsoid, datum, and units.

UTM divides the Earth from 80°S to 84°N into 60 zones, each 6° wide. Each zone uses a secant Transverse Mercator projection and its own central meridian. False easting is 500,000 m; the southern hemisphere uses 10,000,000 m false northing. UTM is conformal and suitable for regional mapping within a zone, but not for one seamless analysis across many zones.

Draw globe -> cylinder/cone/plane -> flat map, then sketch 6° UTM strips and label a central meridian.

**Keywords:** transformation, distortion, conformal, equal-area, central meridian, standard parallel, UTM zone.

**Illustrative breakdown:** definition/distortion 1; classification 2; UTM facts 1.5; diagram 0.5.

**Mistakes:** Saying Mercator preserves area; using degrees as metres; confusing assigning a CRS with transforming coordinates.

**Rapid outline:** curved to plane -> property and surface classes -> parameters -> UTM 60 × 6°, transverse, conformal, false coordinates.

## F-GEOID-DATUM: Geoid, ellipsoid, and datum

**Covers:** 2079 Q6 (5), 2080 Q3 (5)

**Examination-ready answer:** The geoid is an irregular equipotential gravity surface that approximates mean sea level and continues beneath continents. An ellipsoid is a smooth mathematical surface created by rotating an ellipse and is used for geodetic calculations. A geodetic datum selects an ellipsoid and defines how it is positioned, oriented, and scaled relative to the Earth, together with its reference frame.

Ellipsoidal height `h`, orthometric height `H`, and geoid undulation `N` are related approximately by `h = H + N`. GNSS commonly provides ellipsoidal height; practical elevation normally refers to the geoid through orthometric height.

Draw irregular terrain, a wavy geoid, and a smooth ellipsoid. Label all three and show `h`, `H`, and `N` if space allows.

**Keywords:** gravity, mean sea level, mathematical surface, reference frame, ellipsoidal height, orthometric height.

**Illustrative breakdown:** three definitions 3; relationship 1; diagram 1.

**Mistakes:** Calling the geoid a perfect sphere; treating datum and projection as synonyms; mixing vertical and horizontal references.

**Rapid outline:** geoid physical gravity surface; ellipsoid mathematical approximation; datum anchors ellipsoid; coordinates require datum.

## F-GPS: GPS components, working, errors, and DGPS

**Covers:** 2079 Q7 (5), 2080 Q7 (5), 2081 Q3 (10)

**Examination-ready answer:** GPS is a satellite-based positioning, navigation, and timing system within GNSS. Its space segment broadcasts time/orbit data, the control segment monitors and updates satellites, and the user segment receives signals.

The receiver measures pseudoranges from signal travel time. Each range defines a sphere. Four or more satellites normally allow solution of latitude/longitude or X/Y/Z plus receiver clock bias. The method is trilateration. Errors include satellite clock and orbit, ionosphere, troposphere, multipath, receiver noise, poor geometry/DOP, obstruction, interference, and datum mistakes.

DGPS uses a receiver at a known position to estimate common errors and transmit corrections to nearby rovers. It improves accuracy but does not remove local multipath or every atmospheric difference.

GPS determines receiver coordinates and tracks. Remote sensing measures reflected or emitted electromagnetic energy to obtain wide-area information. Draw four satellites with range lines intersecting at a receiver; label clock bias.

**Keywords:** pseudorange, trilateration, four satellites, clock bias, DOP, differential correction.

**Illustrative breakdown for 10:** GPS vs RS 2; operation 4; diagram 1; errors 2; DGPS/components 1. For 5 marks, focus on the requested components or operation.

**Mistakes:** Writing triangulation; claiming exactly three satellites are sufficient in ordinary operation; saying DGPS corrects multipath at the rover.

**Rapid outline:** three segments -> signal time/pseudorange -> four-sphere solution -> error list -> reference correction.

## F-VECTOR-OVERLAY: Vector geoprocessing and overlay

**Covers:** 2079 Q8 (5), 2080 Q2 (10), 2080 Q6 (5), 2081 Q2 (10)

**Examination-ready answer:** Vector overlay combines geometry and attributes according to spatial intersection. Clip keeps input geometry inside a boundary and usually retains input attributes. Intersect keeps only common geometry and combines attributes from all inputs. Union preserves all polygon areas and splits them at every boundary. Identity preserves all input features and adds identity attributes where overlap occurs. Erase keeps input outside a mask; dissolve merges features by a shared value.

Point-in-polygon assigns polygon attributes to points, such as schools by ward. Line-in-polygon splits lines and assigns polygon attributes, such as road length by geology. Polygon-in-polygon creates combined areas, such as crop classes by municipality.

Workflow: repair geometry/topology -> match CRS -> run operation -> calculate measures in suitable units -> check slivers, nulls, counts, and totals.

Draw two overlapping polygons A and B, shade `A ∩ B` for intersect, then show A cut by B for clip.

**Keywords:** geometry, attributes, clip, intersect, union, identity, sliver.

**Illustrative breakdown for 10:** definition/applications 2; operations 4; dimensional cases 3; diagram/quality 1.

**Mistakes:** Treating clip and intersect as identical; calculating area in geographic degrees; ignoring invalid geometry.

**Rapid outline:** common CRS -> overlay operation -> geometry plus attributes -> dimension cases -> validate slivers.

## F-RASTER-OPERATIONS: Map algebra and neighborhood operations

**Covers:** 2079 Q9 (5), 2080 Q8 (5), 2081 Q6 (5)

**Examination-ready answer:** Map algebra expresses raster analysis as operations on raster variables. A local operation uses corresponding input cells only. A focal operation uses a moving neighborhood around each cell. A zonal operation summarizes cells sharing a zone, while a global operation can depend on the full raster or paths.

Common focal neighborhoods are square/rectangular, circular, annular, wedge, and irregular/kernel based. A 3×3 mean filter smooths noise; a maximum filter expands high values; a terrain slope operation uses neighboring elevations. Rook connectivity uses four orthogonal neighbors; queen connectivity uses all eight surrounding neighbors.

Draw a 3×3 grid with the center cell marked and then circle the cells included by a square or circular neighborhood.

**Keywords:** map algebra, local, focal, zonal, neighborhood, kernel, rook, queen.

**Illustrative breakdown:** map algebra 1; local/focal comparison 2; neighborhoods/examples 1.5; diagram 0.5.

**Mistakes:** Confusing zone membership with a moving window; treating NoData as zero; averaging categorical class codes.

**Rapid outline:** local same location; focal nearby cells; zonal grouped region; list neighborhood shapes and examples.

## F-DATA-CAPTURE: Spatial data acquisition

**Covers:** 2079 Q10 (5), 2080 Q5 (5)

**Examination-ready answer:** Three principal routes are direct/primary survey, remote/image capture, and secondary data conversion. Primary methods include GNSS, total station, field forms, and sensors. Remote methods include satellite/aerial images, photogrammetry, radar, and LiDAR. Secondary methods include scanning/digitizing maps, importing existing databases, geocoding, format conversion, and volunteered data.

Select a method according to purpose, feature type, accuracy, scale/resolution, area, recency, cost, time, access, licensing, and update needs. Record source, date, CRS, method, accuracy, and processing as metadata.

**Keywords:** primary, remote, secondary, digitizing, field survey, lineage.

**Illustrative breakdown:** classification 1.5; examples 2; selection/quality 1.5.

**Mistakes:** Calling digitizing a direct field observation; selecting imagery without considering cloud/date; omitting source documentation.

**Rapid outline:** field -> remote -> existing sources; choose by quality, scale, time, cost; document.

## F-REMOTE-SENSING: Remote sensing, spectrum, and sensors

**Covers:** 2079 Q11 (5), 2080 Q10 (5), 2080 Q12a (2.5), 2081 Q10 (5)

**Examination-ready answer:** Remote sensing obtains information without physical contact by measuring reflected or emitted electromagnetic energy. The process is energy source -> atmosphere -> target interaction -> sensor -> transmission/preprocessing -> interpretation -> ground validation/application.

The electromagnetic spectrum used in Earth observation includes visible, infrared, thermal infrared, and microwave regions. A passive sensor detects naturally reflected sunlight or emitted thermal energy; examples are optical multispectral and thermal sensors. An active sensor emits energy and measures the return; examples are radar and LiDAR.

Passive optical sensing depends on illumination and is affected by cloud/shadow. Active radar works day or night and microwave wavelengths often penetrate cloud, while return depends on geometry, roughness, moisture, and wavelength. LiDAR is active but is still obstructed by dense cloud.

Draw the spectrum left to right and a source-target-sensor path. For comparison, use a table with energy source, examples, day/night behavior, and limitations.

**Keywords:** electromagnetic energy, spectral signature, passive, active, radar, LiDAR, atmosphere.

**Illustrative breakdown:** definition/process 1.5; spectrum 1; comparison 2; examples/diagram 0.5.

**Mistakes:** Saying passive means no energy; claiming every active sensor sees through cloud; mixing spatial, spectral, and radiometric resolution.

**Rapid outline:** non-contact EM measurement -> process stages -> passive natural energy vs active emitted pulse -> examples and limitations.

## F-DATA-MODELS: Geographic phenomena and raster-vector comparison

**Covers:** 2080 Q1 (10), 2081 Q1 (7-mark part)

**Examination-ready answer:** A geographic phenomenon is an observable or inferred occurrence in space. Spatial modeling creates a simplified digital representation for a purpose. The object view represents identifiable entities; the field view represents a value at every location.

Vector data uses coordinate-based points, lines, and polygons and is strong for discrete objects, precise boundaries, topology, and cartography. Raster data uses a regular cell grid and is strong for continuous fields, imagery, surface modeling, and simple cell-based overlay. Vector storage is efficient for sparse features but geometric analysis is complex. Raster detail depends on cell size and fine grids require more storage.

Draw vector point/line/polygon beside a small raster grid. Give examples: parcels and roads as vector; elevation and satellite image as raster. State that model selection depends on phenomenon, purpose, scale, and analysis.

**Keywords:** phenomenon, abstraction, object, field, point/line/polygon, cell, resolution.

**Illustrative breakdown:** phenomenon/modeling 3; comparison 5; diagram/examples 2.

**Mistakes:** Claiming raster is always less accurate; ignoring scale; saying a real-world object has only one valid representation.

**Rapid outline:** purpose-driven abstraction -> object/field -> vector discrete -> raster continuous -> compare structure, analysis, storage, resolution.

## F-GIS-BENEFITS-CONVERSION: GIS benefits and raster-to-vector conversion

**Covers:** 2080 Q4 (5)

**Examination-ready answer:** GIS integrates location and descriptive data, improves organization and consistency, reveals spatial patterns, automates repeated analysis, evaluates alternatives, and communicates results through maps. Raster-to-vector conversion, or vectorization, traces cell regions, lines, or boundaries into point/line/polygon geometry. It may be manual, semi-automatic, or classification-based.

Workflow: select/clean raster -> define CRS -> classify or threshold -> trace/vectorize -> simplify cautiously -> repair topology -> attach attributes -> compare with source. Cell size and classification control positional detail, so vectorization does not create accuracy absent from the raster.

**Illustrative breakdown:** benefits 2; conversion process 2; limitation/quality 1.

**Mistakes:** Saying vectorization improves accuracy automatically; omitting topology cleaning; confusing vectorization with rasterization.

**Rapid outline:** GIS benefits -> trace cells to geometry -> clean/attribute/validate -> information loss warning.

## F-SDI: Spatial data infrastructure and metadata

**Covers:** 2079 Q12b (2.5), 2080 Q9 (5)

**Examination-ready answer:** SDI is a coordinated framework of spatial data, metadata, standards, network services, policies, institutions, people, and capacity that enables discovery, access, sharing, and effective use of geospatial information. Metadata describes identity, extent, CRS, dates, lineage, quality, constraints, distribution, and responsible party.

Critical success factors are clear governance and stewardship, sustained resources, standard interfaces and vocabularies, current metadata, reliable services, access/licensing policy, security/privacy, skilled staff, and user-centered design. A catalogue or clearinghouse allows users to search metadata and reach distributed resources.

**Keywords:** framework, metadata, standards, clearinghouse, governance, interoperability.

**Illustrative breakdown:** metadata definition 1; SDI definition/components 2; critical factors 2.

**Mistakes:** Treating SDI as only a portal; omitting institutional and legal components; assuming open access has no conditions.

**Rapid outline:** data + metadata + standards + services + policy + institutions + people; catalogue discovers; governance sustains.

## F-GEODATABASE: Geodatabase design procedure

**Covers:** 2080 Q11 (5)

**Examination-ready answer:** First define users, questions, scale, update frequency, quality, security, and performance requirements. Inventory sources and standards. Create a conceptual entity-relationship model. Convert it to a logical schema of feature classes/tables, keys, geometry types, attributes, domains, subtypes, relationships, and topology rules. Choose CRS and tolerances. Define metadata, editing, versioning, backup, and access. Implement a prototype, load data, build indexes, test common queries, validate integrity and performance, then document and maintain it.

**Keywords:** requirements, conceptual, logical, physical, primary key, domain, topology, metadata, index.

**Illustrative breakdown:** requirements/inventory 1; models/schema 2; integrity/operations 1; test/document 1.

**Mistakes:** Designing tables before requirements; using names as unstable keys; ignoring update ownership and backup.

**Rapid outline:** requirements -> inventory -> conceptual -> logical/schema/CRS -> integrity/workflow -> implement/test/document.

## F-SPATIAL-ATTRIBUTE: Spatial and attribute data and joins

**Covers:** 2081 Q4 (5)

**Examination-ready answer:** Spatial data describes location, shape, and spatial relations through point, line, polygon, or raster geometry. Attribute data describes non-spatial properties such as name, class, population, and date. An attribute join connects a feature table to another table using a common key, for example `ward_id`. Keys should have compatible type, unique values on the target side, and consistent coding.

A spatial join transfers attributes using a spatial relation such as contains, intersects, or nearest. Example: each school point receives the name of the ward polygon containing it. One-to-many cases may require aggregation or a relationship table.

**Illustrative breakdown:** spatial definition/examples 1.5; attribute definition/examples 1.5; join and example 2.

**Mistakes:** Joining by inconsistent names; confusing key join with spatial join; ignoring duplicate keys.

**Rapid outline:** geometry versus description -> common key join -> spatial relationship join -> validate cardinality.

## F-QUALITY: Accuracy and precision

**Covers:** 2081 Q5 (5)

**Examination-ready answer:** Accuracy is closeness of a measurement to the true or accepted reference. Precision is closeness among repeated measurements. A tight cluster away from a target center is precise but inaccurate; a dispersed group centered around the target is accurate on average but imprecise.

Draw four targets: accurate and precise, precise not accurate, accurate not precise, neither. In GIS, quality also includes positional and attribute accuracy, logical consistency, completeness, temporal quality, lineage, and fitness for use. High spatial resolution does not guarantee accuracy.

**Illustrative breakdown:** definitions 2; four-case diagram 2; GIS relevance 1.

**Mistakes:** Using the words interchangeably; equating decimal places or small pixels with truth.

**Rapid outline:** closeness to truth vs repeatability -> four targets -> resolution is different -> fitness for use.

## F-INTERPOLATION: Spatial interpolation techniques

**Covers:** 2081 Q9 (5)

**Examination-ready answer:** Interpolation estimates a continuous surface at unsampled locations from measured samples. Thiessen/nearest neighbor assigns the nearest sample and creates abrupt zones. IDW uses a distance-decaying weighted average and is controlled by power and search neighborhood. Spline fits a smooth surface and may overshoot. Trend surface models broad polynomial variation. Kriging uses a variogram model of spatial autocorrelation and can provide estimation uncertainty.

Select a method according to phenomenon, sampling pattern, barriers, trend, scale, and assumptions. Validate using withheld points or cross-validation and inspect RMSE plus spatial bias. Do not interpolate categorical identifiers or far outside the sampled domain.

**Keywords:** sample, surface, IDW, spline, trend, variogram, kriging, cross-validation.

**Illustrative breakdown:** definition 0.5; four methods 3; selection/validation 1.5.

**Mistakes:** Choosing the smoothest-looking map; assuming kriging is always best; ignoring clustering and barriers.

**Rapid outline:** estimate unsampled values -> deterministic methods -> geostatistical kriging -> assumptions -> cross-validation.

## F-MAP-DESIGN: Map layers, elements, scale, and resolution

**Covers:** 2079 Q12c (2.5), 2080 Q12c (2.5), 2081 Q12a and Q12b (2.5 each)

**Examination-ready answer:** A map layer is a thematic collection of spatial features with a common schema and CRS, such as roads, rivers, or wards. Essential map elements include title, map body, legend, scale, north indication where useful, source, author/date, and coordinate/projection information. A location inset and neatline may be added when needed.

Scale is the ratio of map distance to ground distance. A large-scale map such as 1:5,000 covers a smaller area with more detail than a small-scale map such as 1:1,000,000. Spatial resolution is the smallest distinguishable unit, commonly raster cell size. Fine resolution does not itself guarantee positional accuracy.

For a map-elements note, draw a rectangle with the map body largest and label title, legend, north arrow, scale bar, and source/CRS.

**Keywords:** layer, visual hierarchy, legend, representative fraction, large scale, cell size.

**Mistakes:** Reversing large and small scale; confusing resolution with accuracy; omitting units and source.

**Rapid outline:** layer organization; essential layout items; scale ratio; resolution/detail; accuracy distinction.
