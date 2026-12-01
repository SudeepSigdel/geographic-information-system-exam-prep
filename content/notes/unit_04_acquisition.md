# Unit 4: Data Acquisition, Data Quality and Management

**Syllabus:** U04 | **Teaching time:** 9 hours | **High-yield focus:** GPS/GNSS, remote sensing, data capture, accuracy and precision

## U04-T01 Spatial data capture methods

**Priority:** P2 | **Study time:** 35 minutes | **PYQs:** 2079 Q10, 2080 Q5

Data enters GIS through three broad routes:

1. **Primary capture:** direct field observation using GNSS, total station, mobile forms, ground survey, or sensors.
2. **Remote and image-based capture:** satellite/aerial imagery, photogrammetry, LiDAR, and image classification.
3. **Secondary capture:** digitizing or scanning maps, importing existing databases, geocoding addresses, crowdsourcing, and converting formats.

Choose a method using required accuracy, scale/resolution, feature type, area, time, cost, recency, access, and legal constraints. Record lineage and quality as metadata.

**Example:** A road inventory may combine GNSS centerlines (primary), satellite imagery (remote), and municipal road-class records (secondary). Field checks resolve conflicts.

**Common mistakes:** Calling digitizing primary capture; ignoring source date and license; collecting more precision than the project can use.

**Quick recall:** Name three acquisition routes. When is ground survey preferable to imagery? Why record lineage? What factors control selection?

## U04-T02 Georeferencing and digitization

**Priority:** P3 | **Study time:** 35 minutes

**Georeferencing** relates an image or map to real-world coordinates using control points with known source and target positions. A transformation such as affine, polynomial, or projective is fitted, then pixels are resampled.

Workflow: choose target CRS -> identify well-distributed control points -> enter coordinates -> select transformation -> inspect residuals and RMSE -> rectify/resample -> verify against independent points.

For residuals \(e_i\), a common summary is:

`RMSE = sqrt(sum(e_i^2) / n)`

A low RMSE alone is not proof of correctness. Control points can be clustered, wrong, or evaluated with the same points used for fitting.

**Digitization** converts visible features to vector geometry. Set snapping and topology rules, digitize at a consistent scale, enter attributes, and validate gaps, overlaps, dangles, and self-intersections.

**Common mistakes:** Placing control points in one corner; using moving features; reporting RMSE without map units; tracing before defining CRS; oversampling a low-quality source.

**Quick recall:** What makes a good control point? Residual versus RMSE? Why use independent check points? List four digitizing quality controls.

## U04-T03 Data preparation, conversion and integration

**Priority:** P3 | **Study time:** 25 minutes

Preparation includes cleaning geometry, standardizing field names and codes, resolving nulls and duplicates, normalizing units, defining CRS, and checking temporal reference. Integration brings datasets into a compatible schema and spatial/temporal frame.

Use an **extract-transform-load (ETL)** sequence: inspect and extract -> transform schema, units, CRS, and geometry -> validate -> load -> document. Semantic compatibility matters: two fields named `area` may represent surveyed area and computed planar area.

**Quick recall:** What must match before overlay? Syntactic versus semantic compatibility? Why retain original identifiers? What should a validation report include?

## U04-T04 Spatial data quality, accuracy and precision

**Priority:** P2 | **Study time:** 35 minutes | **PYQ:** 2081 Q5

**Accuracy** is closeness to the true or accepted value. **Precision** is repeatability or closeness among repeated measurements. Measurements can be precise but biased and therefore inaccurate.

```text
Accurate + precise:   xxx near target center
Precise, inaccurate: xxx tightly grouped away
Accurate, imprecise: x x x spread around center
Neither:             scattered away from center
```

Quality dimensions include positional accuracy, attribute accuracy, logical consistency, completeness, temporal quality, resolution, lineage, and fitness for use.

Error sources include instrument and sensor limitations, atmosphere, sampling, classification, digitizing, projection, scale, outdated data, processing, and human error. Quality control prevents or detects error; quality assurance defines the system of procedures and responsibilities.

**Common mistakes:** Using accuracy and precision as synonyms; claiming more significant digits than source accuracy; assuming high resolution means high accuracy; evaluating data without the intended use.

**Quick recall:** Define accuracy and precision. List five quality dimensions. Resolution versus accuracy? QA versus QC? Give one systematic and one random error.

## U04-T05 GNSS and GPS principles

**Priority:** P0 | **Study time:** 70 minutes | **PYQs:** 2079 Q4, Q7; 2080 Q7; 2081 Q3

**GNSS** is the general term for satellite navigation constellations. **GPS** is the United States system within GNSS. Other constellations include Galileo, GLONASS, and BeiDou.

### Segments and working

- **Space segment:** satellites broadcast time and orbit information.
- **Control segment:** monitoring stations estimate orbits and clock corrections and upload navigation data.
- **User segment:** receivers measure signal travel time and compute position.

A receiver estimates pseudorange: `rho = c × (t_receive - t_transmit)`, where `c` is the speed of light. Each range defines a sphere around a satellite. At least four satellites are normally needed to solve three position coordinates plus receiver clock bias. This is **trilateration**, not triangulation.

```text
Satellite 1 \      / Satellite 2
             \    /
              Receiver <- intersection of ranges
             /    \
Satellite 3 /      \ Satellite 4 fixes clock bias
```

Draw four satellites, signal paths, receiver, and ground. Label space, control, and user segments in a second small diagram if time allows.

### Error sources

Satellite clock and ephemeris errors, ionospheric and tropospheric delay, multipath, receiver noise, poor satellite geometry (high DOP), obstruction, interference, and datum/processing mistakes affect position.

### Differential GPS

A reference receiver at a known coordinate estimates common errors and sends corrections to a rover. Because nearby receivers experience similar satellite and atmospheric errors, DGPS improves accuracy. Real-time kinematic methods additionally use carrier phase and can achieve centimetre-level results under suitable conditions.

| GPS/GNSS positioning | Remote sensing |
|---|---|
| Determines receiver position/time | Measures reflected/emitted energy from targets |
| Point or track observations | Image or swath observations |
| Needs visible satellite signals | Uses a sensor on a platform |
| Used for control and navigation | Used for wide-area thematic information |

**Common mistakes:** Saying three satellites always suffice; calling the method triangulation; omitting receiver clock bias; claiming DGPS removes every error; confusing constellation with sensor imagery.

**Quick recall:** GPS versus GNSS? Name three segments. Why four satellites? List six errors. Explain DGPS. How does satellite geometry affect accuracy?

## U04-T06 Remote sensing principles and electromagnetic spectrum

**Priority:** P0 | **Study time:** 75 minutes | **PYQs:** 2079 Q11; 2080 Q10, Q12a; 2081 Q3, Q10

**Remote sensing** obtains information about an object or area without direct physical contact by measuring reflected or emitted electromagnetic energy.

### Process

Energy source -> atmospheric interaction -> target interaction -> sensor recording -> transmission and preprocessing -> interpretation/classification -> ground verification and application.

The electromagnetic spectrum relevant to Earth observation includes visible, infrared, thermal infrared, and microwave regions. Objects have characteristic **spectral signatures** because they reflect, absorb, and emit energy differently by wavelength.

```text
Short wavelength                                      Long
UV | Visible | Near/SW infrared | Thermal infrared | Microwave
        Sun -> atmosphere -> target -> sensor
```

### Active and passive sensors

| Passive | Active |
|---|---|
| Detects naturally reflected or emitted energy | Emits its own energy and measures return |
| Optical cameras, multispectral sensors, thermal radiometers | Radar and LiDAR |
| Reflected solar bands depend on illumination | Can operate independent of sunlight |
| Optical sensing is affected by cloud and shadow | Microwave radar can often penetrate cloud |
| Usually simpler energy geometry | Return depends on pulse, geometry, roughness, moisture |

Passive does not mean “no energy”; it means the sensor does not provide the illuminating energy. Active does not guarantee all-weather operation: LiDAR is active but cloud can block it.

### Resolutions

- Spatial: ground size represented by a pixel.
- Spectral: number and width of wavelength bands.
- Radiometric: ability to distinguish energy levels, often expressed in bits.
- Temporal: revisit frequency.

**Example:** Healthy vegetation absorbs red light and strongly reflects near-infrared. NDVI uses `(NIR - Red)/(NIR + Red)`, ranging theoretically from -1 to +1. If NIR = 0.62 and Red = 0.18, NDVI = 0.44/0.80 = 0.55, suggesting substantial green vegetation.

**Common mistakes:** Mixing spectral and radiometric resolution; claiming radar directly photographs objects like a camera; drawing spectrum order incorrectly; saying passive sensors cannot work at night even though thermal emission can be measured.

**Quick recall:** Define remote sensing. List the process stages. Active versus passive? Four resolutions? Why can vegetation be distinguished spectrally? Compute NDVI for NIR 0.5 and Red 0.2.

## U04-T07 Integration of remote sensing and GNSS with GIS

**Priority:** P2 | **Study time:** 25 minutes | **PYQ connection:** 2079 Q4

Remote sensing supplies repeated raster observations; GNSS supplies coordinates, tracks, and ground-control/training/validation samples; GIS supplies storage, integration, analysis, and communication.

Example workflow for flood mapping: GNSS survey of gauges and high-water marks -> preprocess satellite image -> classify water -> georeference and validate with field points -> overlay settlements and roads -> calculate affected population and routes -> publish map with uncertainty.

**Common mistakes:** Using field samples for both training and unbiased accuracy assessment; mixing datums; ignoring acquisition dates; treating imagery classification as ground truth.

**Quick recall:** State one role of each technology. Why are independent validation samples important? What temporal mismatch could invalidate an overlay?

## Unit 4 rapid revision

- Choose capture methods based on purpose, accuracy, scale, time, cost, and access.
- Georeferencing needs well-distributed control and independent verification.
- Precision is repeatability; accuracy is closeness to truth.
- GPS uses ranges and normally four satellites to solve position plus clock bias.
- Remote sensing measures electromagnetic energy; active sensors provide illumination, passive sensors do not.

**Linked resources:** Families `F-DATA-CAPTURE`, `F-QUALITY`, `F-GPS`, and `F-REMOTE-SENSING`.
