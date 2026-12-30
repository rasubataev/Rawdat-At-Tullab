/* Rawdat — offline interactive Arabic reading. Original demonstration, not a quotation from the textbook. */
(function(root){
  'use strict';
  const DATA = {
    'byy-p1-u1': {
      title: 'Знакомство', arabicTitle:'التَّعَارُفُ', source:'Учебный пример по лексике первой вахьды (не оригинал учебника).',
      sentences:[
        {t:[['أَنَا','я'],['مُهَنْدِسٌ','инженер']],end:'.',ru:'Я инженер.'},
        {t:[['هَذَا','это'],['صَدِيقِي','мой друг']],end:'.',ru:'Это мой друг.'},
        {t:[['هُوَ','он'],['مُدَرِّسٌ','преподаватель'],['مِنْ','из'],['بَاكِسْتَانَ','Пакистана']],end:'.',ru:'Он преподаватель из Пакистана.',p:{'0:1':'он преподаватель','1:2':'преподаватель из…','2:3':'из Пакистана','0:2':'он преподаватель из…','1:3':'преподаватель из Пакистана'}},
        {t:[['مَا','что / какой'],['اسْمُكَ','твоё имя']],end:'؟',ru:'Как тебя зовут?'},
        {t:[['اسْمِي','моё имя'],['عُمَرُ','Умар']],end:'.',ru:'Меня зовут Умар.'},
        {t:[['كَيْفَ','как'],['حَالُكَ','твои дела / состояние']],end:'؟',ru:'Как твои дела?'},
        {t:[['أَنَا','я'],['بِخَيْرٍ،','в порядке'],['الْحَمْدُ','хвала'],['لِلَّهِ','Аллаху']],end:'.',ru:'У меня всё хорошо, хвала Аллаху.',p:{'0:1':'у меня всё хорошо','1:2':'в порядке, хвала…','2:3':'хвала Аллаху','0:2':'у меня всё хорошо, хвала…','1:3':'в порядке, хвала Аллаху'}}
      ],
      note:'В именном предложении настоящее время обычно не требует глагола «быть»: أَنَا مُهَنْدِسٌ — «Я инженер». Окончание ـكَ означает «твой» при обращении к мужчине, а ـِي — «мой».'
    }
  };
  const doc = root.document;
  const $ = (s, el=doc) => el.querySelector(s);
  function node(tag, name, text){
    const e=doc.createElement(tag); if(name)e.className=name; if(text!=null)e.textContent=text; return e;
  }
  function button(label, cls, handler){
    const b=node('button',cls,label); b.type='button'; b.addEventListener('click',handler); return b;
  }
  const COLORS=[
    {label:'Жёлтая книга',color:'#D2A63A'},
    {label:'Зелёная книга',color:'#54AE74'},
    {label:'Синяя книга',color:'#559CDD'},
    {label:'Красная книга',color:'#D7686D'}
  ];
  function volumeLabel(part){
    const index=Math.max(0,Number(part.num)-1);
    return COLORS[Math.floor(index/2)]?.label+' · Том '+(index%2+1);
  }
  function renderVolumes(book,host,open,progress){
    host.replaceChildren();
    for(let i=0;i<COLORS.length;i++){
      const c=COLORS[i],group=node('section','reader-volume-group');
      group.style.setProperty('--volume-color',c.color);
      const h=node('div','reader-volume-heading');
      const badge=node('span','reader-volume-cover');badge.setAttribute('aria-hidden','true');
      h.append(badge,node('h2','',c.label));group.append(h);
      const grid=node('div','reader-volumes-grid');
      (book.parts||[]).slice(i*2,i*2+2).forEach((part,j)=>{
        const stats=progress(part),b=button('', 'reader-volume',()=>open(part.id));
        const title=node('strong','', 'Том '+(j+1));
        const small=node('small','', (part.units||[]).length+' вахьд');
        b.append(title,small);
        if(stats?.label)b.append(node('span','reader-volume-meta',stats.label));
        if(Number.isFinite(stats?.pct)){
          const meter=node('div','reader-volume-meter'),fill=node('i');
          fill.style.width=Math.max(0,Math.min(100,stats.pct))+'%';meter.append(fill);b.append(meter);
        }
        grid.append(b);
      });
      group.append(grid);host.append(group);
    }
  }
  function renderIndex(book, open){
    renderVolumes(book,$('#byy-reading-index'),open,p=>{
      const count=(p.units||[]).filter(u=>DATA[u.id]).length;
      return {label:count?count+' текст':'Тексты готовятся'};
    });
  }
  function renderUnits(part, open){
    const host=$('#byy-reading-units');host.replaceChildren();
    $('#byy-reading-units-title').textContent=volumeLabel(part);
    for(const unit of part.units||[]){
      const d=DATA[unit.id];
      const b=button('', 'reader-index-row',()=>{if(d)open(unit.id)});
      b.disabled=!d;
      const l=node('div','reader-index-label');l.append(node('strong','', 'Вахьда '+unit.num),node('small','',d?d.title+' · учебный пример':'Текст пока не добавлен'));
      const ar=node('span','reader-index-ar',d?.arabicTitle||unit.name||'');ar.lang='ar';ar.dir='rtl';
      b.append(l,ar,node('span','reader-chevron',d?'›':'·'));host.append(b);
    }
  }
  // Returns an exact curated full-sentence or subphrase translation, never a fabricated fluent translation.
  function lookup(data, lo, hi){
    const selected=[]; let cursor=0;
    for(const sentence of data.sentences){
      const start=Math.max(0,lo-cursor),end=Math.min(sentence.t.length-1,hi-cursor);
      if(start<=end&&start<sentence.t.length&&end>=0){
        const words=sentence.t.slice(start,end+1);
        let text,kind;
        if(start===0&&end===sentence.t.length-1){text=sentence.ru;kind='Предложение';}
        else if(start===end){text=words[0][1];kind='Слово';}
        else if(sentence.p?.[start+':'+end]){text=sentence.p[start+':'+end];kind='Фраза';}
        else {text=words.map(w=>w[1]).join(' · ');kind='Пословно';}
        selected.push({ar:words.map(w=>w[0]).join(' ')+(end===sentence.t.length-1?sentence.end:''),text,kind,full:start===0&&end===sentence.t.length-1});
      }
      cursor+=sentence.t.length;
    }
    if(!selected.length)return null;
    return {ar:selected.map(x=>x.ar).join(' '),text:selected.map(x=>x.text).join(' '),kind:selected.length===1?selected[0].kind:selected.every(x=>x.full)?'Предложения':'Выбранный фрагмент'};
  }
  let active=null, selectionTimer=0;
  function show(data,lo,hi){
    if(!active)return;
    const min=Math.min(lo,hi),max=Math.max(lo,hi),result=lookup(data,min,max);
    if(!result)return;
    active.tokens.forEach((t,index)=>{
      t.classList.toggle('reader-selected',index>=min&&index<=max);
      t.setAttribute('aria-pressed',String(index>=min&&index<=max));
    });
    active.kind.textContent=result.kind;
    active.ar.textContent=result.ar;active.ru.textContent=result.text;
    active.sentence.hidden=false;active.selected=[min,max];
  }
  function clearSelection(){
    if(!active)return;
    active.tokens.forEach(t=>{t.classList.remove('reader-selected');t.setAttribute('aria-pressed','false');});
    active.kind.textContent='Перевод';active.ar.textContent='';
    active.ru.textContent='Нажми на слово или выдели фразу.';
    active.sentence.hidden=true;active.selected=null;active.anchor=null;
  }
  function readingVisible(){return active&&active.host.isConnected&&!$('#s-byy-reader').classList.contains('hidden');}
  function selectToken(n){
    if(!readingVisible())return;
    if(active.mode==='range'){
      if(active.anchor==null){active.anchor=n;show(active.data,n,n);active.kind.textContent='Начало фразы';active.ru.textContent='Теперь нажми на последнее слово.';return;}
      show(active.data,active.anchor,n);active.anchor=null;
      active.mode='word';active.range.setAttribute('aria-pressed','false');return;
    }
    show(active.data,n,n);
  }
  function render(id){
    const d=DATA[id],host=$('#byy-reading-content');host.replaceChildren();
    if(!d){host.append(node('p','reader-index-hint','Текст пока не добавлен.'));active=null;return;}
    $('#byy-reader-title').textContent=d.title;
    const pane=node('div','reader-translation');
    const top=node('div','reader-translation-top'),kind=node('span','reader-status','Перевод');
    const close=button('Сбросить','reader-subtle',()=>{root.getSelection()?.removeAllRanges();clearSelection();});
    top.append(kind,close);
    const ar=node('div','reader-picked-ar','');ar.lang='ar';ar.dir='rtl';
    const ru=node('div','reader-picked-ru','Нажми на слово или выдели фразу.');ru.setAttribute('aria-live','polite');
    const controls=node('div','reader-tools');
    const range=button('Выделить фразу','reader-tool',()=>{
      if(!active)return;
      active.mode=active.mode==='range'?'word':'range';active.anchor=null;
      range.setAttribute('aria-pressed',String(active.mode==='range'));
      if(active.mode==='range'){clearSelection();active.ru.textContent='Нажми на первое, затем на последнее слово.';}
      else clearSelection();
    });range.setAttribute('aria-pressed','false');
    const sentence=button('Предложение','reader-tool',()=>{
      if(!active?.selected)return;
      const first=active.tokens[active.selected[0]],last=active.tokens[active.selected[1]];
      show(d,Number(first.dataset.start),Number(last.dataset.end));
    });sentence.hidden=true;
    controls.append(range,sentence);pane.append(top,ar,ru,controls);host.append(pane);
    const article=node('article','reader-article');
    const title=node('h2','reader-title-ar',d.arabicTitle);title.lang='ar';title.dir='rtl';article.append(title);
    const words=node('div','reader-arabic');words.lang='ar';words.dir='rtl';
    let index=0; const tokens=[];
    for(const sent of d.sentences){
      const start=index,end=index+sent.t.length-1;
      const line=node('p','reader-line');
      sent.t.forEach(([text],i)=>{
        if(i)line.append(doc.createTextNode(' '));
        const n=index++,span=node('span','reader-word',text);span.dataset.index=String(n);
        span.dataset.start=String(start);span.dataset.end=String(end);
        span.tabIndex=0;span.setAttribute('role','button');span.setAttribute('aria-pressed','false');
        span.addEventListener('click',()=>{
          const sel=root.getSelection();if(sel&&!sel.isCollapsed&&sel.toString().trim()&&words.contains(sel.anchorNode)&&words.contains(sel.focusNode))return;
          selectToken(n);
        });
        span.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();selectToken(n);}});
        tokens.push(span);line.append(span);
      });line.append(doc.createTextNode(sent.end));words.append(line);
    }
    article.append(words,node('small','reader-source',d.source));host.append(article);
    if(d.note){const note=node('aside','reader-note');note.append(node('h3','','Краткое объяснение'),node('p','',d.note));host.append(note);}
    active={host,data:d,words,tokens,kind,ar,ru,range,sentence,selected:null,anchor:null,mode:'word'};
  }
  if(doc)doc.addEventListener('selectionchange',()=>{
    clearTimeout(selectionTimer);
    selectionTimer=setTimeout(()=>{
      if(!readingVisible())return;
      const s=root.getSelection();if(!s||s.isCollapsed||!s.rangeCount||!s.toString().trim()||!active.words.contains(s.anchorNode)||!active.words.contains(s.focusNode))return;
      const r=s.getRangeAt(0),idx=[];
      active.tokens.forEach((token,i)=>{
        if(!r.intersectsNode(token))return;
        if(r.startContainer===token.firstChild&&r.startOffset===token.firstChild.length)return;
        if(r.endContainer===token.firstChild&&r.endOffset===0)return;
        idx.push(i);
      });
      if(idx.length){active.anchor=null;active.mode='word';active.range.setAttribute('aria-pressed','false');show(active.data,idx[0],idx[idx.length-1]);}
    },130);
  });
  root.RawdatReader={renderIndex,renderUnits,renderVolumes,volumeLabel,render,has:id=>!!DATA[id],lookup,data:DATA};
})(typeof window!=='undefined'?window:globalThis);
