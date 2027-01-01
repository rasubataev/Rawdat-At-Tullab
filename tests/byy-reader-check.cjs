/* Run: node tests/byy-reader-check.cjs */
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const root = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(root,f),'utf8');
const sandbox={window:{}};vm.createContext(sandbox);
const run=f=>vm.runInContext(read(f),sandbox,{filename:f});
run('byy-reading-manifest.js');
const manifest=sandbox.window.RAWDAT_BYY_MANIFEST;
for(const file of new Set(Object.values(manifest).map(m=>m.file.split('?')[0])))run(file);
run('ajur-reading.js');run('byy-reader.js');
const reader=sandbox.window.RawdatReader;
let texts=0,segments=0,words=0;
for(const [id,meta] of Object.entries(manifest)){
  const d=reader.data[id];
  assert.ok(d&&!d.lazy,id);
  assert.equal(d.texts.length,meta.textCount,id);
  assert.equal(d.original,true,id);
  for(const t of d.texts){
    assert.ok(t.title&&t.arabicTitle,id);
    assert.ok(t.pdfPage&&t.printPage||t.page,id);
    assert.ok(t.sentences.length,id);
    texts++;
    for(const sentence of t.sentences){
      assert.ok(sentence.ru.trim()&&sentence.t.length,id);
      if(sentence.speaker)assert.ok(t.speakers?.[sentence.speaker],id);
      assert.equal(reader.lookup({sentences:[sentence]},0,sentence.t.length-1).text,sentence.ru,id);
      for(const [ar,ru] of sentence.t){assert.ok(ar.trim()&&ru.trim(),id);words++;}
      for(const [key,range] of Object.entries(sentence.tap||{})){
        assert.ok(+key>=0&&+key<sentence.t.length&&range[0]>=0&&range[0]<=range[1]&&range[1]<sentence.t.length,id);
      }
      for(const key of Object.keys(sentence.p||{})){
        const [start,end]=key.split(':').map(Number);
        assert.ok(start>=0&&start<=end&&end<sentence.t.length,id);
      }
      segments++;
    }
  }
}
assert.equal(Object.keys(reader.data).filter(k=>k.startsWith('ajur-')).length,26);
assert.ok(read('app.js').includes("const cur = $$('.screen').find"),'navigation regression');
assert.ok(!read('byy-reader.js').includes('не оригинал учебника'),'generated demo still present');
assert.ok(read('byy-reader.js').includes("section.arabicTitle||''"),'original headings missing from lesson cards');
assert.ok(read('byy-reader.js').includes('renderSectionChoices(unit,details,open)'),'explicit hiwar list missing');
assert.ok(read('byy-reader.js').includes('const note=ajur&&d.note'),'BYY sharh still active');
assert.ok(read('app.js').includes("case 's-byy-menu': RawdatReader.renderCatalogue"),'catalogue route missing');
assert.ok(read('app.js').includes("case 's-byy-reading-units': renderByyUnits()"),'unified words/reading route missing');
const index=read('index.html');
assert.ok(index.includes('id="byy-catalogue"')&&index.includes('id="byy-mode-tabs"'),'catalogue or switch missing');
assert.ok(index.indexOf('byy-reading-manifest.js')>=0&&index.indexOf('byy-reading-manifest.js')<index.indexOf('byy-reader.js'),'script order');
const sw=read('sw.js');
for(const m of Object.values(manifest))assert.ok(sw.includes(m.file),'offline file missing');
console.log({units:Object.keys(manifest).length,texts,segments,words,ajurrumiyya:26});
