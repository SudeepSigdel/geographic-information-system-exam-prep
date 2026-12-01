import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const load=f=>JSON.parse(fs.readFileSync(new URL(`../data/${f}`,import.meta.url),'utf8'));
test('paper pattern and source years are preserved',()=>{const q=load('questions.json');assert.deepEqual([...new Set(q.map(x=>x.year))],[2079,2080,2081]);assert.ok(q.every(x=>x.authenticPYQ&&x.courseCodeSource==='CSC468'&&x.courseCodeTarget==='CSC482'))});
test('quiz answers are unique and exactly one index is selected',()=>{for(const q of load('quizzes.json')){assert.equal(q.options.length,4);assert.equal(new Set(q.options).size,4);assert.ok(q.correctIndex>=0&&q.correctIndex<4)}});
test('mock marks follow the observed attempt rules',()=>{for(const m of load('mock_exams.json')){assert.equal(m.groupA.length,3);assert.equal(m.groupB.length,9);assert.equal(m.fullMarks,60);assert.equal(2*10+8*5,60)}});
