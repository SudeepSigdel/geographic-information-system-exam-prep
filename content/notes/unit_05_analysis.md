# Unit 5: Spatial Analysis

**Syllabus:** U05 | **Teaching time:** 10 hours | **High-yield focus:** vector overlay, raster operations, interpolation

## U05-T01 Vector geoprocessing and overlay analysis

**Priority:** P0 | **Study time:** 80 minutes | **PYQs:** 2079 Q8; 2080 Q2, Q6; 2081 Q2

**Geoprocessing** transforms or combines spatial data to produce new data. **Overlay** superimposes layers in a common CRS and transfers geometry and attributes according to spatial relationships.

| Operation | Output | Exam example |
|---|---|---|
| Clip | Input features inside a clip boundary | Roads inside a municipality |
| Intersect | Common parts of all inputs with attributes from all | Soil types inside flood zones |
| Union | All areas from polygon inputs, split at every boundary | Complete land-use and soil combination |
| Identity | Input plus attributes where identity overlaps | Parcels annotated by zoning |
| Erase | Input outside erase geometry | Buildable land excluding buffers |
| Dissolve | Merges features sharing an attribute | Districts into provinces |
| Spatial join | Transfers/summarizes attributes by relation | Count schools per ward |

**Clip versus intersect:** Clip uses a boundary like a cookie cutter and normally retains only input attributes. Intersect treats every input as analytical and retains combined attributes for their common geometry. With two polygon layers, results may look similar geometrically but attribute behavior differs.

### Dimension combinations

- Point-in-polygon: assign containing polygon attributes to points, such as wells by district.
- Line-in-polygon: split lines at polygon boundaries and attach polygon class, such as road length by land-use zone.
- Polygon-in-polygon: create intersection polygons and combine attributes, such as soil within administrative areas.

```text
Layer A: [ flood zone ]
Layer B:    [ ward ]
Intersect:  [ shared area ] with A + B attributes
```

Overlay workflow: clarify question -> clean geometry/topology -> choose suitable projected CRS -> select operation -> run -> calculate measures -> validate slivers, nulls, and totals -> document.

**Sliver polygons** are tiny unintended polygons created by mismatched boundaries. Use snapping/tolerance cautiously and validate rather than deleting all small polygons.

**Common mistakes:** Confusing clip and intersect; overlaying layers with mismatched CRS; calculating area in degrees; failing to explain output attributes; treating dissolve as overlay.

**Quick recall:** Define overlay. Clip versus intersect? Union versus dissolve? Explain three dimension combinations. What causes slivers? Why choose a projected CRS?

## U05-T02 Buffering and network analysis

**Priority:** P2 | **Study time:** 35 minutes

A **buffer** creates a zone within a specified distance of a point, line, or polygon. Buffers may be fixed or attribute-driven, single- or multi-ring, one- or two-sided, and dissolved or kept per feature. Distances must use an appropriate CRS or geodesic method.

**Network analysis** operates on connected edges and junctions with impedance such as time, distance, or cost. Tasks include shortest path, service area, closest facility, location-allocation, and vehicle routing. Restrictions, turn costs, one-way rules, and barriers make a network realistic.

**Worked example:** Two alternative routes have edge travel times A = 4+8+3 = 15 min and B = 5+4+7 = 16 min. The shortest-time route is A even if its physical distance is longer.

**Common mistakes:** Buffering geographic degrees as metres; assuming straight-line distance is a road route; using a visually connected but topologically disconnected network.

**Quick recall:** Fixed versus variable buffer? Dissolved versus non-dissolved? What is impedance? Name four network analyses.

## U05-T03 Raster local, focal and zonal operations

**Priority:** P0 | **Study time:** 75 minutes | **PYQs:** 2079 Q2, Q9; 2080 Q8; 2081 Q6

**Map algebra** treats raster layers as variables in expressions. Inputs should have compatible CRS, cell size, extent, and alignment.

- **Local operation:** each output cell depends on corresponding input cell(s), for example `suitability = slope_score + landuse_score`.
- **Focal operation:** output depends on a moving neighborhood around each cell, for example 3×3 mean smoothing or edge detection.
- **Zonal operation:** summarizes cells grouped by zones, for example mean elevation per watershed.
- **Global operation:** output may depend on all cells or paths across the raster, for example cost distance.

### Common neighborhoods

Rectangular/square, circular, annular (ring), wedge, and irregular/kernel-defined neighborhoods. A 3×3 queen neighborhood uses all eight surrounding cells; rook connectivity uses four orthogonal neighbors.

**Worked focal mean:** For values `1,2,3 / 2,4,6 / 3,6,9`, sum = 36; mean = 36/9 = 4. The center output becomes 4 if all cells are valid and equally weighted.

### Raster overlay

Arithmetic operations combine measurements; Boolean operations implement AND/OR/NOT; relational operations compare values; weighted overlay reclassifies criteria to common scores, assigns weights, and sums them. Weights should be justified and sensitivity tested.

**NoData** is not zero. Propagation rules must be stated. Cell alignment errors can shift results even when cell sizes match.

**Common mistakes:** Calling every overlay weighted overlay; confusing focal and zonal; averaging class codes; ignoring NoData; combining degrees, metres, and categories without transformation.

**Quick recall:** Define map algebra. Local versus focal versus zonal? Name five neighborhood shapes. Why reclassify before weighted overlay? What is the difference between NoData and zero?

## U05-T04 Raster resampling, mosaic, clip and distance

**Priority:** P3 | **Study time:** 35 minutes

**Resampling** estimates output cell values when a raster grid changes. Nearest neighbor preserves original categories and is suitable for nominal data. Bilinear interpolation uses four cells and smooths continuous data. Cubic convolution uses a larger neighborhood for smoother imagery but may create values outside the original range.

**Mosaic** combines adjacent rasters and must resolve overlaps, seams, color differences, and NoData. **Clip** subsets by extent or mask. Distance analysis may compute Euclidean distance, geodesic distance, or cost distance over a friction surface.

**Common mistakes:** Using bilinear for land-cover classes; assuming resampling adds real detail; mosaicking different dates without documenting temporal inconsistency.

**Quick recall:** Match three resampling methods to data types. Euclidean versus cost distance? What creates mosaic seams?

## U05-T05 Spatial interpolation and geostatistics

**Priority:** P1 | **Study time:** 60 minutes | **PYQ:** 2081 Q9

**Interpolation** estimates values at unsampled locations from measured samples. It assumes spatial structure and must not be used blindly across barriers or outside a meaningful study domain.

| Method | Principle | Key behavior |
|---|---|---|
| Nearest neighbor/Thiessen | Value of nearest sample | Abrupt boundaries, exact at samples |
| IDW | Weighted average, weight decreases with distance | Local, deterministic, sensitive to power and clustering |
| Spline | Smooth surface through/near points | Good for smooth phenomena, can overshoot |
| Trend surface | Polynomial regional trend | Smooths local variation |
| Kriging | Variogram-based spatial autocorrelation | Estimates surface and uncertainty under model assumptions |

IDW estimate: `z(x0) = sum(wi*zi)/sum(wi)`, with `wi = 1/di^p`. For two samples 10 and 20 at distances 1 and 2, with p=2: weights 1 and 0.25; estimate = (10 + 5)/1.25 = 12.

A **variogram** describes how dissimilarity changes with separation distance. Important terms are nugget, sill, and range. Kriging requires a fitted model and assumption checks; it is not automatically superior.

Validation uses withheld points or cross-validation. Report MAE/RMSE and inspect spatial bias, not just one statistic.

**Common mistakes:** Interpolating categorical variables with IDW; ignoring sample clustering; extrapolating far beyond samples; selecting a method only because it makes a smooth map.

**Quick recall:** Define interpolation. Compare IDW and kriging. What are nugget, sill, and range? Why cross-validate? Calculate the two-point IDW example.

## U05-T06 GIS modeling and ModelBuilder

**Priority:** P3 | **Study time:** 25 minutes

A GIS model is an explicit sequence linking inputs, tools, parameters, and outputs to answer a spatial question. A model improves repeatability, documents logic, supports scenario testing, and can be automated.

In ModelBuilder-style environments: add input variables -> connect tools -> expose parameters -> set preconditions -> manage intermediate outputs -> validate -> run -> inspect messages and outputs -> export/document. A visually successful model can still be conceptually wrong, so validation against known cases is essential.

**Quick recall:** Why model a workflow? Variable, parameter, process, and output? What should be validated after execution?

## U05-T07 GIS programming, Python script tools and QGIS customization

**Priority:** P3 | **Study time:** 30 minutes

Programming automates repeated GIS tasks, enforces consistent parameters, handles batches, connects services, and implements custom analysis. A script tool defines inputs, validates types/CRS, executes processing, reports progress/errors, writes outputs, and records provenance.

Pseudocode:

```text
read input layer and distance
validate projected CRS and positive distance
buffer features
dissolve if requested
save output and metadata
report feature count and warnings
```

QGIS can be customized with processing scripts, expressions, actions, forms, models, and Python plugins. Robust code avoids hard-coded paths, checks empty inputs, uses clear exceptions, and preserves CRS and fields.

**Quick recall:** Why automate? What validations belong in a buffer tool? Script tool versus plugin? Why log parameters and versions?

## Unit 5 rapid revision

- Overlay combines geometry and attributes; clip and intersect answer different questions.
- Local uses corresponding cells, focal uses a neighborhood, zonal uses region membership.
- Use nearest neighbor for categories and bilinear/cubic for continuous surfaces.
- Interpolation needs assumptions, parameters, and independent validation.
- Models and scripts make analysis repeatable, not automatically correct.

**Linked resources:** Families `F-VECTOR-OVERLAY`, `F-RASTER-OVERLAY`, `F-RASTER-OPERATIONS`, and `F-INTERPOLATION`.
