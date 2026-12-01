import fs from 'node:fs';
import path from 'node:path';

const root=process.cwd(),out=path.join(root,'docs');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const json=p=>JSON.parse(read(p));
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,'');
const inline=s=>s
  .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
  .replace(/`([^`]+)`/g,'<code>$1</code>')
  .replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>')
  .replace(/\[([^\]]+)\]\(([^)]+)\)/g,'<a href="$2">$1</a>');

function markdown(md){
  const lines=md.replace(/\r/g,'').split('\n');let html='',i=0,inCode=false,code=[],list=null;
  const closeList=()=>{if(list){html+=`</${list}>`;list=null}};
  while(i<lines.length){const line=lines[i];
    if(line.startsWith('```')){closeList();if(inCode){html+=`<pre><code>${inline(code.join('\n'))}</code></pre>`;code=[];inCode=false}else inCode=true;i++;continue}
    if(inCode){code.push(line);i++;continue}
    const hm=line.match(/^(#{1,4})\s+(.+)/);if(hm){closeList();const level=hm[1].length,text=hm[2],id=slug(text.replace(/\*\*/g,''));html+=`<h${level} id="${id}">${inline(text)}</h${level}>`;i++;continue}
    if(line.startsWith('|')&&lines[i+1]?.match(/^\|?\s*:?-+/)){closeList();const headers=line.split('|').slice(1,-1).map(x=>x.trim());i+=2;const rows=[];while(i<lines.length&&lines[i].startsWith('|')){rows.push(lines[i].split('|').slice(1,-1).map(x=>x.trim()));i++}html+=`<table><thead><tr>${headers.map(x=>`<th>${inline(x)}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(x=>`<td>${inline(x)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;continue}
    const li=line.match(/^\s*[-*]\s+(.+)/),ol=line.match(/^\s*\d+\.\s+(.+)/);if(li||ol){const type=ol?'ol':'ul';if(list!==type){closeList();list=type;html+=`<${type}>`}html+=`<li>${inline((li||ol)[1])}</li>`;i++;continue}else closeList();
    if(line.startsWith('> ')){html+=`<blockquote><p>${inline(line.slice(2))}</p></blockquote>`;i++;continue}
    if(line.trim()){let para=line.trim();while(lines[i+1]?.trim()&&!/^(#{1,4})\s|^```|^\||^\s*[-*]\s|^\s*\d+\.\s|^> /.test(lines[i+1])){para+=' '+lines[++i].trim()}html+=`<p>${inline(para)}</p>`}
    i++;
  }
  closeList();return html;
}

function extractAnswers(md){const chunks=md.split(/\n(?=## F-)/).slice(1);return Object.fromEntries(chunks.map(chunk=>{const first=chunk.match(/^##\s+(F-[A-Z-]+):\s*(.+)/);if(!first)return null;const family=first[1],title=first[2];const outline=chunk.match(/\*\*Rapid outline:\*\*\s*([^\n]+)/)?.[1]||'Use the requested definition, developed points, labeled diagram or example, and limitation.';return [family,{family,title,outline,html:markdown(chunk)}]}).filter(Boolean))}

const contentFiles=[
  ['analysis/source_inventory.md','source_inventory','analysis'],['analysis/extraction_report.md','extraction_report','analysis'],['analysis/exam_analysis.md','exam_analysis','analysis'],['analysis/topic_priorities.md','topic_priorities','analysis'],
  ['content/predictions/predicted_questions.md','predicted_questions','prediction'],['content/revision/crash_course.md','crash_course','revision'],['content/revision/master_cheat_sheet.md','master_cheat_sheet','revision'],['content/revision/study_plans.md','study_plans','revision'],['content/revision/numerical_practice.md','numerical_practice','revision'],['content/strategies/answer_writing.md','answer_writing','strategy']
];
const noteFiles=fs.readdirSync(path.join(root,'content/notes')).filter(x=>x.endsWith('.md')).sort().map((f,i)=>[`content/notes/${f}`,f.replace('.md',''),'note',`U${String(i+1).padStart(2,'0')}`]);
const content=[...contentFiles,...noteFiles].map(([file,key,type,unitId])=>{const raw=read(file),title=raw.match(/^#\s+(.+)/m)?.[1]||key;return {key,type,unitId,title,raw,html:markdown(raw)}});
const answersRaw=read('content/answers/model_answers.md');
const answers=extractAnswers(answersRaw);
const syllabus=json('data/syllabus.json'),questions=json('data/questions.json'),priorities=json('data/priorities.json'),quizzes=json('data/quizzes.json'),flashcards=json('data/flashcards.json'),recall=json('data/active_recall.json'),mocks=json('data/mock_exams.json');
const search=[
  ...content.map(x=>({title:x.title,type:x.type,text:x.raw.replace(/[#*`|]/g,' '),href:x.type==='note'?`#notes/${x.unitId}`:`#${x.key==='predicted_questions'?'predictions':x.key==='numerical_practice'?'numerical':x.key==='answer_writing'?'strategy':x.type==='analysis'?'analysis':'revision'}`})),
  ...questions.map(q=>({title:`${q.year} Q${q.questionNumber}${q.subQuestion||''}`,type:'PYQ',text:q.text,href:'#questions'})),
  ...Object.values(answers).map(a=>({title:a.title,type:'model answer',text:a.html.replace(/<[^>]+>/g,' '),href:'#questions'})),
  ...quizzes.map(q=>({title:q.prompt,type:'quiz',text:`${q.prompt} ${q.explanation}`,href:'#quiz'}))
];
const data={syllabus,questions,priorities,quizzes,flashcards,recall,mocks,content,answers,search};

fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(path.join(out,'assets'),{recursive:true});
fs.copyFileSync(path.join(root,'src/index.template.html'),path.join(out,'index.html'));
fs.copyFileSync(path.join(root,'src/styles.css'),path.join(out,'assets/styles.css'));
fs.copyFileSync(path.join(root,'src/app.js'),path.join(out,'assets/app.js'));
fs.writeFileSync(path.join(out,'assets/data.js'),`window.GIS_DATA=${JSON.stringify(data)};\n`);
fs.writeFileSync(path.join(out,'.nojekyll'),'');
const exportDir=path.join(root,'exports');fs.mkdirSync(exportDir,{recursive:true});
const exportCss=`body{font:16px/1.58 Arial,sans-serif;color:#17201c;max-width:920px;margin:36px auto;padding:0 24px}h1{font-size:40px}h2{margin-top:42px;border-top:2px solid #176b45;padding-top:18px}h3{margin-top:26px}table{border-collapse:collapse;width:100%;font-size:14px}th,td{border-bottom:1px solid #ccd5cf;padding:8px;text-align:left;vertical-align:top}pre,code{font-family:Consolas,monospace;background:#eef2ee}pre{padding:14px;overflow:auto}blockquote{border-left:3px solid #176b45;padding-left:14px}@media print{body{max-width:none;margin:0}h2{break-before:auto}table,pre{break-inside:avoid}}`;
const standalone=(title,body)=>`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${title}</title><style>${exportCss}</style></head><body><h1>${title}</h1><p>Geographical Information System, TU B.Sc. CSIT, CSC482. Generated from the supplied syllabus and 2079-2081 papers.</p>${body}</body></html>`;
const notesHtml=content.filter(x=>x.type==='note').map(x=>x.html).join('\n');
const answersHtml=Object.values(answers).map(x=>x.html).join('\n');
fs.writeFileSync(path.join(exportDir,'STUDY_GUIDE.html'),standalone('GIS Complete Study Guide',`${notesHtml}<h1>Previous-Year Model Answers</h1>${answersHtml}`));
const revisionHtml=['crash_course','master_cheat_sheet','study_plans','numerical_practice','answer_writing'].map(k=>content.find(x=>x.key===k)?.html||'').join('\n');
fs.writeFileSync(path.join(exportDir,'REVISION_GUIDE.html'),standalone('GIS Last-Minute Revision Guide',revisionHtml));
for(const mock of mocks){const q=[...mock.groupA,...mock.groupB].map(x=>`<p><strong>${x.n}.</strong> ${inline(x.text)} <strong>[${x.marks}]</strong></p>`).join('');const guide=[...mock.groupA,...mock.groupB].map(x=>`<p><strong>Q${x.n}:</strong> ${inline(answers[x.answerFamily]?.outline||'Review the linked unit notes and cover every command verb.')}</p>`).join('');fs.writeFileSync(path.join(exportDir,`${mock.id}.html`),standalone(mock.title,`<p>Time: 3 hours | Full marks: 60 | Pass marks: 24</p><h2>Question Paper</h2>${q}<h2>Answer Outlines and Self-Assessment</h2>${guide}`))}
console.log(`Built docs/ with ${content.length} content documents, ${Object.keys(answers).length} answer families, and ${search.length} search records. Offline HTML exports are ready.`);
