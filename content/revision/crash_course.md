# High-Yield Crash Course

Use this sequence if the examination is tomorrow. Read one topic, close the page, reproduce its diagram or table, then answer one linked PYQ without looking.

## 1. Remote sensing

Remote sensing measures reflected/emitted electromagnetic energy without contact. Memorize the process: source -> atmosphere -> target -> sensor -> transmission/preprocessing -> interpretation -> validation/application. Passive sensors use natural energy; active sensors emit a pulse. Draw the spectrum and the source-target-sensor path. Do not say active always means cloud penetration.

## 2. Coordinate systems and projections

Geoid is the irregular gravity surface; ellipsoid is the smooth mathematical surface; datum anchors an ellipsoid to Earth. Geographic coordinates are angular; projected coordinates are planar and usually metric. Every projection distorts. Prepare conformal, equal-area, equidistant, and azimuthal properties plus cylindrical, conic, and planar surfaces. UTM uses 60 zones of 6° and Transverse Mercator.

## 3. Vector overlay

Clip keeps input inside a boundary. Intersect keeps common geometry and combines attributes. Union keeps all polygon areas. Dissolve merges on an attribute. Prepare point-in-polygon, line-in-polygon, and polygon-in-polygon examples. Mention matching CRS, geometry repair, and sliver checks.

## 4. Raster operations

Local uses corresponding cells. Focal uses a moving neighborhood. Zonal summarizes by regions. Global depends on the full raster/path. Prepare square, circular, annular, wedge, rook, and queen neighborhoods. Weighted overlay requires standardized criteria and justified weights.

## 5. GPS/GNSS

Space, control, and user segments. Pseudorange equals signal travel time times speed of light. Four satellites normally solve 3D position plus receiver clock bias. Errors: clock/orbit, ionosphere, troposphere, multipath, receiver noise, geometry, obstruction, datum. DGPS uses a known reference receiver for corrections.

## 6. Raster versus vector

Vector: point/line/polygon, discrete features, precise boundaries, topology. Raster: cells, continuous fields/imagery, easy map algebra, resolution controlled by cell size. Prepare a six-dimension comparison and small diagram.

## 7. Web GIS and Open GIS

Client -> web/GIS server -> spatial database. Benefits: access, centralized update, sharing, integration. Limits: network, latency, security, load, offline use. Open source, open data, and open standards are different concepts. Name tools with roles.

## 8. Topology

Connectivity: arcs meet at nodes. Adjacency: polygons share an edge. Containment: a feature lies inside another. A topological model shares boundaries and supports rules; spaghetti stores features independently.

## 9. Interpolation

Nearest/Thiessen creates abrupt zones. IDW uses distance weights. Spline creates a smooth surface and can overshoot. Trend represents broad variation. Kriging uses a variogram and can estimate uncertainty. Always mention cross-validation.

## 10. Data quality and capture

Accuracy is closeness to truth; precision is repeatability. Draw four targets. Capture routes: direct field, remote/image, and secondary conversion. Select by accuracy, scale, time, cost, recency, access, and license.

## 11. SDI and metadata

SDI = data + metadata + standards + services + policy + institutions + people/capacity. Metadata enables discovery, evaluation, access, and correct use. A clearinghouse indexes distributed resources.

## 12. Map design

Map body, title, legend, scale, source, date/author, CRS, and north indication where useful. Large scale shows a smaller area in greater detail. Fine resolution is not guaranteed accuracy.

## 60-minute active pass

- 15 min: GPS and remote sensing diagrams from memory.
- 15 min: vector overlay and raster operations tables.
- 10 min: projection/geoid/datum/UTM.
- 10 min: raster-vector and topology comparisons.
- 10 min: Web GIS, SDI, map elements, and quality definitions.
