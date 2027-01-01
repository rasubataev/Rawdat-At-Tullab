/* Run: node tests/byy-context-check.cjs */
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.join(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const app=read('app.js'),start=app.indexOf('const BOOKS = ['),end=app.indexOf('\n];',start)+3;
const initial=vm.runInNewContext(app.slice(start,end)+';BOOKS;',{});
const window={};
for(const f of ['word-vowels.js','word-relations.js','verb-pairs.js','byy-verified-vocab.js','byy-context-vocab.js'])vm.runInNewContext(read(f),{window},{filename:f});
const context=window.RAWDAT_BYY_CONTEXT;
const runtimeStart=app.indexOf('function rawPair('),runtimeEnd=app.indexOf('function loadState()',runtimeStart);
function api(ctx){
 const win={...window,RAWDAT_BYY_CONTEXT:ctx};
 return vm.runInNewContext('const BOOKS='+JSON.stringify(initial)+';\nfunction now(){return 1234567;}\nlet STATE={cards:{},decks:{}};\n'+app.slice(runtimeStart,runtimeEnd)+'\n({BOOKS,keyOf,vocabDisplay,migrateState,legacyVocabKey,retiredVocabCard,setState:x=>STATE=x,verifiedVocabInfo,numberPairCard,NUMBER_BY_ID,NUMBER_REPLACE,NUMBER_SHARED});',{window:win});
}
const old=api({translations:[],groups:[]}),fresh=api(context);
const units=a=>a.BOOKS.find(b=>b.id==='byy').parts.flatMap(p=>p.units);
const before=units(old),after=units(fresh),total=us=>us.reduce((n,u)=>n+u.words.length,0);
assert.equal(before.length,64);assert.equal(after.length,64);
assert.equal(total(before),3263);
assert.equal(total(after),total(before)-context.groups.reduce((n,g)=>n+g.members.length-1,0));
assert.equal(fresh.NUMBER_BY_ID.size,context.groups.length);
for(const patch of context.translations){
 const u=before.find(x=>x.id===patch.unit);
 assert.ok(u?.words.some(w=>w[0]===patch.ar&&w[1]===patch.ru),'stale patch '+patch.unit+patch.ar);
 const a=after.find(x=>x.id===patch.unit);
 assert.ok(a.words.some(w=>w[0]===(patch.newAr||patch.ar)&&w[1]===patch.newRu)||context.groups.some(g=>g.unit===patch.unit&&g.members.some(w=>w[0]===patch.ar&&w[1]===patch.ru)&&[...fresh.NUMBER_BY_ID.values()].some(v=>v.word[0].includes(patch.ar)&&v.word[1].includes(patch.newRu))),'unapplied patch '+patch.ar);
}
for(const g of context.groups){
 const b=before.find(x=>x.id===g.unit),a=after.find(x=>x.id===g.unit);
 const sourceIndices=g.members.map(w=>b.words.findIndex(v=>JSON.stringify(v)===JSON.stringify(w)));
 assert.ok(sourceIndices.every(i=>i>=0),'stale merge '+g.unit);
 const found=a.words.find(w=>w[0]===g.ar);assert.ok(found,'missing merge '+g.ar);
 assert.ok(fresh.numberPairCard(...found),'missing label '+g.ar);
 assert.equal(fresh.vocabDisplay(...found),g.ar);
 for(const w of g.members)assert.equal(fresh.keyOf(...w),fresh.keyOf(...found),'legacy pair mapping '+w[0]);
}
// Re-run legacy progress migration from both pre-v22 inputs and v22 cards.
for(const previousUnits of [initial.find(b=>b.id==='byy').parts.flatMap(p=>p.units),before]){
 const previous={version:4,cards:{},decks:{},totals:{reviewed:500},settings:{theme:'dark'}};
 for(const unit of previousUnits)for(const [ar,ru] of unit.words){
 const id=previousUnits===before?old.keyOf(ar,ru):old.legacyVocabKey(ar,ru);
 previous.cards[id]={id,ar,ru,flags:{learned:true,fav:true,hard:false},due:10000000,reps:5,interval:7,ease:2.4,last:500000,lapses:1};
 }
 const moved=fresh.migrateState(previous);
 for(const [id,c] of Object.entries(previous.cards)){
 const target=fresh.keyOf(c.ar,c.ru),next=moved.cards[target];
 assert.ok(next,'missing history '+id);assert.equal(next.reps,5,id);assert.equal(next.due,10000000,id);assert.equal(next.flags.fav,true,id);
 }
 const twice=fresh.migrateState(moved);
 assert.deepEqual(JSON.parse(JSON.stringify(twice.cards)),JSON.parse(JSON.stringify(moved.cards)));
}
const html=read('index.html'),sw=read('sw.js');
assert.ok(html.indexOf('byy-context-vocab.js?v=23')<html.indexOf('app.js?v=23'));
assert.ok(html.includes('fc-form-label'));assert.ok(sw.includes('byy-context-vocab.js?v=23'));
console.log({units:after.length,sourceRows:total(before),cardRows:total(after),pairs:context.groups.length,contextTranslations:context.translations.length});
