'use strict';
const {test}=require('node:test');const assert=require('node:assert/strict');
const fs=require('node:fs'),os=require('node:os'),path=require('node:path');const {pathToFileURL}=require('node:url');
async function load(run){const d=fs.mkdtempSync(path.join(os.tmpdir(),'report-schema-'));try{fs.writeFileSync(path.join(d,'package.json'),'{"type":"module"}');for(const file of ['content-quality.js','phrase-match.js','reviewed-language.js'])fs.copyFileSync(path.join(__dirname,'../lexiloop/js',file),path.join(d,file));fs.copyFileSync(path.join(__dirname,'../lexiloop/js/enrich.js'),path.join(d,'enrich.js'));const v=fs.readFileSync(path.join(d,'enrich.js'),'utf8').match(/cloud\.js\?v=(\d+)/)[1];fs.writeFileSync(path.join(d,'cloud.js'),'export let response="";export function set(x){response=x}export async function chatText(){return response}export function pickModelAfter(){return null}');const E=await import(pathToFileURL(path.join(d,'enrich.js')).href),C=await import(pathToFileURL(path.join(d,'cloud.js')).href+'?v='+v);await run(E,C)}finally{fs.rmSync(d,{recursive:true,force:true})}}
test('malformed or partial model reports cannot be marked verified',()=>load(async(E,C)=>{for(const obj of [{},{pos_ok:true,severity:'none'},{pos_ok:true,severity:'none',collocations:'bad',missing_senses:[]},{pos_ok:true,severity:'none',collocations:[{index:8,idiomatic:true}],missing_senses:[]}]){C.set(JSON.stringify(obj));assert.equal((await E.reviewTerm({term:'help',collocations:[]})).ok,false)}}));
test('valid review keeps reasons and candidate suggestions without changing source content',()=>load(async(E,C)=>{const entry={term:'help',senses:[{pos:'verb',def_zh:'帮助'}],collocations:[{pattern:'help someone',examples:[{en:'Please help the student.'}]}]};const before=JSON.stringify(entry);C.set(JSON.stringify({pos_ok:true,severity:'advisory',collocations:[{index:1,idiomatic:false,issue:'Check the example'}],missing_senses:[],reason:'Synthetic reason',suggestions:['Compare with the original source']}));const r=await E.reviewTerm(entry);assert.equal(r.ok,true);assert.deepEqual(r.suggestions,['Compare with the original source']);assert.equal(JSON.stringify(entry),before)}));


test('a concrete model issue returns the precise quarantine index without deleting good material',()=>load(async(E,C)=>{
 const entry={term:'help',senses:[{pos:'verb',def_zh:'帮助'}],collocations:[{pattern:'help someone'},{pattern:'help in a bad way'}]};
 C.set(JSON.stringify({pos_ok:true,severity:'advisory',collocations:[{index:1,idiomatic:true,issue:''},{index:2,idiomatic:false,issue:'Example has a grammar error'}],missing_senses:[]}));
 assert.deepEqual((await E.reviewTerm(entry)).quarantinedCollocations,[1]);
}));
test('noun plurals and a later verb sense are not mistaken for invented verb forms',()=>load(async(E)=>{
 assert.equal(E.validatePayload({senses:[{pos:'noun',def_zh:'杯子'}],collocations:[{examples:[{en:'The cups are on the table.'}]}]},'cup').ok,true);
 assert.equal(E.validatePayload({senses:[{pos:'noun',def_zh:'层'},{pos:'verb',def_zh:'分层'}],collocations:[{examples:[{en:'She layered the materials very carefully.'}]}]},'layer').ok,true);
}));

test('generation cannot erase an archaic label by normalizing it to a neutral register',()=>load(async(E)=>{
 const raw={lemma:'help',pos:['verb'],senses:[{pos:'verb',def_zh:'帮助'}],collocations:[
  {pattern:'help someone',register:'archaic',examples:[{en:'Please help someone with this task.'}]},
  {pattern:'help a student',register:'neutral',examples:[{en:'Please help a student with this task.'}]}
 ]};
 const r=E.validateEntry(raw,'help');assert.equal(r.data.collocations.length,1);assert.equal(r.data.collocations[0].pattern,'help a student');assert.ok(r.notes.length);
}));
