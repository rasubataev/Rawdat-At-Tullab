/* Run: node tests/byy-vocab-check.cjs */
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.join(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const app=read('app.js'),start=app.indexOf('const BOOKS = ['),end=app.indexOf('\n];',start)+3;
const initial=vm.runInNewContext(app.slice(start,end)+';BOOKS;',{});
const raw=initial.find(b=>b.id==='byy');
const window={};
for(const f of ['word-vowels.js','word-relations.js','verb-pairs.js','byy-verified-vocab.js'])vm.runInNewContext(read(f),{window},{filename:f});
const runtimeStart=app.indexOf('function rawPair('),runtimeEnd=app.indexOf('function loadState()',runtimeStart);
const api=vm.runInNewContext('const BOOKS='+JSON.stringify(initial)+';\nfunction now(){return 1234567;}\nlet STATE={cards:{},decks:{}};\n'+app.slice(runtimeStart,runtimeEnd)+'\n({BOOKS,keyOf,vocabDisplay,migrateState,legacyVocabKey,retiredVocabCard,setState:x=>STATE=x,verifiedVocabInfo,RETIRED_VOCAB_IDS});',{window});
const data=window.RAWDAT_VERIFIED_VOCAB;
assert.equal(Object.keys(data).length,56);
let total=0;
for(const part of api.BOOKS.find(b=>b.id==='byy').parts)for(const unit of part.units){
 const table=data[unit.id];
 if(!table){assert.ok(part.id==='byy-p4','unexpected unaudited unit '+unit.id);continue;}
 assert.equal(JSON.stringify(unit.words),JSON.stringify(table.words.map(w=>w.slice(0,2))),unit.id+' order');
 for(const [ar,ru,id,olds] of table.words){
  assert.ok(ar.trim()&&ru.trim(),unit.id);
  assert.equal(api.vocabDisplay(ar,ru),ar,unit.id+' display');
  assert.equal(api.keyOf(ar,ru),id,unit.id+' key');
  for(const [oa,or] of olds)assert.equal(api.keyOf(oa,or),id,'legacy alias '+oa);
  total++;
 }
}
assert.equal(total,2805);
const previous={version:4,cards:{},decks:{},totals:{reviewed:500},days:{},settings:{theme:'dark'}};
for(const part of raw.parts)for(const unit of part.units)for(const [ar,ru] of unit.words){
 const id=api.legacyVocabKey(ar,ru);
 previous.cards[id]={id,ar,ru,flags:{learned:true,fav:true,hard:false},due:10000000,reps:5,interval:7,ease:2.4,last:500000,lapses:1};
}
const migrated=api.migrateState(previous);api.setState(migrated);
for(const [id,c] of Object.entries(previous.cards)){
 const target=api.keyOf(c.ar,c.ru),next=migrated.cards[target];
 assert.ok(next,'missing progress '+id);
 assert.equal(next.reps,5,id);assert.equal(next.due,10000000,id);assert.equal(next.flags.fav,true,id);
}
const twice=api.migrateState(migrated);
for(const [id,c] of Object.entries(migrated.cards))assert.equal(JSON.stringify(twice.cards[id]),JSON.stringify(c),'non-idempotent '+id);
const unit=api.BOOKS.find(b=>b.id==='byy').parts[6].units[0];
assert.ok(unit.words[0][0].includes('إِجْمَاعٌ'),'red original unit order incorrect');
const html=read('index.html'),sw=read('sw.js');
const i=html.indexOf('byy-verified-vocab.js'),j=html.indexOf('app.js?v=');
assert.ok(i>=0&&i<j,'vocab script must load before app');
assert.ok(sw.includes('byy-verified-vocab.js?v=23'),'vocab missing from offline cache');
const retired=Object.values(migrated.cards).filter(c=>api.retiredVocabCard(c)).length;
console.log({units:56,words:total,oldProgress:Object.keys(previous.cards).length,active:Object.keys(migrated.cards).length-retired,retired,archived:Object.keys(migrated.vocabLegacy||{}).length});
