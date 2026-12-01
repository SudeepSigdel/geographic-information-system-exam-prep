import fs from 'node:fs';
import path from 'node:path';

const root=process.cwd();
const syllabus=JSON.parse(fs.readFileSync(path.join(root,'data/syllabus.json'),'utf8'));
const priorities=JSON.parse(fs.readFileSync(path.join(root,'data/priorities.json'),'utf8')).topics;
const priorityByTopic=Object.fromEntries(priorities.map(x=>[x.topicId,x.band]));
const W=(name,value)=>fs.writeFileSync(path.join(root,'data',name),JSON.stringify(value,null,2)+'\n');

// [topicId, question, correct, wrong1, wrong2, wrong3, explanation, difficulty]
const seeds={
U01:[
['U01-T01','Which statement best defines GIS?','An integrated system for managing, analyzing, and displaying geographically referenced data','A device used only to obtain latitude and longitude','A drawing program for making attractive maps','A database that cannot store geometry','GIS links spatial location, attributes, analysis, and visualization.','easy'],
['U01-T01','Which set contains the standard five GIS components?','Hardware, software, data, people, and methods','Maps, compasses, satellites, roads, and printers','Input, output, latitude, longitude, and scale','Raster, vector, topology, GPS, and Internet','The five components describe resources and organizational practice, not only technologies.','easy'],
['U01-T03','Which is a spatial query?','Select schools within 500 m of a highway','Select schools whose name begins with S','Sort schools by enrollment','Count all rows in a table','“Within” uses a spatial relationship and distance.','easy'],
['U01-T03','What is the main role of GIS after remote sensing and GNSS data are collected?','Integrate them with other layers for query, analysis, and communication','Replace every field observation with an automatic result','Transmit satellite navigation signals','Correct all errors regardless of source quality','GIS turns observations into integrated, analyzable information but cannot remove every error.','medium'],
['U01-T05','A ward polygon and census table both contain ward_id. Which operation is most direct?','Attribute join on ward_id','Focal mean','Raster resampling','Geocoding','A common stable key supports an attribute join.','easy'],
['U01-T05','When should a spatial join be used?','When records must be related by contains, intersects, or nearest','When both tables already have the same unique key','When raster cells need smoothing','When a map needs a north arrow','Spatial joins use geometry relationships rather than a pre-existing key.','medium'],
['U01-T05','What is a primary-key property?','It uniquely identifies each row and is not null','It stores every geometry as text','It always contains the feature name','It is duplicated for every related record','A primary key must provide stable row identity.','easy'],
['U01-T04','Which sequence makes a GIS case study analytically complete?','Inputs, analysis, output, decision, and limitation','Software name, screenshot, and conclusion','Map title, color, and decoration','Coordinates, compass, and printer','A useful case links evidence and method to a decision and acknowledges limitations.','medium'],
['U01-T02','Why was database linkage a major GIS advance?','It connected map geometry to searchable and updateable attributes','It eliminated the need for coordinate systems','It made every dataset open source','It guaranteed positional accuracy','Database linkage made maps queryable and maintainable.','medium'],
['U01-T01','Which question is GIS best suited to answer?','Which settlements are both flood-exposed and over 30 minutes from a shelter?','What is the spelling of a district name?','What is the CPU clock speed?','Who typed a document first?','The question combines location, overlay, and network accessibility.','medium'],
['U01-T03','Which is an output or visualization function?','Publishing a thematic web map from analysis results','Measuring a GNSS pseudorange','Defining a database primary key only','Repairing a satellite clock','A web map communicates analyzed geographic information.','easy'],
['U01-T05','A school point receives the ward name of the polygon containing it. This is:','A point-in-polygon spatial join','A one-to-one attribute join on school name','A focal raster operation','A datum transformation','Containment supplies the relationship.','medium'],
['U01-T04','Which is the strongest disaster-risk GIS use?','Overlay hazard, exposure, and access layers to prioritize action','Choose the brightest map colors','Store hazards without dates','Assume every mapped feature is equally accurate','Risk decisions require integrated evidence and documented quality.','medium'],
['U01-T03','Which limitation should accompany a GIS benefit claim?','Results depend on source quality, assumptions, and model design','GIS cannot use attribute data','GIS works only without networks','GIS has no role in visualization','GIS supports decisions, but poor data and assumptions can produce poor results.','easy'],
['U01-T05','Why is joining tables by inconsistent place names risky?','Spelling and naming differences can create missed or incorrect matches','Names are always numeric','Spatial indexes cannot store names','A name automatically changes CRS','Stable identifiers are safer than uncontrolled text names.','medium']],
U02:[
['U02-T02','On a 1:50,000 map, 1 cm represents:','500 m','50 m','5 km','50 km','50,000 cm equals 500 m.','easy'],
['U02-T02','Which statement about map scale is correct?','1:5,000 is larger scale and more detailed than 1:500,000','A larger denominator always means more detail','Scale and resolution are identical','Small-scale maps cover smaller areas','Large-scale maps use a larger representative fraction and show more detail.','easy'],
['U02-T02','A 10 m raster cell describes primarily:','Spatial resolution','Guaranteed positional accuracy','Radiometric resolution','Map projection property','Cell size indicates spatial sampling detail, not guaranteed accuracy.','easy'],
['U02-T03','Which map element explains symbol meaning?','Legend','Northing','Datum','Neatline','The legend decodes map symbols.','easy'],
['U02-T04','What is the geoid?','An irregular equipotential gravity surface approximating mean sea level','A perfect sphere used by every GPS receiver','A flat projected coordinate grid','A database of elevation points','The geoid is a physical gravity-related reference surface.','medium'],
['U02-T04','What does a geodetic datum do?','Defines how an ellipsoid is positioned and oriented relative to Earth','Removes all projection distortion','Chooses map colors and labels','Converts raster data to vector','A datum establishes the reference framework for coordinates.','medium'],
['U02-T04','Which projection property preserves local angles and shapes?','Conformal','Equal-area','Equidistant everywhere','Perspective','Conformal projections preserve local angles, though area is distorted.','easy'],
['U02-T04','Which projection is most suitable for comparing district areas?','An appropriate equal-area projection','Web Mercator without qualification','Any geographic latitude-longitude display','A conformal projection chosen only for shape','Equal-area projection preserves areal relationships.','medium'],
['U02-T04','How many longitudinal UTM zones are used globally?','60','24','90','360','Each of 60 zones spans 6 degrees.','easy'],
['U02-T04','What is the width of a UTM zone?','6 degrees of longitude','3 degrees of latitude','10 degrees of longitude','15 degrees of longitude','The 360-degree globe is divided into 60 six-degree zones.','easy'],
['U02-T04','Why is false easting used in UTM?','To avoid negative easting coordinates within a zone','To preserve area everywhere','To convert latitude into height','To remove atmospheric delay','A 500,000 m false easting keeps common zone eastings positive.','medium'],
['U02-T04','What is wrong with merely assigning a new CRS label to misprojected coordinates?','It changes metadata but not coordinate values','It always performs an exact datum transformation','It resamples imagery correctly','It guarantees metre units','Reprojection computes new values; defining only labels existing values.','hard'],
['U02-T03','Which layout choice best establishes visual hierarchy?','Make the mapped subject prominent and supporting elements subordinate','Make the north arrow the largest object','Use equal visual weight for every item','Fill every empty space with text','Hierarchy directs attention to the map purpose.','medium'],
['U02-T02','A choropleth of disease burden should usually map:','A rate normalized by relevant population','Raw counts regardless of population','Random colors without class labels','Feature IDs','Normalization allows fair comparison among unequal populations.','medium'],
['U02-T04','Nepal spans more than one UTM zone. What follows for a national analysis?','Choose a deliberate common CRS instead of merging zone coordinates blindly','UTM cannot be used anywhere in Nepal','All zone coordinates are automatically seamless','Longitude should be treated as metres','Multi-zone extent requires an analysis-aware CRS decision.','hard']],
U03:[
['U03-T01','Which phenomenon is most naturally modeled as a field?','Elevation','A cadastral parcel','A named bridge','A bus stop identifier','Elevation has a value conceptually at every location.','easy'],
['U03-T01','Why can a city be a point on one map and a polygon on another?','Representation depends on purpose and scale','The city changes physical form when zooming','Vector models cannot store cities','Points always have higher accuracy','Cartographic abstraction changes with intended use and scale.','medium'],
['U03-T02','Which data model is generally most natural for satellite imagery?','Raster','Topological arc-node only','Tabular without geometry','A single polygon','Imagery is sampled as a grid of pixel values.','easy'],
['U03-T02','Which is a vector strength?','Precise representation of discrete boundaries','Implicit cell-by-cell neighborhood','No need for a coordinate system','Unlimited accuracy at every scale','Coordinate geometry suits discrete boundaries.','easy'],
['U03-T02','What mainly controls raster spatial detail?','Cell size','Field-name length','Number of database users','Legend position','Finer cells sample space more densely.','easy'],
['U03-T03','Which topology relation allows road-route tracing?','Connectivity','Radiometry','Scale hierarchy','Color adjacency only','Edges must connect at nodes for network traversal.','easy'],
['U03-T03','Two wards sharing one boundary illustrate:','Adjacency','Containment','Interpolation','Resampling','Adjacency means polygons share an edge.','easy'],
['U03-T03','A well point lying inside a district polygon illustrates:','Containment','Connectivity','Conformality','Precision','Containment is the inside relationship.','easy'],
['U03-T03','What is a spaghetti-model weakness?','Shared polygon boundaries may be duplicated inconsistently','It cannot draw any geometry','It always requires a raster grid','It preserves topology too strictly','Independent coordinate strings can disagree on shared boundaries.','medium'],
['U03-T04','Which format is a single SQLite-based container that can hold GIS tables?','GeoPackage','Shapefile component set','Plain PNG','CSV without coordinates','GeoPackage supports multiple spatial tables in one database file.','medium'],
['U03-T04','After format conversion, what is the strongest validation?','Check counts, geometry, attributes, CRS, extent, and nulls','Check only whether the file opens','Rename the extension manually','Assume standards prevent data loss','Conversion can alter multiple structural and semantic properties.','medium'],
['U03-T05','Which comes first in geodatabase design?','User requirements and intended queries','Choosing random field names','Building a web map','Deleting source metadata','Purpose and requirements drive the schema.','easy'],
['U03-T05','How is a many-to-many relationship usually represented?','With a linking table containing foreign keys','By duplicating all geometries','With a map legend','By converting every table to raster','A junction table stores each association.','medium'],
['U03-T05','What does a spatial index primarily do?','Narrows candidate geometries before exact spatial tests','Improves survey accuracy','Changes the datum','Adds missing attributes automatically','Indexes accelerate location-based retrieval.','hard'],
['U03-T02','What can happen during raster-to-vector conversion?','Boundaries are traced but source resolution limits retained accuracy','Real detail beyond the raster is created','The coordinate system becomes unnecessary','All topology is automatically perfect','Vectorization cannot recover information absent from pixels.','medium']],
U04:[
['U04-T01','Which is primary spatial data capture?','A GNSS field survey','Downloading an existing shapefile','Scanning a printed map','Converting GeoJSON to GeoPackage','Primary capture observes the world directly.','easy'],
['U04-T01','Which factor is least defensible when choosing a capture method?','Choosing only the method with the most attractive output','Required accuracy','Area and access','Cost and time','Method selection should follow fitness for purpose.','easy'],
['U04-T02','What is the best control-point pattern for georeferencing?','Well-distributed, stable, clearly identifiable points','All points clustered in one corner','Moving vehicles along one road','Points chosen only for low residual after repeated deletion','Good spatial distribution constrains the transformation.','medium'],
['U04-T02','Why is a low control-point RMSE insufficient by itself?','Points can be clustered or wrong, and independent checks may still fail','RMSE never uses distances','A low RMSE proves the source is current','RMSE automatically checks attributes','Fit to control points is not independent positional validation.','hard'],
['U04-T04','A tight cluster far from a target center is:','Precise but inaccurate','Accurate and precise','Accurate but imprecise','Neither measurable nor repeatable','The measurements agree with each other but are biased.','easy'],
['U04-T04','Which is a GIS quality dimension?','Logical consistency','Button color','CPU brand','File-name length','Logical consistency assesses adherence to structural rules.','easy'],
['U04-T05','GPS is best described as:','One satellite navigation system within GNSS','A remote-sensing image classification','A map projection','A raster overlay operator','GNSS is the broader category.','easy'],
['U04-T05','Why are four GPS satellites normally needed?','To solve three position coordinates plus receiver clock bias','To calculate only map scale','To remove every atmospheric error','To create four raster bands','The receiver clock is not perfectly synchronized.','medium'],
['U04-T05','GPS positioning uses primarily:','Trilateration from measured ranges','Triangulation from interior angles only','Focal averaging','Polygon overlay','Range-sphere intersection is trilateration.','easy'],
['U04-T05','What does high DOP indicate?','Poor satellite geometry and weaker position precision','Perfect atmospheric correction','High raster resolution','A valid map legend','Dilution of precision increases when geometry is unfavorable.','hard'],
['U04-T05','How does DGPS improve a rover solution?','A known reference estimates common errors and supplies corrections','It adds decorative map labels','It replaces satellites with cell towers in all cases','It removes local rover multipath completely','Nearby reference and rover share several error components.','medium'],
['U04-T06','Which sensor is active?','Radar','A passive multispectral camera using sunlight','A thermal radiometer detecting emitted heat','A printed aerial photograph','Radar transmits microwave energy and measures backscatter.','easy'],
['U04-T06','Which statement about passive sensing is correct?','It detects naturally reflected or emitted energy','It never works at night under any wavelength','It emits a pulse toward every target','It is unaffected by cloud and shadow','Thermal passive sensors can detect emitted energy, including at night.','medium'],
['U04-T06','What does spectral resolution describe?','The number and width of wavelength bands','Pixel ground size','Revisit interval','Number of stored brightness levels only','Spectral resolution concerns wavelength discrimination.','easy'],
['U04-T06','If NIR=0.62 and Red=0.18, NDVI is:','0.55','0.80','0.44','3.44','(0.62-0.18)/(0.62+0.18)=0.44/0.80=0.55.','medium']],
U05:[
['U05-T01','Which operation keeps input features inside a boundary and usually retains input attributes?','Clip','Union','Dissolve','Focal mean','Clip acts like a cookie cutter.','easy'],
['U05-T01','Which operation keeps common geometry and combines attributes from all inputs?','Intersect','Clip','Erase','Mosaic','Intersect treats each input as analytical.','easy'],
['U05-T01','Which operation preserves all polygon areas from both inputs?','Union','Clip','Nearest-neighbor resampling','Buffer only','Union splits and retains all input polygon areas.','medium'],
['U05-T01','What are sliver polygons commonly caused by?','Slightly mismatched overlay boundaries','Perfectly aligned cells','A database primary key','A north arrow','Small boundary discrepancies create tiny intersection polygons.','medium'],
['U05-T02','Why should buffer distance use a suitable projected CRS or geodesic method?','Angular degrees are not uniform ground metres','Buffers require raster data only','A projected CRS removes all measurement error','Topology cannot store circles','Distance must have meaningful ground units.','medium'],
['U05-T02','In network analysis, impedance can represent:','Travel time, distance, or cost','Only line color','Raster cell identifier','Projection name','Impedance is the quantity minimized or accumulated.','easy'],
['U05-T03','A local raster operation depends on:','Corresponding cell values at the same location','Every cell in the entire raster only','A moving window around the cell','Administrative zone membership only','Local operations calculate cell by cell.','easy'],
['U05-T03','A 3x3 mean filter is which operation?','Focal','Local','Zonal','Attribute join','It uses a neighborhood around each output cell.','easy'],
['U05-T03','Mean elevation for each watershed is:','Zonal analysis','Local comparison','Vector dissolve only','Geocoding','Watersheds define zones used to summarize raster values.','easy'],
['U05-T03','Which neighborhood uses four orthogonal neighbors?','Rook','Queen','Annular','Wedge only','Rook connectivity excludes diagonals.','easy'],
['U05-T03','Why standardize criteria before weighted overlay?','Inputs may have different units and preference directions','It guarantees correct weights','It eliminates all uncertainty','It converts every result to vector','Common scoring makes weighted combination meaningful.','medium'],
['U05-T04','Which resampling method should preserve categorical land-cover codes?','Nearest neighbor','Bilinear interpolation','Cubic convolution','Polynomial trend','Nearest neighbor does not average class codes.','easy'],
['U05-T05','In IDW, increasing the power generally:','Gives nearby samples more influence','Makes every sample equally weighted','Turns values into categories','Removes sample clustering automatically','Weights decay faster with distance at higher power.','medium'],
['U05-T05','What does a variogram range represent?','The distance beyond which modeled spatial correlation becomes weak/negligible','The maximum attribute value','Raster cell width','Map scale denominator','The range is the correlation distance in the fitted model.','hard'],
['U05-T05','Why cross-validate an interpolation?','To estimate prediction error at omitted sample locations','To guarantee the smoothest surface','To convert vector samples into topology','To choose colors for the output','Withholding observations tests predictive performance.','medium']],
U06:[
['U06-T01','Which best defines SDI?','A coordinated framework of data, standards, services, policy, institutions, and people','A single online map viewer','One folder of shapefiles','A GPS constellation','SDI is socio-technical infrastructure, not only a portal.','easy'],
['U06-T01','Which is critical for sustainable SDI?','Clear stewardship and long-term governance','A temporary website without ownership','No metadata to reduce work','A proprietary format known only to one person','Sustainability requires responsibility and resources.','medium'],
['U06-T02','What is the primary purpose of metadata?','Enable discovery, evaluation, access, and correct use','Increase satellite signal strength','Remove all licensing conditions','Replace the dataset itself','Metadata makes resources understandable and usable.','easy'],
['U06-T02','Which metadata element explains how data was created?','Lineage','North arrow','Pixel color','User password','Lineage records sources and processing history.','easy'],
['U06-T02','What does an SDI clearinghouse usually store or index?','Metadata that points to distributed resources','Only printed atlases','Receiver clock corrections','A single local raster with no description','Catalogues support resource discovery across providers.','medium'],
['U06-T03','What is syntactic interoperability?','Compatibility of encodings, formats, and interfaces','Agreement on policy ownership only','Identical interpretation of every term','Legal permission to redistribute','Syntax concerns exchange structure, not meaning or law.','medium'],
['U06-T03','Why are common file formats insufficient for full interoperability?','Systems may still disagree on meaning, CRS, policy, and responsibility','Formats always remove metadata','Files cannot contain geometry','Servers never read standards','Interoperability has semantic, spatial, organizational, and legal dimensions.','hard'],
['U06-T03','In client-server SDI, who typically executes database queries?','The service/database tier','The printed legend','The map scale bar','The GNSS satellite alone','Servers mediate access to stored data and logic.','easy'],
['U06-T03','What is a cache tradeoff in Web GIS?','Faster responses but possible stale content and extra storage','Higher accuracy with no cost','Automatic legal permission','Removal of coordinate systems','Cached tiles need refresh when sources change.','medium'],
['U06-T04','Which practice best protects sensitive location data?','Minimize, aggregate, mask, and restrict access according to risk','Publish exact household coordinates by default','Remove the license statement','Claim metadata is private but expose the data','Protection follows necessity and risk.','medium'],
['U06-T04','Open data means:','Reuse is permitted under a stated license and conditions','No attribution can ever be required','Every dataset is in the public domain','Quality is guaranteed by openness','Open licenses may still require attribution or share-alike.','medium'],
['U06-T04','Which is a legal or ethical SDI concern?','Privacy and data sovereignty','Focal window size only','North-arrow style','Screen brightness','Location data can affect people and jurisdictions.','easy'],
['U06-T01','Which item is not enough by itself to constitute SDI?','A geoportal','Standards','Institutional coordination','Metadata','A portal is one access component, not the full infrastructure.','easy'],
['U06-T02','Which metadata field is essential for assessing freshness?','Publication/update date and frequency','Legend font','Browser width','CPU speed','Temporal metadata shows currency.','easy'],
['U06-T03','Semantic interoperability requires:','Shared meaning and vocabularies','Only identical file extensions','A faster network cable','The same screen resolution','Systems must interpret exchanged concepts consistently.','medium']],
U07:[
['U07-T01','Which distinction is correct?','Open source concerns software rights; open data concerns data reuse rights','Open source and open data are identical','Free-of-cost always means open','Open standards prohibit multiple implementations','The concepts have different objects and licenses.','easy'],
['U07-T02','Which tool is primarily a spatial database extension?','PostGIS','Leaflet','QGIS print layout','A north arrow','PostGIS adds spatial types, indexes, and functions to PostgreSQL.','easy'],
['U07-T02','Which tool is commonly used for raster/vector translation?','GDAL/OGR','A web browser bookmark','GPS control segment','A map legend','GDAL/OGR supports geospatial format conversion and processing.','easy'],
['U07-T02','Which tool is commonly used to publish geospatial web services?','GeoServer','A passive radiometer','A shapefile field name','A scale denominator','GeoServer exposes maps and features through web interfaces.','easy'],
['U07-T03','Which is the standard three-tier Web GIS sequence?','Client, service/application, data','Datum, ellipsoid, geoid','Point, line, polygon','Input, printer, paper','The tiers separate presentation, logic, and storage.','easy'],
['U07-T03','Why serve map tiles?','To cache pre-rendered or prepared map pieces for fast display','To preserve raw vector editing in every case','To eliminate server storage','To guarantee current data without invalidation','Tiles improve delivery speed but need cache management.','medium'],
['U07-T03','Which is a Web GIS limitation?','Network latency and security exposure','No ability to share maps','No centralized update possibility','No browser can display coordinates','Networked delivery adds performance and security concerns.','easy'],
['U07-T03','When may vector features be preferable to map images?','When rich feature interaction and client styling are required','When no attributes may leave the server','When the client must receive no geometry','When bandwidth is always zero','Features enable interaction but may be heavier or sensitive.','medium'],
['U07-T04','A downloadable dataset with no license should be treated as:','Not automatically authorized for reuse','Automatically public domain','Guaranteed open data','Free from privacy obligations','Access does not establish reuse rights.','medium'],
['U07-T04','Which is essential before using open GIS data?','Check license, date, completeness, CRS, lineage, and fitness','Assume crowdsourced data is complete everywhere','Remove provider attribution','Convert it before inspecting metadata','Open data still requires evaluation.','easy'],
['U07-T05','Which order creates a strong GIS case study answer?','Objective, inputs, preparation, analysis, output, decision, limitation','Software logo, color, and slogan','Conclusion before data and method','Only an output screenshot','The sequence shows how evidence supports action.','medium'],
['U07-T05','Why run sensitivity analysis in site selection?','To see whether plausible weight changes alter rankings','To force the preferred site to win','To remove all uncertainty','To convert polygons into points','Sensitivity reveals dependence on subjective weights.','hard'],
['U07-T01','What is a key open-standard benefit?','Independent systems can implement a shared interface','One vendor controls every implementation','Source data becomes accurate automatically','Licenses become unnecessary','Open specifications support interoperability and reduce lock-in.','medium'],
['U07-T02','Why can open-source GIS still have substantial cost?','Training, integration, support, maintenance, and infrastructure remain necessary','The license always charges per map','Open software cannot run on existing hardware','Source code prevents customization','Total cost includes people and operations.','medium'],
['U07-T05','Why should flood response avoid publishing precise vulnerable-household locations publicly?','Privacy and safety risk may outweigh public-detail benefit','Precise locations cannot be represented in GIS','Web maps have no access controls','Flood data never includes people','Ethical publication applies proportional access and data minimization.','medium']]
};

const quizzes=[];
let qi=0;
for(const [unitId,rows] of Object.entries(seeds)) for(const row of rows){
  const [topicId,prompt,correct,...rest]=row;
  const [w1,w2,w3,explanation,difficulty]=rest;
  const raw=[correct,w1,w2,w3];
  const correctIndex=qi%4;
  const options=[];
  for(let i=0;i<4;i++) options[i]= i===correctIndex?correct:raw[i<correctIndex?i+1:i];
  quizzes.push({id:`QZ-${String(qi+1).padStart(3,'0')}`,unitId,topicId,priority:priorityByTopic[topicId],difficulty,prompt,options,correctIndex,explanation});
  qi++;
}

const flashcards=[];
for(const [unitId,rows] of Object.entries(seeds)) rows.slice(0,12).forEach((row,i)=>{
  const [topicId,prompt,answer,,,,explanation]=row;
  flashcards.push({id:`FC-${String(flashcards.length+1).padStart(3,'0')}`,unitId,topicId,priority:priorityByTopic[topicId],front:prompt,back:`${answer}. ${explanation}`});
});

const recall=Object.entries(seeds).flatMap(([unitId,rows])=>rows.slice(0,8).map((row,i)=>({id:`AR-${unitId}-${i+1}`,unitId,topicId:row[0],priority:priorityByTopic[row[0]],prompt:row[1].replace(/^Which /,'Explain which ').replace(/\?$/,' in your own words.'),answer:`${row[2]}. ${row[6]}`})));

const mockBase={durationMinutes:180,fullMarks:60,passMarks:24,instructions:['Group A: attempt any two questions. Each question carries 10 marks.','Group B: attempt any eight questions. Each question carries 5 marks.','For Question 12, write short notes on any two alternatives.']};
const mocks=[
{...mockBase,id:'MOCK-HIGH-YIELD',title:'High-Yield Recurrence Mock',description:'Emphasizes the most repeated families.',groupA:[
 {n:1,marks:10,text:'Explain GPS working with a labeled diagram. Discuss error sources and differential correction.',answerFamily:'F-GPS'},
 {n:2,marks:10,text:'Explain vector overlay. Distinguish clip, intersect and union and describe point, line and polygon overlay cases.',answerFamily:'F-VECTOR-OVERLAY'},
 {n:3,marks:10,text:'Describe remote sensing stages and the electromagnetic spectrum. Compare active and passive sensing.',answerFamily:'F-REMOTE-SENSING'}],groupB:[
 ['Compare raster and vector data models.','F-DATA-MODELS'],['Explain geoid, ellipsoid and datum.','F-GEOID-DATUM'],['Explain local, focal and zonal raster operations.','F-RASTER-OPERATIONS'],['Describe UTM projection.','F-PROJECTIONS'],['Compare spaghetti and topological models.','F-TOPOLOGY'],['Define Web GIS and draw its architecture.','F-OPEN-WEB-GIS'],['Explain interpolation techniques and validation.','F-INTERPOLATION'],['Explain GIS functions and GPS/remote-sensing roles.','F-GIS-FUNCTIONS'],['Short notes: (a) map elements (b) SDI (c) map scale and resolution.','F-MAP-DESIGN']].map((x,i)=>({n:i+4,marks:5,text:x[0],answerFamily:x[1]}))},
{...mockBase,id:'MOCK-BALANCED',title:'Balanced Syllabus Mock',description:'Balances all seven units.',groupA:[
 {n:1,marks:10,text:'Define geographic phenomena and spatial modeling. Compare raster and vector models with examples.',answerFamily:'F-DATA-MODELS'},
 {n:2,marks:10,text:'Explain raster overlay and neighborhood operations with worked cell examples.',answerFamily:'F-RASTER-OVERLAY'},
 {n:3,marks:10,text:'Explain Open GIS and a three-tier Web GIS architecture, including benefits and limitations.',answerFamily:'F-OPEN-WEB-GIS'}],groupB:[
 ['Explain spatial and attribute data and their joins.','F-SPATIAL-ATTRIBUTE'],['Compare accuracy and precision with diagrams.','F-QUALITY'],['Classify spatial data-capture techniques.','F-DATA-CAPTURE'],['Describe geodatabase design steps.','F-GEODATABASE'],['Explain GPS components and working.','F-GPS'],['Define SDI and metadata and list success factors.','F-SDI'],['Explain vector buffering and network-analysis concepts.','UNIT-U05'],['Explain map projection classes and key parameters.','F-PROJECTIONS'],['Short notes: (a) active/passive sensors (b) map layers (c) GIS applications.','F-REMOTE-SENSING']].map((x,i)=>({n:i+4,marks:5,text:x[0],answerFamily:x[1]}))},
{...mockBase,id:'MOCK-CHALLENGING',title:'Challenging Application Mock',description:'Emphasizes integration and less-tested syllabus areas.',groupA:[
 {n:1,marks:10,text:'Design a GIS workflow for municipal flood planning using GNSS, remote sensing, overlay and network analysis. State quality checks.',answerFamily:'INTEGRATED-U04-U05'},
 {n:2,marks:10,text:'Explain coordinate reference choices, georeferencing and data integration for a national multi-source GIS project.',answerFamily:'F-PROJECTIONS'},
 {n:3,marks:10,text:'Design an open SDI architecture and discuss metadata, interoperability, licensing, privacy and sustainability.',answerFamily:'F-SDI'}],groupB:[
 ['Compare nearest neighbor, bilinear and cubic resampling and select suitable data types.','UNIT-U05'],['Explain ModelBuilder and Python script-tool validation.','UNIT-U05'],['Explain SDI legal and ethical issues.','UNIT-U06'],['Describe open-data quality and license evaluation.','UNIT-U07'],['Explain topology rules for parcels and roads.','F-TOPOLOGY'],['Explain IDW with a small calculation and compare kriging.','F-INTERPOLATION'],['Explain raster NoData, alignment, and weighted-overlay sensitivity.','F-RASTER-OVERLAY'],['Explain thematic-map selection and misleading design choices.','F-MAP-DESIGN'],['Short notes: (a) spatial indexes (b) cache invalidation (c) data lineage.','F-GEODATABASE']].map((x,i)=>({n:i+4,marks:5,text:x[0],answerFamily:x[1]}))}
];

W('quizzes.json',quizzes);
W('flashcards.json',flashcards);
W('active_recall.json',recall);
W('mock_exams.json',mocks);
console.log(`Generated ${quizzes.length} quizzes, ${flashcards.length} flashcards, ${recall.length} recall prompts, and ${mocks.length} mocks.`);
