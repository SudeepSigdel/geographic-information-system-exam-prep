import fs from 'node:fs';
import path from 'node:path';
const root=process.cwd(),load=f=>JSON.parse(fs.readFileSync(path.join(root,'data',f),'utf8'));
const syllabus=load('syllabus.json'),questions=load('questions.json'),priorities=load('priorities.json').topics,quizzes=load('quizzes.json'),cards=load('flashcards.json'),mocks=load('mock_exams.json');
const answerText=fs.readFileSync(path.join(root,'content/answers/model_answers.md'),'utf8');
const answerFamilies=new Set([...answerText.matchAll(/^##\s+(F-[A-Z-]+):/gm)].map(m=>m[1]));
const topics=syllabus.units.flatMap(u=>u.topics.map(t=>({...t,unitId:u.id}))),topicIds=new Set(topics.map(t=>t.id));
const errors=[];
const assert=(ok,msg)=>{if(!ok)errors.push(msg)};
assert(syllabus.units.length===7,'Expected 7 units');assert(topics.length===37,'Expected 37 topics');assert(questions.length===41,'Expected 41 question records');
assert(new Set(questions.map(q=>q.id)).size===questions.length,'Question IDs must be unique');
for(const q of questions){assert(q.text.length>15,`${q.id} text too short`);assert([2.5,5,10].includes(q.marks),`${q.id} invalid marks`);q.topicIds.forEach(id=>assert(topicIds.has(id),`${q.id} unknown topic ${id}`));}
questions.forEach(q=>assert(answerFamilies.has(q.familyId),`${q.id} missing model answer family ${q.familyId}`));
assert(priorities.length===topics.length,'Every topic needs priority');priorities.forEach(p=>assert(p.score>=0&&p.score<=100,`${p.topicId} invalid score`));
assert(quizzes.length>=100,'Need at least 100 quizzes');const pos=[0,0,0,0];for(const q of quizzes){assert(q.options.length===4,`${q.id} must have 4 options`);assert(new Set(q.options).size===4,`${q.id} options must be unique`);assert(q.correctIndex>=0&&q.correctIndex<4,`${q.id} bad answer`);assert(q.explanation.length>20,`${q.id} explanation too short`);assert(topicIds.has(q.topicId),`${q.id} unknown topic`);pos[q.correctIndex]++;}
assert(Math.max(...pos)-Math.min(...pos)<=1,`Answer positions unbalanced: ${pos}`);assert(cards.length>=80,'Need at least 80 flashcards');assert(mocks.length===3,'Need 3 mocks');
for(const m of mocks){assert(m.groupA.length===3,`${m.id} needs 3 long questions`);assert(m.groupB.length===9,`${m.id} needs 9 short question slots`);assert(m.groupA.every(q=>q.marks===10),`${m.id} long marks mismatch`);assert(m.groupB.every(q=>q.marks===5),`${m.id} short marks mismatch`);}
const coverage=topics.map(t=>{const unitNum=Number(t.unitId.slice(1)),note=fs.readdirSync(path.join(root,'content/notes')).find(f=>f.startsWith(`unit_${String(unitNum).padStart(2,'0')}`));const noteText=note?fs.readFileSync(path.join(root,'content/notes',note),'utf8'):'';return {topicId:t.id,topic:t.name,unitId:t.unitId,note:note||null,noteCovered:noteText.includes(t.id),pyqIds:questions.filter(q=>q.topicIds.includes(t.id)).map(q=>q.id),quizCount:quizzes.filter(q=>q.topicId===t.id).length,flashcardCount:cards.filter(q=>q.topicId===t.id).length,priority:priorities.find(p=>p.topicId===t.id)?.band,complete:noteText.includes(t.id)};});
fs.mkdirSync(path.join(root,'analysis'),{recursive:true});fs.writeFileSync(path.join(root,'analysis/coverage_matrix.json'),JSON.stringify(coverage,null,2)+'\n');
coverage.forEach(x=>assert(x.noteCovered,`${x.topicId} missing canonical note heading`));
if(errors.length){console.error(`Validation failed with ${errors.length} issue(s):\n- ${errors.join('\n- ')}`);process.exit(1)}
console.log(`Validation passed: ${topics.length}/37 topics, ${questions.length} questions, ${quizzes.length} quizzes (${pos.join('/')} answer positions), ${cards.length} cards, ${mocks.length} mocks.`);
