import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const writeJson = (name, value) => {
  const target = path.join(root, 'data', name);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, `${JSON.stringify(value, null, 2)}\n`);
};

const units = [
  { id: 'U01', number: 1, name: 'Introduction to Geographic Information System', hours: 5, topics: [
    ['U01-T01','GIS overview, concepts and components'],['U01-T02','Origin and history of GIS and geospatial technology'],['U01-T03','Functions and benefits of GIS'],['U01-T04','Scope and application areas of GIS'],['U01-T05','DBMS, spatial data and attribute data'] ] },
  { id: 'U02', number: 2, name: 'Digital Mapping Concepts and Visualization', hours: 5, topics: [
    ['U02-T01','Geographic features, attributes and database mapping'],['U02-T02','Thematic maps, map layers, scale, resolution and representation'],['U02-T03','Map outputs, elements, design and layout'],['U02-T04','Coordinate systems, projection systems and coordinate conversion'] ] },
  { id: 'U03', number: 3, name: 'Spatial Data Structure and Database Design', hours: 6, topics: [
    ['U03-T01','Geographic phenomena, objects, fields and spatial modeling'],['U03-T02','Vector and raster data models'],['U03-T03','Spatial relationships and topology'],['U03-T04','GIS data formats and data conversion'],['U03-T05','Spatial database and geodatabase design'] ] },
  { id: 'U04', number: 4, name: 'Data Acquisition, Data Quality and Management', hours: 9, topics: [
    ['U04-T01','Spatial data capture methods'],['U04-T02','Georeferencing and digitization'],['U04-T03','Data preparation, conversion and integration'],['U04-T04','Spatial data quality, accuracy and precision'],['U04-T05','GNSS and GPS principles'],['U04-T06','Remote sensing principles and electromagnetic spectrum'],['U04-T07','Integration of remote sensing and GNSS with GIS'] ] },
  { id: 'U05', number: 5, name: 'Spatial Analysis', hours: 10, topics: [
    ['U05-T01','Vector geoprocessing and overlay analysis'],['U05-T02','Buffering and network analysis'],['U05-T03','Raster local, focal and zonal operations'],['U05-T04','Raster resampling, mosaic, clip and distance'],['U05-T05','Spatial interpolation and geostatistics'],['U05-T06','GIS modeling and ModelBuilder'],['U05-T07','GIS programming, Python script tools and QGIS customization'] ] },
  { id: 'U06', number: 6, name: 'Spatial Data Infrastructure', hours: 3, topics: [
    ['U06-T01','SDI concepts, components and trends'],['U06-T02','Metadata and clearinghouses'],['U06-T03','SDI interoperability, client-server architecture and technologies'],['U06-T04','Legal aspects of SDI'] ] },
  { id: 'U07', number: 7, name: 'Open GIS', hours: 7, topics: [
    ['U07-T01','Open concepts in GIS'],['U07-T02','Open-source software for spatial analysis'],['U07-T03','Web GIS systems'],['U07-T04','Open-source GIS data'],['U07-T05','GIS application case studies'] ] }
].map(unit => ({...unit, topics: unit.topics.map(([id,name], index) => ({id, number: `${unit.number}.${index+1}`, name}))}));

const syllabus = {
  subject: 'Geographical Information System',
  courseCode: 'CSC482',
  semester: 8,
  programme: 'B.Sc. CSIT',
  university: 'Tribhuvan University',
  credits: 3,
  nature: 'Theory + Lab',
  marks: { theory: 60, internal: 20, lab: 20, total: 100 },
  passMarks: { theory: 24, internal: 8, lab: 8, total: 40 },
  totalTeachingHours: 45,
  objective: 'Provide theoretical and practical knowledge of Geographic Information System.',
  units
};

const paper = (year, file, items) => items.map((item, index) => ({
  id: `PYQ-${year}-${String(index+1).padStart(2,'0')}`,
  year,
  questionNumber: item.q,
  subQuestion: item.sub ?? null,
  section: Number.parseInt(item.q) <= 3 ? 'Long answer' : 'Short answer',
  marks: item.marks,
  marksBreakdown: item.breakdown ?? null,
  text: item.text,
  sourceFile: file,
  page: 1,
  courseCodeSource: 'CSC468',
  courseCodeTarget: 'CSC482',
  authenticPYQ: true,
  modelQuestion: false,
  unitIds: item.units,
  topicIds: item.topics,
  questionType: item.type,
  familyId: item.family,
  extractionConfidence: 'high'
}));

const questions = [
...paper(2079,'PYQs/74.png',[
 {q:'1',marks:10,text:'Differentiate between spaghetti and topological vector data models. Explain what connectivity, adjacency and containment mean in vector topology. Provide an example for each.',units:['U03'],topics:['U03-T02','U03-T03'],type:'comparison',family:'F-TOPOLOGY'},
 {q:'2',marks:10,text:'Describe the different types of raster overlay operations with suitable examples.',units:['U05'],topics:['U05-T03'],type:'explanation',family:'F-RASTER-OVERLAY'},
 {q:'3',marks:10,text:'What is Open GIS? Give some examples of open-source GIS and explain web-enabled GIS-based mapping.',units:['U07'],topics:['U07-T01','U07-T02','U07-T03'],type:'explanation',family:'F-OPEN-WEB-GIS'},
 {q:'4',marks:5,text:'Explain the functions of GIS. How are GPS and remote sensing useful in GIS? Explain.',units:['U01','U04'],topics:['U01-T03','U04-T05','U04-T06','U04-T07'],type:'explanation',family:'F-GIS-FUNCTIONS'},
 {q:'5',marks:5,text:'Explain the different types of projection systems used in GIS mapping.',units:['U02'],topics:['U02-T04'],type:'explanation',family:'F-PROJECTIONS'},
 {q:'6',marks:5,text:'Describe datum, geoid and ellipsoid with illustrations.',units:['U02'],topics:['U02-T04'],type:'explanation',family:'F-GEOID-DATUM'},
 {q:'7',marks:5,text:'What are the different components of GPS? Why is differential GPS useful? Explain.',units:['U04'],topics:['U04-T05'],type:'explanation',family:'F-GPS'},
 {q:'8',marks:5,text:'Differentiate between intersect and clip functions with illustrations.',units:['U05'],topics:['U05-T01'],type:'comparison',family:'F-VECTOR-OVERLAY'},
 {q:'9',marks:5,text:'Define map algebra. Describe the common types of neighborhoods used in neighborhood operations.',units:['U05'],topics:['U05-T03'],type:'definition-explanation',family:'F-RASTER-OPERATIONS'},
 {q:'10',marks:5,text:'What are the different types of spatial data capture techniques? Explain.',units:['U04'],topics:['U04-T01'],type:'explanation',family:'F-DATA-CAPTURE'},
 {q:'11',marks:5,text:'Differentiate between active and passive sensing with illustrations.',units:['U04'],topics:['U04-T06'],type:'comparison',family:'F-REMOTE-SENSING'},
 {q:'12',sub:'a',marks:2.5,text:'Write a short note on projection parameters.',units:['U02'],topics:['U02-T04'],type:'short-note',family:'F-PROJECTIONS'},
 {q:'12',sub:'b',marks:2.5,text:'Write a short note on spatial data infrastructure.',units:['U06'],topics:['U06-T01'],type:'short-note',family:'F-SDI'},
 {q:'12',sub:'c',marks:2.5,text:'Write a short note on map elements.',units:['U02'],topics:['U02-T03'],type:'short-note',family:'F-MAP-DESIGN'}
]),
...paper(2080,'PYQs/75.png',[
 {q:'1',marks:10,breakdown:'5+5',text:'Define geographical phenomena and spatial modeling. Differentiate between raster and vector data models.',units:['U03'],topics:['U03-T01','U03-T02'],type:'definition-comparison',family:'F-DATA-MODELS'},
 {q:'2',marks:10,text:'Describe the different geoprocessing functions that can be applied on vector data with illustrations.',units:['U05'],topics:['U05-T01','U05-T02'],type:'explanation',family:'F-VECTOR-OVERLAY'},
 {q:'3',marks:10,breakdown:'5+5',text:'What do the terms geoid, ellipsoid and datum mean, and how are they related? Describe different types of projection systems.',units:['U02'],topics:['U02-T04'],type:'explanation',family:'F-GEOID-DATUM'},
 {q:'4',marks:5,breakdown:'2+3',text:'Explain the benefits of GIS. How can raster data be converted into vector data? Explain.',units:['U01','U03'],topics:['U01-T03','U03-T04'],type:'explanation',family:'F-GIS-BENEFITS-CONVERSION'},
 {q:'5',marks:5,text:'Explain the three main ways of acquiring data into a GIS.',units:['U04'],topics:['U04-T01'],type:'explanation',family:'F-DATA-CAPTURE'},
 {q:'6',marks:5,text:'Describe polygon-in-polygon overlay operations in the vector data model with suitable examples.',units:['U05'],topics:['U05-T01'],type:'explanation',family:'F-VECTOR-OVERLAY'},
 {q:'7',marks:5,breakdown:'1+4',text:'Define GPS. Explain how GPS works with illustrations.',units:['U04'],topics:['U04-T05'],type:'definition-explanation',family:'F-GPS'},
 {q:'8',marks:5,text:'Describe the common types of neighborhoods used in neighborhood operations.',units:['U05'],topics:['U05-T03'],type:'explanation',family:'F-RASTER-OPERATIONS'},
 {q:'9',marks:5,breakdown:'1+4',text:'What do you mean by metadata? Explain the critical factors of spatial data infrastructure.',units:['U06'],topics:['U06-T01','U06-T02'],type:'definition-explanation',family:'F-SDI'},
 {q:'10',marks:5,breakdown:'2+3',text:'Describe the electromagnetic spectrum with illustrations. What are the various steps in remote sensing?',units:['U04'],topics:['U04-T06'],type:'explanation',family:'F-REMOTE-SENSING'},
 {q:'11',marks:5,text:'Mention the various steps for designing a geodatabase.',units:['U03'],topics:['U03-T05'],type:'procedure',family:'F-GEODATABASE'},
 {q:'12',sub:'a',marks:2.5,text:'Write a short note on active and passive sensors.',units:['U04'],topics:['U04-T06'],type:'short-note',family:'F-REMOTE-SENSING'},
 {q:'12',sub:'b',marks:2.5,text:'Write a short note on a web-based GIS.',units:['U07'],topics:['U07-T03'],type:'short-note',family:'F-OPEN-WEB-GIS'},
 {q:'12',sub:'c',marks:2.5,text:'Write a short note on map layers.',units:['U02'],topics:['U02-T02'],type:'short-note',family:'F-MAP-DESIGN'}
]),
...paper(2081,'PYQs/76.png',[
 {q:'1',marks:10,breakdown:'3+7',text:'Explain the functions of a GIS. Differentiate between raster and vector data models with illustrations.',units:['U01','U03'],topics:['U01-T03','U03-T02'],type:'explanation-comparison',family:'F-DATA-MODELS'},
 {q:'2',marks:10,breakdown:'2+2+6',text:'What is an overlay operation? List applications of overlay operation. Explain point-in-polygon, line-in-polygon and polygon-in-polygon operations.',units:['U05'],topics:['U05-T01'],type:'definition-explanation',family:'F-VECTOR-OVERLAY'},
 {q:'3',marks:10,breakdown:'2+6+2',text:'How is GPS different from remote sensing? Explain how GPS works with illustrations. Mention the different errors in GPS.',units:['U04'],topics:['U04-T05','U04-T06'],type:'comparison-explanation',family:'F-GPS'},
 {q:'4',marks:5,breakdown:'3+2',text:'What are the differences between spatial and attribute data? How can spatial data join with attribute data? Explain.',units:['U01'],topics:['U01-T05'],type:'comparison-explanation',family:'F-SPATIAL-ATTRIBUTE'},
 {q:'5',marks:5,text:'Differentiate between the accuracy and precision of data. Use diagrams to illustrate your answer.',units:['U04'],topics:['U04-T04'],type:'comparison',family:'F-QUALITY'},
 {q:'6',marks:5,text:'Differentiate between local and focal operations in raster data with suitable examples.',units:['U05'],topics:['U05-T03'],type:'comparison',family:'F-RASTER-OPERATIONS'},
 {q:'7',marks:5,breakdown:'3+2',text:'Mention different types of map projection methods. Explain UTM projection system.',units:['U02'],topics:['U02-T04'],type:'explanation',family:'F-PROJECTIONS'},
 {q:'8',marks:5,text:'Differentiate between spaghetti and topological vector data models with illustrations.',units:['U03'],topics:['U03-T03'],type:'comparison',family:'F-TOPOLOGY'},
 {q:'9',marks:5,text:'Explain different types of interpolation techniques in GIS.',units:['U05'],topics:['U05-T05'],type:'explanation',family:'F-INTERPOLATION'},
 {q:'10',marks:5,text:'Differentiate between active and passive sensors with examples.',units:['U04'],topics:['U04-T06'],type:'comparison',family:'F-REMOTE-SENSING'},
 {q:'11',marks:5,breakdown:'3+2',text:'Define web-based GIS. Explain the benefits of web-based GIS.',units:['U07'],topics:['U07-T03'],type:'definition-explanation',family:'F-OPEN-WEB-GIS'},
 {q:'12',sub:'a',marks:2.5,text:'Write a short note on map elements.',units:['U02'],topics:['U02-T03'],type:'short-note',family:'F-MAP-DESIGN'},
 {q:'12',sub:'b',marks:2.5,text:'Write a short note on map scale and resolution.',units:['U02'],topics:['U02-T02'],type:'short-note',family:'F-MAP-DESIGN'}
])];

const foundational = new Set(['U01-T01','U01-T05','U02-T04','U03-T01','U03-T02','U03-T03','U04-T04','U04-T05','U04-T06','U05-T01','U05-T03','U05-T05','U06-T01','U07-T03']);
const yearMax = Math.max(...questions.map(q => q.year));
const topicStats = new Map();
for (const unit of units) for (const topic of unit.topics) topicStats.set(topic.id,{topicId:topic.id,topic:topic.name,unitId:unit.id,unit:unit.name,hours:unit.hours/unit.topics.length,appearances:0,years:new Set(),marks:0,lastYear:null});
for (const q of questions) for (const id of q.topicIds) { const s=topicStats.get(id); s.appearances++; s.years.add(q.year); s.marks += q.marks/q.topicIds.length; s.lastYear=Math.max(s.lastYear??0,q.year); }
const maxAppear=Math.max(...[...topicStats.values()].map(s=>s.appearances));
const maxMarks=Math.max(...[...topicStats.values()].map(s=>s.marks));
const maxHours=Math.max(...[...topicStats.values()].map(s=>s.hours));
const priorities=[...topicStats.values()].map(s=>{
  const frequency=30*(s.appearances/maxAppear);
  const marks=25*(s.marks/maxMarks);
  const syllabusImportance=20*(s.hours/maxHours);
  const foundation=foundational.has(s.topicId)?15:8;
  const recency=s.lastYear?10*Math.max(0.35,1-(yearMax-s.lastYear)*0.25):0;
  const score=Math.round(frequency+marks+syllabusImportance+foundation+recency);
  const band=score>=75?'P0':score>=55?'P1':score>=35?'P2':'P3';
  return {...s,years:[...s.years].sort(),marks:Number(s.marks.toFixed(1)),score,band,components:{frequency:Number(frequency.toFixed(1)),marks:Number(marks.toFixed(1)),syllabusImportance:Number(syllabusImportance.toFixed(1)),foundation,recency:Number(recency.toFixed(1))}};
}).sort((a,b)=>b.score-a.score);

writeJson('syllabus.json',syllabus);
writeJson('questions.json',questions);
writeJson('priorities.json',{methodology:{frequency:'30% normalized extracted-question appearances',marks:'25% normalized attributed historical marks',syllabusImportance:'20% normalized estimated hours per topic',foundationalImportance:'15 points foundational, otherwise 8',recency:'10% with 25% decay per year, floor 35% for observed topics',warning:'The dataset contains only three papers. Scores guide effort but do not exclude any syllabus topic.'},topics:priorities});

console.log(`Generated syllabus (${units.length} units, ${units.flatMap(u=>u.topics).length} topics), ${questions.length} question records, and ${priorities.length} priorities.`);
