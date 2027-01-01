/* Rawdat — offline interactive reading. BYY demo is original; Ajurrumiyya data comes from the user's PDF. */
(function(root){
  'use strict';
  const DATA = {
  "byy-p1-u1": {
    "title": "Знакомство",
    "arabicTitle": "التَّعَارُفُ",
    "format": "dialogue",
    "source": "Учебный диалог по лексике первой вахьды (не оригинал учебника).",
    "speakers": {
      "ahmad": {
        "ar": "أَحْمَدُ",
        "ru": "Ахмад"
      },
      "umar": {
        "ar": "عُمَرُ",
        "ru": "Умар"
      }
    },
    "sentences": [
      {
        "speaker": "ahmad",
        "t": [
          [
            "السَّلَامُ",
            "мир"
          ],
          [
            "عَلَيْكُمْ",
            "вам"
          ]
        ],
        "end": ".",
        "ru": "Мир вам!",
        "tap": {
          "0": [
            0,
            1
          ],
          "1": [
            0,
            1
          ]
        }
      },
      {
        "speaker": "umar",
        "t": [
          [
            "وَعَلَيْكُمُ",
            "и вам"
          ],
          [
            "السَّلَامُ",
            "мир"
          ]
        ],
        "end": ".",
        "ru": "И вам мир!",
        "tap": {
          "0": [
            0,
            1
          ],
          "1": [
            0,
            1
          ]
        }
      },
      {
        "speaker": "ahmad",
        "t": [
          [
            "مَا",
            "что / какой"
          ],
          [
            "اسْمُكَ",
            "твоё имя"
          ]
        ],
        "end": "؟",
        "ru": "Как тебя зовут?"
      },
      {
        "speaker": "umar",
        "t": [
          [
            "اسْمِي",
            "моё имя"
          ],
          [
            "عُمَرُ",
            "Умар"
          ]
        ],
        "end": ".",
        "ru": "Меня зовут Умар."
      },
      {
        "speaker": "ahmad",
        "t": [
          [
            "مِنْ",
            "из"
          ],
          [
            "أَيْنَ",
            "где"
          ],
          [
            "أَنْتَ",
            "ты"
          ]
        ],
        "end": "؟",
        "ru": "Откуда ты?",
        "p": {
          "0:1": "откуда",
          "1:2": "где ты"
        }
      },
      {
        "speaker": "umar",
        "t": [
          [
            "أَنَا",
            "я"
          ],
          [
            "مِنْ",
            "из"
          ],
          [
            "بَاكِسْتَانَ",
            "Пакистана"
          ]
        ],
        "end": ".",
        "ru": "Я из Пакистана.",
        "p": {
          "1:2": "из Пакистана",
          "0:1": "я из…"
        }
      },
      {
        "speaker": "ahmad",
        "t": [
          [
            "هَلْ",
            "ли? (вопросительная частица)"
          ],
          [
            "أَنْتَ",
            "ты"
          ],
          [
            "مُهَنْدِسٌ",
            "инженер"
          ]
        ],
        "end": "؟",
        "ru": "Ты инженер?",
        "p": {
          "0:1": "ты ли…?",
          "1:2": "ты инженер"
        }
      },
      {
        "speaker": "umar",
        "t": [
          [
            "نَعَمْ،",
            "да"
          ],
          [
            "أَنَا",
            "я"
          ],
          [
            "مُهَنْدِسٌ",
            "инженер"
          ]
        ],
        "end": ".",
        "ru": "Да, я инженер.",
        "p": {
          "1:2": "я инженер",
          "0:1": "да, я…"
        }
      },
      {
        "speaker": "ahmad",
        "t": [
          [
            "كَيْفَ",
            "как"
          ],
          [
            "حَالُكَ",
            "твои дела / состояние"
          ]
        ],
        "end": "؟",
        "ru": "Как твои дела?"
      },
      {
        "speaker": "umar",
        "t": [
          [
            "أَنَا",
            "я"
          ],
          [
            "بِخَيْرٍ،",
            "в порядке"
          ],
          [
            "الْحَمْدُ",
            "хвала"
          ],
          [
            "لِلَّهِ",
            "Аллаху"
          ]
        ],
        "end": ".",
        "ru": "У меня всё хорошо, хвала Аллаху.",
        "p": {
          "0:1": "у меня всё хорошо",
          "1:2": "в порядке, хвала…",
          "2:3": "хвала Аллаху",
          "0:2": "у меня всё хорошо, хвала…",
          "1:3": "в порядке, хвала Аллаху"
        },
        "tap": {
          "2": [
            2,
            3
          ],
          "3": [
            2,
            3
          ]
        }
      },
      {
        "speaker": "ahmad",
        "t": [
          [
            "مَعَ",
            "с"
          ],
          [
            "السَّلَامَةِ",
            "благополучием / безопасностью"
          ]
        ],
        "end": ".",
        "ru": "До свидания!",
        "tap": {
          "0": [
            0,
            1
          ],
          "1": [
            0,
            1
          ]
        }
      },
      {
        "speaker": "umar",
        "t": [
          [
            "مَعَ",
            "с"
          ],
          [
            "السَّلَامَةِ",
            "благополучием / безопасностью"
          ]
        ],
        "end": ".",
        "ru": "До свидания!",
        "tap": {
          "0": [
            0,
            1
          ],
          "1": [
            0,
            1
          ]
        }
      }
    ],
    "note": "При знакомстве مَا اسْمُكَ؟ означает «Как тебя зовут?», مِنْ أَيْنَ أَنْتَ؟ — «Откуда ты?». В именном предложении настоящее время обычно не требует глагола «быть»: أَنَا مُهَنْدِسٌ — «Я инженер». Суффикс ـكَ означает «твой» при обращении к мужчине, а ـِي — «мой»."
  }
};
  const originals=root.RAWDAT_BYY_READING||{};
  function normalizeOriginal(unit){
    const ts=Array.isArray(unit.texts)?unit.texts:Array.isArray(unit.sections)?unit.sections:null;
    if(!ts?.length)return unit;
    return {...unit,texts:ts.filter(t=>Array.isArray(t.sentences)&&t.sentences.length).map((t,index)=>({
      ...t,id:t.id||unit.id+'-text-'+(index+1),title:t.title||('Текст '+(index+1)),arabicTitle:t.arabicTitle||unit.arabicTitle,
      format:t.format||(t.speakers?'dialogue':'prose'),speakers:t.speakers||unit.speakers||{}, source:t.source||unit.source
    }))};
  }
  const manifest=root.RAWDAT_BYY_MANIFEST||{};
  for(const [id,meta] of Object.entries(manifest))DATA[id]={...meta,id,original:true,lazy:true};
  for(const [id,unit] of Object.entries(originals)){
    const d=normalizeOriginal(unit); if(d.texts?.length||d.sentences?.length)DATA[id]={...d,original:true,lazy:false};
  }
  Object.assign(DATA, root.RAWDAT_AJUR_READING || {});
  const doc = root.document;
  const loads=new Map();
  function loadUnit(id){
    if(!DATA[id]?.lazy)return Promise.resolve(DATA[id]);
    const file=manifest[id]?.file;
    if(!/^byy-reading-p[1-8]\.js\?v=\d+$/.test(file||''))return Promise.reject(new Error('Invalid text file'));
    if(!loads.has(file)){
      loads.set(file,new Promise((resolve,reject)=>{
        const script=doc.createElement('script');script.src=file;script.async=true;
        script.onload=()=>{
          for(const [key,unit] of Object.entries(root.RAWDAT_BYY_READING||{})){
            const d=normalizeOriginal(unit);
            if(d.texts?.length||d.sentences?.length){DATA[key]={...d,original:true,lazy:false};addGlosses(DATA[key]);}
          }
          if(DATA[id]?.lazy){script.remove();loads.delete(file);reject(new Error('Text missing'));}else resolve();
        };
        script.onerror=()=>{script.remove();loads.delete(file);reject(new Error('Could not load reading'));};
        doc.head.append(script);
      }));
    }
    return loads.get(file).then(()=>{if(DATA[id]?.lazy)throw new Error('Text missing');return DATA[id];});
  }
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
  function countTexts(n){return n+' '+(n%100>=11&&n%100<=14?'текстов':n%10===1?'текст':n%10>=2&&n%10<=4?'текста':'текстов');}
  function renderIndex(book, open){
    renderVolumes(book,$('#byy-reading-index'),open,p=>{
      const count=(p.units||[]).filter(u=>DATA[u.id]).length;
      const originalCount=(p.units||[]).filter(u=>DATA[u.id]?.original===true&&DATA[u.id]?.complete!==false).length;
      return {label:originalCount?originalCount+' из '+(p.units||[]).length+' вахьд':count?'Учебный пример':Number(p.num)===4?'Пока нет текстов':'Тексты готовятся'};
    });
  }
  function renderUnits(part, open){
    const host=$('#byy-reading-units');host.replaceChildren();
    $('#byy-reading-units-title').textContent=volumeLabel(part);
    for(const unit of part.units||[]){
      const d=DATA[unit.id];
      const b=button('', 'reader-index-row',()=>{if(d)open(unit.id)});
      b.disabled=!d;
      const l=node('div','reader-index-label');l.append(node('strong','', 'Вахьда '+(d?.originalUnit||unit.num+(Number(part.num)%2===0&&unit.num<=8?8:0))),node('small','',d?d.title+' · '+(d.original?countTexts(d.texts?.length||d.textCount||1)+(d.complete===false?' · добавляется':''):'учебный пример'):'Текст пока не добавлен'));
      const ar=node('span','reader-index-ar',d?.arabicTitle||unit.name||'');ar.lang='ar';ar.dir='rtl';
      b.append(l,ar,node('span','reader-chevron',d?'›':'·'));host.append(b);
    }
  }
  // Context-specific glosses are preferred. A repeated exact vocalized form
  // is a fallback only if all annotated occurrences agree.
  const glosses=new Map();
  function addGlosses(d){
    for(const section of d.texts?.length?d.texts:[d])for(const sentence of section.sentences||[])for(const [ar,ru] of sentence.t||[]){
      if(!ru)continue;
      const k=ar.normalize('NFC').replace(/[،؛؟.!:()]/g,'');
      if(!glosses.has(k))glosses.set(k,new Set());glosses.get(k).add(ru);
    }
  }
  for(const d of Object.values(DATA))addGlosses(d);
  function exactGloss(word){
    if(word[1])return word[1];
    const g=glosses.get(word[0].normalize('NFC').replace(/[،؛؟.!:()]/g,''));
    return g?.size===1?[...g][0]:null;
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
        else if(start===end){text=exactGloss(words[0]);kind='Слово';if(!text){text=sentence.ru;kind='Перевод предложения (контекст)';}}
        else if(sentence.p?.[start+':'+end]){text=sentence.p[start+':'+end];kind='Фраза';}
        else if(words.every(w=>exactGloss(w))){text=words.map(exactGloss).join(' · ');kind='Пословно';}
        else{text=sentence.ru;kind='Перевод предложения (контекст)';}
        selected.push({ar:words.map(w=>w[0]).join(' ')+(end===sentence.t.length-1?sentence.end:''),text,kind,full:start===0&&end===sentence.t.length-1});
      }
      cursor+=sentence.t.length;
    }
    if(!selected.length)return null;
    return {ar:selected.map(x=>x.ar).join(' '),text:selected.map(x=>x.text).join(' '),kind:selected.length===1?selected[0].kind:selected.some(x=>x.kind.includes('контекст'))?'Перевод в контексте':selected.every(x=>x.full)?'Предложения':'Выбранный фрагмент'};
  }

  // Reader settings are independent of the application's theme.
  const normalize = s => String(s||'').normalize('NFC').replace(/[\u064B-\u0652\u0670\u0640]/g,'').replace(/[إأآٱ]/g,'ا');
  let active=null, selectionTimer=0, popup=null, renderGeneration=0;
  function pref(k, fallback){
    try{return root.localStorage?.getItem('rawdat.reader.'+k)||fallback}catch(e){return fallback}
  }
  function save(k,value){try{root.localStorage?.setItem('rawdat.reader.'+k,String(value))}catch(e){}}
  function closePopup(){
    if(popup){popup.remove();popup=null;}
    if(active) {
      active.tokens.forEach(t=>{t.classList.remove('reader-selected');t.setAttribute('aria-pressed','false');});
      active.selected=null;active.anchor=null;
    }
  }
  function leave(){
    renderGeneration++;clearTimeout(selectionTimer);closePopup();active=null;
  }
  function visible(){return active&&active.host.isConnected&&!$('#s-byy-reader').classList.contains('hidden');}
  function positionPopup(){
    if(!visible()||!popup||!active.selected)return;
    const rects=active.tokens.slice(active.selected[0],active.selected[1]+1).map(t=>t.getBoundingClientRect());
    const topbar=$('#s-byy-reader .topbar')?.getBoundingClientRect();
    const nav=$('.reader-book-footer')?.getBoundingClientRect();
    const vv=root.visualViewport, left=vv?.offsetLeft||0, top=vv?.offsetTop||0;
    const width=vv?.width||root.innerWidth,height=vv?.height||root.innerHeight;
    const minY=Math.max(top+8,topbar?.bottom||0),maxY=Math.min(top+height-10,nav?.top||top+height);
    const visibleRects=rects.filter(r=>r.bottom>minY&&r.top<maxY);
    if(!visibleRects.length){popup.hidden=true;return;}
    popup.hidden=false;
    const lineTop=Math.min(...visibleRects.map(r=>r.top));
    const firstLine=visibleRects.filter(r=>Math.abs(r.top-lineTop)<5);
    const x=(Math.min(...firstLine.map(r=>r.left))+Math.max(...firstLine.map(r=>r.right)))/2;
    const w=popup.offsetWidth,h=popup.offsetHeight,pad=12,gap=10;
    const px=Math.max(left+pad,Math.min(x-w/2,left+width-w-pad));
    let py=lineTop-gap-h,below=false;
    if(py<minY){py=Math.max(lineTop+firstLine[0].height+gap,minY);below=true;}
    py=Math.min(py,Math.max(minY,maxY-h-6));
    popup.style.left=px+'px';popup.style.top=py+'px';
    popup.style.setProperty('--pointer-x',Math.max(14,Math.min(w-14,x-px))+'px');
    popup.classList.toggle('reader-pop-below',below);
  }
  function show(data,lo,hi){
    if(!visible())return;
    const min=Math.min(lo,hi),max=Math.max(lo,hi),result=lookup(data,min,max);
    if(!result)return;
    // Keep the new highlight, discard only the old bubble.
    if(popup)popup.remove();
    active.tokens.forEach((t,index)=>{
      t.classList.toggle('reader-selected',index>=min&&index<=max);
      t.setAttribute('aria-pressed',String(index>=min&&index<=max));
    });
    active.selected=[min,max];
    popup=node('div','reader-word-pop');popup.setAttribute('role','status');
    popup.dataset.readerNight=active.screen.dataset.readerNight;
    const tr=node('span','reader-popup-translation',result.text);
    popup.append(tr);
    if(result.kind==='Пословно'||result.kind==='Выбранный фрагмент'||result.kind.includes('контекст'))popup.append(node('small','reader-popup-label',result.kind));
    if(min===max){
      // Two tiny actions, not a second large panel: extend selection or translate the sentence.
      const first=active.tokens[min], a=Number(first.dataset.start),b=Number(first.dataset.end);
      if(a!==b) {
        const actions=node('div','reader-popup-actions');
        const extend=button('Выделить до…','reader-popup-action',()=>{
          closePopup();active.mode='range';active.anchor=min;
          active.tokens[min].classList.add('reader-selected');active.range.setAttribute('aria-pressed','true');
          active.range.textContent='Выбери последнее слово';
        });
        const expand=button('Предложение','reader-popup-action',()=>show(data,a,b));
        expand.setAttribute('aria-label','Перевести предложение целиком');actions.append(extend,expand);popup.append(actions);
      }
    }
    doc.body.append(popup);positionPopup();
  }
  function selectToken(n){
    if(!visible())return;
    if(active.mode==='range'){
      if(active.anchor==null){
        active.anchor=n;active.tokens[n].classList.add('reader-selected');
        active.range.textContent='Выбери последнее слово';
        return;
      }
      const from=active.anchor;active.anchor=null;active.mode='word';
      active.range.textContent='Выделить фразу';active.range.setAttribute('aria-pressed','false');show(active.data,from,n);return;
    }
    // A phrase established in the source can be translated as a unit.
    const token=active.tokens[n],start=Number(token.dataset.start);
    const sentence=active.data.sentences[Number(token.dataset.sentence)];
    const tap=sentence.tap?.[n-start];
    if(tap)show(active.data,start+tap[0],start+tap[1]);else show(active.data,n,n);
  }
  function setNight(screen,night){
    screen.dataset.readerNight=night?'true':'false';save('night',night?'1':'0');
    if(popup)popup.dataset.readerNight=screen.dataset.readerNight;
    const b=$('#reader-theme-toggle');if(b){b.textContent=night?'☀':'☾';b.setAttribute('aria-label',night?'Светлая страница':'Тёмная страница');}
  }
  function applySize(screen,size){
    screen.style.setProperty('--reader-font-size',size+'px');save('size',size);
  }
  let pendingSection=null;
  function render(id,opts={},textIndex){
    if(textIndex==null&&pendingSection?.id===id)textIndex=pendingSection.index;
    pendingSection=null;
    leave();
    const generation=renderGeneration;
    const unit=DATA[id],host=$('#byy-reading-content'),screen=$('#s-byy-reader');host.replaceChildren();
    if(!unit){host.append(node('p','reader-index-hint','Текст пока не добавлен.'));return;}
    if(unit.lazy){
      $('#byy-reader-title').textContent='Байна йадайк';
      $('#byy-reader-subtitle').textContent=unit.title;
      host.append(node('p','reader-index-hint','Загружаем оригинальный текст…'));
      loadUnit(id).then(()=>{if(renderGeneration===generation)render(id,opts,textIndex);}).catch(()=>{
        if(renderGeneration!==generation)return;
        host.replaceChildren(node('p','reader-index-hint','Не удалось загрузить текст. Проверьте подключение.'),button('Повторить','reader-page-pill',()=>render(id,opts,textIndex)));
      });return;
    }
    const sections=unit.texts?.length?unit.texts:[unit];
    const sectionIndex=Math.max(0,Math.min(sections.length-1,Number(textIndex)||0));
    const d=sections[sectionIndex];
    const readSection=i=>{render(id,opts,i);root.scrollTo?.({top:0,behavior:'instant'});};
    const ajur=id.startsWith('ajur-');
    $('#byy-reader-title').textContent=ajur?'Аль-Аджрумия':'Байна йадайк';
    const sub=$('#byy-reader-subtitle');if(sub)sub.textContent=sections.length>1?unit.title+' · '+(sectionIndex+1)+'/'+sections.length:d.title;
    if(!$('#reader-amiri-font')) {const link=node('link');link.id='reader-amiri-font';link.rel='stylesheet';link.href='fonts/amiri.css';doc.head.append(link);}
    setNight(screen,pref('night','0')==='1');
    applySize(screen,Math.max(23,Math.min(40,Number(pref('size','28'))||28)));
    const font=$('#reader-font-toggle');if(font)font.onclick=()=>{
      let v=Number(pref('size','28'));applySize(screen,v>=37?24:v+4);positionPopup();
    };
    const theme=$('#reader-theme-toggle');if(theme)theme.onclick=()=>setNight(screen,screen.dataset.readerNight!=='true');
    const search=$('#reader-search-toggle');if(search)search.onclick=()=>{const f=$('#reader-search-box');f.hidden=!f.hidden;if(!f.hidden)f.querySelector('input').focus();};
    const keys=Object.keys(DATA).filter(k=>ajur?k.startsWith('ajur-'):k.startsWith('byy-')).sort((a,b)=>a.localeCompare(b,undefined,{numeric:true}));
    const at=keys.indexOf(id);
    const article=node('article','reader-article');
    const pageHead=node('div','reader-page-heading'); pageHead.append(node('span','reader-page-number',String(d.printPage||d.page||at+1)),node('span','reader-page-rule'),node('span','reader-page-label',d.arabicTitle));article.append(pageHead);
    if(sections.length>1){
      const sectionNav=node('nav','reader-section-nav');sectionNav.setAttribute('aria-label','Тексты вахьды');
      const select=node('select','reader-section-select');select.setAttribute('aria-label','Выбрать текст вахьды');
      sections.forEach((section,i)=>{const option=node('option','',(i+1)+'. '+section.title);option.value=String(i);option.selected=i===sectionIndex;select.append(option);});
      select.addEventListener('change',()=>readSection(Number(select.value)));sectionNav.append(select);article.append(sectionNav);
    }
    const title=node('h2','reader-title-ar',d.arabicTitle);title.lang='ar';title.dir='rtl';article.append(title);
    if(d.basmala){const bs=node('div','reader-basmala','بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ');bs.dir='rtl';bs.lang='ar';article.append(bs);}
    const words=node('div','reader-arabic');words.lang='ar';words.dir='rtl';
    let index=0,para=null;const tokens=[];
    d.sentences.forEach((sent,si)=>{
      const speaker=d.speakers?.[sent.speaker]||null;
      if(speaker){
        const turn=node('div','reader-dialogue-turn');turn.dataset.speaker=sent.speaker;
        const name=node('div','reader-dialogue-speaker',speaker.ar+':');name.lang='ar';name.dir='rtl';name.setAttribute('aria-label',speaker.ru||speaker.ar);
        para=node('p','reader-line reader-dialogue-line');turn.append(name,para);words.append(turn);
      }else if(!para||sent.paragraph===true){
        para=node('p','reader-line');words.append(para);
      }else para.append(doc.createTextNode(' '));
      const start=index,end=index+sent.t.length-1;
      sent.t.forEach(([text],i)=>{
        if(i)para.append(doc.createTextNode(' '));
        const n=index++,span=node('span','reader-word',text);span.dataset.index=String(n);
        span.dataset.start=String(start);span.dataset.end=String(end);span.dataset.sentence=String(si);
        span.tabIndex=0;span.setAttribute('role','button');span.setAttribute('aria-pressed','false');
        span.addEventListener('click',()=>{
          const sel=root.getSelection();if(sel&&!sel.isCollapsed&&sel.toString().trim()&&words.contains(sel.anchorNode)&&words.contains(sel.focusNode))return;
          selectToken(n);
        });
        span.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();selectToken(n);}});
        tokens.push(span);para.append(span);
      });para.append(doc.createTextNode(sent.end||''));
    });
    article.append(words);
    const toolRow=node('div','reader-page-actions');
    const range=button('Выделить фразу','reader-page-pill',()=>{
      if(!active)return;
      closePopup();active.mode=active.mode==='range'?'word':'range';
      range.setAttribute('aria-pressed',String(active.mode==='range'));
      range.textContent=active.mode==='range'?'Выбери первое слово':'Выделить фразу';
    });range.setAttribute('aria-pressed','false');toolRow.append(range);
    const note=d.note?node('details','reader-note'):null;
    if(note){
      const summary=node('summary','reader-page-pill','Шарх');const body=node('p','',d.note);
      note.append(summary,body);toolRow.prepend(note);
    }
    article.append(toolRow);
    const translation=node('details','reader-full-translation');
    translation.append(node('summary','reader-page-pill',ajur?'Перевод главы':'Перевод текста'));
    const translationBody=node('div','reader-full-translation-body');
    for(const sentence of d.sentences){
      const p=node('p','');const speaker=d.speakers?.[sentence.speaker]||null;
      if(speaker){p.append(node('strong','reader-translation-speaker',(speaker.ru||speaker.ar)+': '),doc.createTextNode(sentence.ru));}else p.textContent=sentence.ru;
      translationBody.append(p);
    }translation.append(translationBody);
    article.append(translation);
    if(opts.lesson)article.append(button('Урок и упражнения','reader-page-pill reader-classic',()=>opts.lesson(id)));
    article.append(node('small','reader-source',[d.source,d.printPage||d.page?'Стр. '+(d.printPage||d.page):'',d.pdfPage?'PDF: '+d.pdfPage:''].filter(Boolean).join(' · ')));host.append(article);
    const footer=node('div','reader-book-footer');
    const prev=button('‹','reader-page-arrow',()=>{if(sectionIndex>0){readSection(sectionIndex-1);return;} const key=keys[at-1];if(key){pendingSection={id:key,index:Math.max(0,(DATA[key]?.texts?.length||DATA[key]?.textCount||1)-1)};opts.next?.(key);}});prev.disabled=at<=0&&sectionIndex===0;prev.setAttribute('aria-label','Предыдущая глава');
    const next=button('›','reader-page-arrow',()=>sectionIndex<sections.length-1?readSection(sectionIndex+1):opts.next?.(keys[at+1]));next.disabled=at>=keys.length-1&&sectionIndex===sections.length-1;next.setAttribute('aria-label','Следующая глава');
    const center=button('','reader-page-center',()=>opts.contents?.());
    const meter=node('div','reader-page-progress'),fill=node('i');fill.style.width=(((at+(sectionIndex+1)/sections.length)/keys.length)*100)+'%';meter.append(fill);
    center.append(node('span','reader-page-list','☰'),node('span','reader-page-count',ajur?'Глава '+(at+1)+' из '+keys.length:'Вахьда '+(unit.originalUnit||id.match(/u(\d+)$/)?.[1])+' · Текст '+(sectionIndex+1)+' из '+sections.length),meter);
    center.setAttribute('aria-label','Оглавление');footer.append(prev,center,next);host.append(footer);
    const searchBox=$('#reader-search-box');if(searchBox){
      searchBox.hidden=true;const input=searchBox.querySelector('input');input.value='';
      input.oninput=()=>{
        let q=normalize(input.value.trim());tokens.forEach(t=>t.classList.toggle('reader-search-match',!!q&&normalize(t.textContent).includes(q)));
        if(q)tokens.find(t=>t.classList.contains('reader-search-match'))?.scrollIntoView({block:'center',behavior:'smooth'});
      };
    }
    active={host,screen,data:d,words,tokens,range,selected:null,anchor:null,mode:'word'};
  }
  if(doc){
    doc.addEventListener('selectionchange',()=>{
      clearTimeout(selectionTimer);
      selectionTimer=setTimeout(()=>{
        if(!visible())return;
        const s=root.getSelection();
        if(!s||s.isCollapsed||!s.rangeCount||!s.toString().trim()||!active.words.contains(s.anchorNode)||!active.words.contains(s.focusNode))return;
        const r=s.getRangeAt(0),idx=[];
        active.tokens.forEach((token,i)=>{
          if(!r.intersectsNode(token))return;
          if(r.startContainer===token.firstChild&&r.startOffset===token.firstChild.length)return;
          if(r.endContainer===token.firstChild&&r.endOffset===0)return;
          idx.push(i);
        });
        if(idx.length){active.anchor=null;active.mode='word';active.range.setAttribute('aria-pressed','false');active.range.textContent='Выделить фразу';show(active.data,idx[0],idx[idx.length-1]);}
      },130);
    });
    doc.addEventListener('pointerdown',e=>{
      if(!visible()||!popup)return;
      if(popup.contains(e.target)||e.target.closest?.('.reader-word,.reader-page-pill'))return;
      closePopup();
    });
    root.addEventListener('scroll',positionPopup,true);root.addEventListener('resize',positionPopup);
    root.visualViewport?.addEventListener('resize',positionPopup);
    doc.addEventListener('keydown',e=>{if(e.key==='Escape')closePopup()});
  }
  root.RawdatReader={renderIndex,renderUnits,renderVolumes,volumeLabel,render,leave,has:id=>!!DATA[id],lookup,data:DATA,loadUnit};
})(typeof window!=='undefined'?window:globalThis);
