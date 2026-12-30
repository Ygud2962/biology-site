(function(){
'use strict';
const C=window.BioCore,app=document.querySelector('[data-study-app]');if(!C||!app)return;
const $=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)],E=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),safe=x=>/^[-\w./]+(?:#[\w-]+)?$/.test(String(x??''))?String(x):'materials.html',btn=(t,a,cl='')=>`<button type="button" class="bl-button ${cl}" data-act="${a}">${t}</button>`;
const bank=C.validate(window.StudyBank),ts=bank.topics,topics=new Map(ts.map(t=>[t.id,t])),qs=new Map(ts.flatMap(t=>t.questions.map(q=>[q.key,q]))),cards=new Map(ts.flatMap(t=>t.flashcards.map(q=>[q.key,q]))),params=new URLSearchParams(location.search);
let storage;try{storage=localStorage}catch{storage={getItem:()=>null,setItem:()=>{throw Error()}}}let state=C.read(storage),saved=true,view='home',result=null,teacher=null;
const modes=['learn','practice','cards','exam','errors','review','daily','teacher'],info={learn:['01','Разобрать тему','Конспект → ключевые идеи → практика'],practice:['02','Практика','Смешанные задания с объяснениями'],cards:['03','Карточки','Термины и интервальное повторение'],exam:['04','Контрольная','Без подсказок, проверка в конце'],errors:['05','Ошибки','Возврат к сложным вопросам'],review:['06','Повторение','Освежите память в нужный момент'],daily:['07','Вызов дня','5 заданий — 3 верных самостоятельно'],teacher:['08','Учителю','Лист заданий, ключ и проектор']};
let setup={mode:modes.includes(params.get('mode'))?params.get('mode'):'practice',topic:topics.has(params.get('topic'))?params.get('topic'):'all',section:params.get('section')||state.preferences.section||'all',grade:state.preferences.grade||'all',type:'all',difficulty:'all',limit:5,query:''};if(setup.topic!=='all'){setup.grade='all';setup.section='all';if(!params.get('mode'))setup.mode='learn'}
const active=()=>state.active,ready=(q,v,s)=>q.type==='order'?!s?.orderTouched?.[q.key]?false:C.hasAnswer(q,v):C.hasAnswer(q,v),metric=()=>C.metrics(ts,state),selected=(extra={})=>C.queryTopics(ts,{...setup,...extra}),getTopic=()=>setup.topic==='all'?selected()[0]:topics.get(setup.topic),cardMode=s=>s.mode==='cards',item=s=>(cardMode(s)?cards:qs).get(s.items[s.index]);
function save(){saved=C.write(storage,state);$$('.bl-save-state').forEach(n=>n.textContent=storageText());return saved}function storageText(){return saved?'Данные сохраняются в этом браузере':'Хранилище недоступно: данные только до закрытия'}
if(active()&&(!Array.isArray(active().results)||!active().items.length||!modes.includes(active().mode)||!Number.isInteger(active().index)||active().index<0||active().index>=active().items.length||!active().items.every(k=>(cardMode(active())?cards:qs).has(k)))){state.active=null;save()}
if(active()){const s=active();for(const k of ['responses','hinted','orderTouched'])if(!s[k]||Array.isArray(s[k])||typeof s[k]!=='object')s[k]={}}
/* Small, independent motion director. It never changes scores, focus, routes, scroll, or storage. */
const motion=(()=>{
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'),printing=matchMedia('print'),easing='cubic-bezier(.2,.75,.25,1)';
 const running=new Set(),latest=new WeakMap(),inView=new Map();
 let lastScreen='',lastCard=null,lastSetup='',lastTeacher='',lastOrder=new Map();
 const allowed=()=>document.documentElement.dataset.scienceMotion!=='off'&&!reduced.matches&&!printing.matches&&!document.hidden&&typeof Element.prototype.animate==='function';
 function cancel(){for(const a of running)a.cancel();running.clear();observer?.disconnect();inView.clear()}
 function play(el,k,options={}){
  if(!el||!el.isConnected||!allowed())return;
  latest.get(el)?.cancel();
  const a=el.animate(k,{duration:440,easing,fill:'backwards',...options});
  latest.set(el,a);running.add(a);
  const remove=()=>{running.delete(a);if(latest.get(el)===a)latest.delete(el)};
  a.onfinish=remove;a.oncancel=remove;
 }
 reduced.addEventListener?.('change',()=>{if(reduced.matches)cancel()});
 printing.addEventListener?.('change',()=>{if(printing.matches)cancel()});
 addEventListener('beforeprint',cancel);
 if(typeof MutationObserver==='function')new MutationObserver(()=>{if(document.documentElement.dataset.scienceMotion==='off')cancel()}).observe(document.documentElement,{attributes:true,attributeFilter:['data-science-motion']});
 app.addEventListener('focusin',e=>{if(!e.target.matches?.('a:focus-visible,button:focus-visible,select:focus-visible,input:focus-visible,summary:focus-visible'))return;for(let el=e.target;el&&el!==app;el=el.parentElement)latest.get(el)?.cancel()});
 const fade=(el,delay=0,offset=12,duration=460)=>play(el,[{opacity:.58,transform:'translateY('+offset+'px)'},{opacity:1,transform:'none'}],{delay,duration});
 const group=(els,{step=54,offset=11,duration=430}={})=>els.forEach((e,i)=>fade(e,Math.min(i*step,245),offset,duration));
 const observer=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{
  let n=0;
  for(const entry of entries){
   const el=entry.target;if(!el.isConnected){observer.unobserve(el);inView.delete(el);continue}
   if(!entry.isIntersecting)continue;
   observer.unobserve(el);
   const cb=inView.get(el);inView.delete(el);cb?.(el,Math.min(n++,5)*45)
  }
 },{threshold:.08}):null;
 function watch(els,fn=(el,i)=>fade(el,i,9,380)){
  if(!allowed())return;
  for(const el of [...inView.keys()])if(!el.isConnected){observer?.unobserve(el);inView.delete(el)}
  if(!observer){els.forEach(el=>fn(el,0));return}
  for(const el of els)if(el&&el.isConnected){inView.set(el,fn);observer.observe(el)}
 }
 function enter(screen){
  if(lastScreen===screen)return false;
  lastScreen=screen;cancel();lastCard=null;lastOrder.clear();lastSetup='';lastTeacher='';
  return true
 }
 const plot=e=>{const i=$('i',e);if(i)play(i,[{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:850})};
 function catalog(old,oldCount){
  const rows=$$('#topic-list .ws-row').filter(e=>!old.has($('[data-topic]',e)?.dataset.topic));
  watch(rows,(e,i)=>fade(e,i,10,440));
  const count=$('#topic-count');if(count&&oldCount&&oldCount!==count.textContent)play(count,[{opacity:.6,transform:'translateY(4px)'},{opacity:1,transform:'none'}],{duration:280});
  fade($('#topic-list .ws-empty'),0,6,300)
 }
 function home(){
  enter('home');
  group($$('.ws-cover-text > *'),{step:96,offset:18,duration:700});
  fade($('.xp-caption'),260,7,570);watch([$('.ws-cathead'),$('.ws-filters'),$('.ws-tools')]);
 }
 function setup(mode,count){
  const fresh=enter('config'),key=mode+':'+count;
  if(fresh||!lastSetup.startsWith(mode+':'))group($$('.bl-setup > *'),{step:46,duration:470,offset:12});
  else if(key!==lastSetup)fade($('.bl-setup-action>div'),0,5,320);
  lastSetup=key
 }
 function theory(){
  enter('learn');
  group($$('.bl-theory-hero > *'),{step:80,duration:580,offset:14});
  watch([$('.bl-theory-content'),$('.bl-theory .bl-rail-card')]);
  watch($$('.bl-theory-content li'),(e,i)=>fade(e,i,7,380));
 }
 function progress(prev,now,s){
  const el=$('.bl-session-progress i');if(!el)return;
  const initial=prev&&prev.id===s.id?prev.step:0;
  if(initial!==now)play(el,[{transform:'scaleX('+Math.max(0,initial/now)+')'},{transform:'scaleX(1)'}],{duration:560})
 }
 function orderMotion(){const next=new Map();for(const el of $$('.bl-order-row')){
   const key=$('span',el)?.textContent,top=el.offsetTop,old=lastOrder.get(key);next.set(key,top);
   if(old!==undefined&&Math.abs(old-top)>1)play(el,[{transform:'translateY('+(old-top)+'px)'},{transform:'none'}],{duration:310})
  }lastOrder=next
 }
 function session(s,q,r,card){
  enter('session');const prev=lastCard,step=(s.index+1)/s.items.length;
  const change=!prev||prev.id!==s.id||prev.key!==q.key||prev.index!==s.index, reversed=!change&&prev.flipped!==s.flipped;
  const feedback=!!r&&!r.skipped&&s.mode!=='exam'&&!card,hint=!!s.hinted?.[q.key]&&!feedback&&!card;
  if(change){
   lastOrder.clear();
   const from=prev&&s.index<prev.index?-13:13;
   const heading=$('#bl-question');
   play($('.bl-q-meta'),[{opacity:.55,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:360});
   if(card)fade($('.bl-card-face'),35,13,540);
   else if(heading)play(heading,[{opacity:.58,transform:'translateX('+from+'px)'},{opacity:1,transform:'none'}],{duration:430});
   group($$('.bl-option,.bl-order-row,.bl-match-row,.bl-free'),{step:41,offset:9,duration:370});
   fade($('.bl-question .bl-actions'),125,8,350);
   progress(prev,step,s)
  }else if(reversed&&card){
   play($('.bl-card-face'),[{transform:'perspective(950px) rotateY(-76deg) scale(.985)',opacity:.72},{transform:'perspective(950px) rotateY(8deg) scale(1)',opacity:1,offset:.77},{transform:'none',opacity:1}],{duration:560});
   fade($('.bl-question .bl-actions'),90,7,380)
  }else if(!card&&!feedback)orderMotion();
  if(change)lastOrder=new Map($$('.bl-order-row').map(el=>[$('span',el)?.textContent,el.offsetTop]));
  if(feedback&&(change||!prev?.feedback)){
   const f=$('.bl-feedback');if(f){
    const i=$('.study-stamp',f);
    fade(f,0,11,440);
    play(i,[{transform:'scale(.55) rotate(-18deg)',opacity:.55},{transform:'scale(1.11) rotate(4deg)',opacity:1,offset:.7},{transform:'none',opacity:1}],{duration:480});
   }
   for(const el of $$('.bl-option.right,.bl-option.wrong'))play(el,[{transform:'translateX(3px)'},{transform:'none'}],{duration:330});
   const current=$('.bl-session-positions .current');play(current,[{transform:'scale(.87)'},{transform:'scale(1.04)',offset:.7},{transform:'none'}],{duration:320});
  }
  // Updating an answer or moving a sequence row must not replay the entire question.
  if(hint&&(change||!prev?.hint))fade($('.bl-hint'),0,10,380);
  lastCard={id:s.id,key:q.key,index:s.index,step,flipped:s.flipped,feedback,hint};
 }
 function result(){
  enter('result');
  group($$('.bl-result > .ws-eyebrow,.bl-result > h1,.bl-result > p'),{step:70,offset:13,duration:580});
  group($$('.bl-result-metrics > div'),{step:88,offset:16,duration:560});
  fade($('.bl-result > .bl-actions'),165,8,430);
  watch($$('.bl-review-card'))
 }
 function stats(){
  enter('stats');
  group($$('.bl-stats > h1,.bl-stats > p,.bl-stats .bl-section-head'),{step:72,offset:11,duration:530});
  watch($$('.bl-mastery-row'),(el,i)=>{fade(el,i,7,370);const p=$('.bl-progress',el);if(p)plot(p)});
  watch([$('.bl-scorecard'),...$$('.bl-stats-layout aside > .bl-rail-card')],(el,i)=>{fade(el,i,9,400);const p=$('.bl-progress',el);if(p)plot(p)})
 }
 function teacher(t){
  const fresh=enter('teacher'),key=t.project?'project:'+t.index:'sheet';
  if(fresh||key!==lastTeacher){
   const nodes=t.project?$$('.bl-project-content > .bl-kicker,.bl-project-content > h1,.bl-project-content > .bl-sheet-q,.bl-project-content > .bl-actions'):$$('.bl-teacher .bl-noprint > *');
   group(nodes,{step:55,offset:12,duration:480});
   if(!t.project)watch($$('.bl-sheet-q'))
  }
  if(t.project&&t.reveal)fade($('.bl-project-content .bl-feedback'),0,9,420);
  else if(!t.project&&t.answers)watch([$('.bl-key')]);
  lastTeacher=key
 }
 app.addEventListener('toggle',e=>{
  if(!e.target.open||!allowed())return;
  const d=e.target;
  if(d.matches('.ws-tools'))group($$('.ws-tools-grid a',d),{step:42,offset:9,duration:310});
  else if(d.matches('.ws-settings'))group($$('.bl-select',d),{step:34,offset:7,duration:300});
  else if(d.matches('.ws-track'))group($$('.bl-session-positions,.bl-session-positions + p',d),{step:42,offset:7,duration:300});
  else if(d.matches('.bl-review-card'))fade($('div',d),0,8,310)
 },true);
 return{catalog,home,setup,theory,session,result,stats,teacher};
})();
let firstPaint=true;
function focus(el){if(el){el.tabIndex=-1;el.focus({preventScroll:true});if(!firstPaint)(el.closest('.bl-theory,.ws-config,.bl-stats,.bl-teacher,.bl-result')||el).scrollIntoView({block:'start',behavior:'auto'})}}
function toast(text){let n=$('#bl-toast');if(!n){n=document.createElement('div');n.id='bl-toast';n.className='bl-toast';n.setAttribute('role','status');document.body.append(n)}n.textContent=text;n.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>n.classList.remove('show'),3500)}
const label=t=>`<span class="bl-label">${E(t)}</span>`,source=t=>`<a class="bl-source" href="${E(safe(t?.source?.href))}">Материал темы →</a>`,bar=(n,cl='')=>`<div class="bl-progress ${cl}" role="meter" aria-label="Прогресс" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(n)}"><i style="width:${Math.min(100,n)}%"></i></div>`,topbar=(title,action='home')=>`<div class="bl-topbar">${btn('← К темам',action,'ghost')}${label(title)}</div>`,statNote=()=>`<p class="bl-save-state">${storageText()}</p>`;
function scorecard(m){return `<div class="bl-scorecard">${label('ПОЛЕВОЙ ДНЕВНИК')}<h3>Мой прогресс</h3><div class="bl-level"><span>Уровень ${m.level}</span><b>${m.xp} XP</b></div>${bar(m.xp%100)}<p>До следующего уровня: ${m.nextXP} XP</p><div class="bl-statgrid"><div><b>${m.answered}</b><span>из ${m.total} решено</span></div><div><b>${m.mastered}</b><span>закреплено</span></div><div><b>${m.accuracy??'—'}${m.accuracy!==null?'%':''}</b><span>точность</span></div><div><b>${m.activeDays}</b><span>дней подряд</span></div></div>${btn('Карта освоения →','stats','soft full')}${statNote()}</div>`}
const grades=[6,7,8,9,10,11], gradeValues=[['all','Все классы'],...grades.map(g=>[g,g+' класс'])], modeTitle={practice:'Настроить тренировку',cards:'Карточки понятий',exam:'Контрольная работа',teacher:'Рабочий лист учителя',daily:'Задание дня',errors:'Работа над ошибками',review:'Пора повторить'},modeDesc={practice:'Выберите задания по классу, теме или формату.',cards:'Вспомните значение термина, затем переверните карточку.',exam:'Решите серию заданий без подсказок. Ответы появятся в конце.',teacher:'Соберите вариант для класса: распечатайте лист или покажите задания на экране.',daily:'Пять заданий из разных тем. Подборка меняется каждый день.',errors:'Здесь только те задания, где была ошибка или понадобилась подсказка.',review:'Вернитесь к вопросам, для которых настало время повторения.'};
let catalogGrade=grades.map(String).includes(String(params.get('grade')||state.preferences.grade))?String(params.get('grade')||state.preferences.grade):'all',catalogQuery='',visibleRows=5,moreOpen=false,configMore=false;
const catalogSection=()=>[...new Set(ts.map(t=>t.section))].includes(params.get('section'))?params.get('section'):'all';
let catalogScope=catalogSection();
const catalogItems=()=>C.queryTopics(ts,{grade:catalogGrade,query:catalogQuery,section:catalogScope});
const noun=(n,a,b,c)=>n%10===1&&n%100!==11?a:n%10>=2&&n%10<=4&&(n%100<12||n%100>14)?b:c;
const topicURL=(mode,id)=>'study.html?mode='+encodeURIComponent(mode)+(id?'&topic='+encodeURIComponent(id):'');
function select(name,title,values){return `<label class="bl-select">${E(title)}<select data-set="${name}">${values.map(([v,t])=>`<option value="${E(v)}"${String(v)===String(setup[name])?' selected':''}>${E(t)}</option>`).join('')}</select></label>`}
function refreshCatalog(){
 const list=$('#topic-list'),count=$('#topic-count'),more=$('#more-topics');if(!list)return;
 const all=catalogItems(),shown=all.slice(0,visibleRows),old=new Set($$('.ws-row [data-act=learn-topic]',list).map(el=>el.dataset.topic)),oldCount=count.textContent;
 list.innerHTML=shown.map((t,i)=>`<article class="ws-row"><span class="ws-index" aria-hidden="true">${String(i+1).padStart(2,'0')}</span><div class="ws-rt"><span class="ws-meta">${E(t.section)} · ${E(t.grade)} класс</span><h3><a href="${topicURL('learn',t.id)}" data-act="learn-topic" data-topic="${E(t.id)}">${E(t.title)}</a></h3></div><div class="ws-ra"><a class="ws-read" href="${topicURL('learn',t.id)}" data-act="learn-topic" data-topic="${E(t.id)}" aria-label="Читать: ${E(t.title)}">Читать</a><a class="ws-solve" href="${topicURL('practice',t.id)}" data-act="practice-topic" data-topic="${E(t.id)}" aria-label="Решать: ${E(t.title)}">Решать <span aria-hidden="true">→︎</span></a></div></article>`).join('')||`<div class="ws-empty"><b>Тем не найдено</b><p>Попробуйте другое слово или вернитесь к полному списку.</p>${btn('Показать все темы','clear-catalog','soft')}</div>`;
 count.textContent=all.length+' '+noun(all.length,'тема','темы','тем');more.hidden=all.length<=visibleRows;
 if(!more.hidden)more.textContent='Показать ещё '+Math.min(5,all.length-visibleRows);
 motion.catalog(old,oldCount);
}
let routing=false,didRoute=false,routeKey='';
// Keep a browser Back step per screen, never per answer. Local learning state stays in BioCore.
function route(screen,extra={}){
 // The shared dock follows in-page navigation as well as direct links and Back.
 if(app.dataset.studyView!==screen){app.dataset.studyView=screen;window.dispatchEvent(new CustomEvent('bio-study-route',{detail:{screen}}))}
 if(routing)return;
 const payload={bioView:screen,...extra},p=new URLSearchParams(),key=JSON.stringify(payload);
 if(key===routeKey)return;
 if(screen==='learn'){p.set('mode','learn');p.set('topic',extra.topic)}
 else if(screen==='session'||screen==='result')p.set('resume','1');
 else if(screen==='stats')p.set('mode','stats');
 else if(screen==='config'||screen==='teacher'){p.set('mode',extra.mode||'teacher');if(screen==='config')p.set('configure','1');if(extra.topic&&extra.topic!=='all')p.set('topic',extra.topic)}
 else if(screen==='home'&&extra.catalog)p.set('mode','learn');
 if(extra.grade&&extra.grade!=='all')p.set('grade',extra.grade);
 if(extra.section&&extra.section!=='all')p.set('section',extra.section);
 try{const url=new URL(location.href);url.search=p.toString();url.hash='';history[didRoute&&!(screen==='config'&&history.state?.bioView==='config')?'pushState':'replaceState'](payload,'',url);routeKey=key;didRoute=true}catch{}
}
window.addEventListener('popstate',e=>{
 const h=e.state;if(!h?.bioView)return;
 routeKey=JSON.stringify(h);routing=true;
 try{
  if(h.bioView==='learn'&&topics.has(h.topic))showTheory(topics.get(h.topic));
  else if(h.bioView==='session'&&active())renderSession(true);
  else if(h.bioView==='result'&&result)renderResult();
  else if(h.bioView==='stats')renderStats();
  else if(h.bioView==='teacher'&&teacher)renderTeacher(true);
  else if(h.bioView==='config'&&modes.includes(h.mode)){setup={...setup,mode:h.mode,topic:topics.has(h.topic)?h.topic:'all',grade:h.grade||'all',section:h.section||'all'};renderConfig(true)}
  else renderHome(true,!!h.catalog);
 }finally{routing=false}
});

function sectionScroll(){const el=$('#catalog h2');if(el){el.tabIndex=-1;el.focus({preventScroll:true});$('#catalog').scrollIntoView({block:'start',behavior:'instant'})}}
function renderHome(go=false,toCatalog=false,scroll=toCatalog){view='home';route('home',{catalog:toCatalog,grade:catalogGrade,section:catalogScope});const s=active(),t=s?topics.get(item(s)?.topic):null,m=metric();
 app.innerHTML=`<div class="ws-home">
 <section class="ws-cover" aria-labelledby="ws-title"><figure class="ws-plate"><img src="assets/biolab-fern.webp" alt="" fetchpriority="high"></figure><span class="study-cover-light" aria-hidden="true"></span><span class="xp-caption"><i class="xp-pin" aria-hidden="true"></i> Вайя папоротника</span><div class="ws-cover-text"><span class="ws-eyebrow"><i aria-hidden="true"></i> ПОЛЕВАЯ ТЕТРАДЬ · 6–11 КЛАССЫ</span><h1 id="ws-title">Тренажёр <em>биологии</em></h1><p>${s?'Вы остановились на задании '+(s.index+1)+' из '+s.items.length+(t?' по теме «'+E(t.title)+'».':'.'):'Откройте конспект по теме или начните с пяти заданий. После ответа разберём, почему он верен.'}</p><div class="ws-cover-actions">${btn(s?'Продолжить занятие →':'Начать тренировку →',s?'resume':'quick','primary')}<a href="#catalog" data-act="catalog">Выбрать тему <span aria-hidden="true">↓</span></a></div></div></section>
 <section class="ws-catalog" id="catalog" aria-labelledby="catalog-title"><div class="ws-cathead"><div><span class="ws-eyebrow">УКАЗАТЕЛЬ ТЕМ</span><h2 id="catalog-title">Темы по классам</h2></div><span id="topic-count" aria-live="polite"></span></div>
 <div class="ws-filters"><label class="ws-grade">Класс<select id="ws-grade" data-cat-grade>${gradeValues.map(([g,v])=>`<option value="${g}" ${String(g)===catalogGrade?'selected':''}>${E(v)}</option>`).join('')}</select></label><label class="ws-search">Поиск по темам<input data-cat-find type="search" value="${E(catalogQuery)}" placeholder="Например, фотосинтез" autocomplete="off"></label></div>
 ${catalogScope==='all'?'':`<p class="ws-scope">${E(catalogScope)} ${btn('Сбросить раздел','clear-catalog','ghost')}</p>`}<div id="topic-list"></div><button class="ws-more" id="more-topics" data-act="more-topics" type="button" hidden>Показать ещё</button></section>
 <details class="ws-tools"${moreOpen?' open':''}><summary>Другие режимы и инструменты <span aria-hidden="true">+</span></summary><div class="ws-tools-grid">${[['cards','Карточки','Повторить термины'],['exam','Контрольная','Проверка в конце'],['daily','Задание дня','Пять вопросов'],['errors','Мои ошибки',m.errors?m.errors+' к разбору':'Вернуться к трудному'],['review','Повторение',m.due?m.due+' к повторению':'Закрепить пройденное'],['practice','Настройки тренировки','Формат и сложность'],['teacher','Учителю','Лист, ключ и проектор'],['stats','Мой прогресс','Результаты и файлы']].map(([k,title,sub])=>`<a href="${topicURL(k)}" data-act="${k==='stats'?'stats':'mode'}" data-mode="${k}"><b>${title}</b><small>${sub}</small></a>`).join('')}</div></details></div>`;
 motion.home();refreshCatalog();$('.ws-tools').addEventListener('toggle',e=>moreOpen=e.currentTarget.open);if(scroll)sectionScroll();else if(go)focus($('#ws-title'))
}
function renderConfig(go=false){view='config';route('config',{mode:setup.mode,topic:setup.topic,grade:setup.grade,section:setup.section});const mode=setup.mode,m=metric(),selectedT=selected({query:''}),isCards=mode==='cards',n=isCards?C.selectCards(selectedT,state,setup.limit).length:mode==='daily'?Math.min(5,m.total):C.choose(selectedT,state,{...setup,mode,limit:Number(setup.limit),seed:'count'}).length,showFilters=mode!=='daily',emptyNote=mode==='errors'?'Пока здесь нет ошибок по выбранным темам.':mode==='review'?'Срок повторения по выбранным темам ещё не подошёл.':isCards?'По выбранным темам пока нет карточек к повторению.':'По выбранным условиям нет заданий.';
 app.innerHTML=`<div class="bl-wrap ws-config">${topbar('Параметры занятия')}<section class="bl-setup"><span class="ws-eyebrow">ПРАКТИКУМ</span><h1>${E(modeTitle[mode]||'Занятие')}</h1><p>${E(modeDesc[mode]||'')}</p>${showFilters?`<div class="bl-filters ws-mainfilters">${select('grade','Класс',gradeValues)}${select('topic','Тема',[['all','Все темы'],...selected({topic:'all',query:''}).map(t=>[t.id,t.title])])}</div><details class="ws-settings"${configMore?' open':''}><summary>Дополнительные настройки</summary><div class="bl-filters">${select('section','Раздел',[['all','Все разделы'],...[...new Set(ts.map(t=>t.section))].map(v=>[v,v])])}${!isCards?select('type','Формат',[['all','Любой'],...Object.entries(C.types)])+select('difficulty','Сложность',[['all','Любая'],['basic','Базовая'],['advanced','Повышенная']]):''}${select('limit','Объём',[5,10,15,20].map(k=>[k,k+(isCards?' карточек':' заданий')]))}</div></details>`:''}<div class="bl-setup-action"><div aria-live="polite"><b>${n?n+' '+(isCards?noun(n,'карточка','карточки','карточек'):noun(n,'задание','задания','заданий')):emptyNote}</b><small>${mode==='teacher'?'Для печати и показа в классе':mode==='exam'?'Разбор после сдачи':mode==='daily'?'Подборка из всей библиотеки':'Можно остановиться и продолжить позже'}</small></div>${n?btn(mode==='teacher'?'Подготовить лист →':'Начать занятие →','start','primary'):btn('К темам','catalog','soft')}</div></section></div>`;
 motion.setup(mode,n);$('.ws-settings')?.addEventListener('toggle',e=>configMore=e.currentTarget.open);if(go)focus($('.bl-setup h1'))
}
const studySections={'Ботаника':'botany','Зоология':'zoology','Анатомия и физиология человека':'human','Общая биология':'general'};
function showTheory(t){if(!t){toast('Выберите тему.');return}setup.topic=t.id;setup.type=setup.difficulty='all';setup.limit=t.questions.length;view='learn';route('learn',{topic:t.id});app.innerHTML=`<div class="bl-wrap bl-theory">${topbar('Тема '+String(ts.indexOf(t)+1).padStart(2,'0')+' / '+ts.length)}<div class="bl-theory-hero" data-field="${studySections[t.section]||'general'}"><span class="bl-kicker">${E(t.section)} · ${E(t.grade)} класс</span><h1>${E(t.title)}</h1><p>${E(t.summary)}</p></div><div class="bl-theory-grid"><article class="bl-theory-content">${label('ЗАПИСИ К УРОКУ')}<h2>Ключевые идеи</h2><ol>${(t.keyPoints||[]).map(v=>`<li>${E(v)}</li>`).join('')}</ol><div class="bl-actions">${source(t)}${btn('Решить задания →','start-theory','primary')}</div></article><aside class="bl-rail-card"><h2>Закрепите тему</h2><p>${t.questions.length} заданий · ${t.flashcards.length} карточек</p>${btn('Карточки','topic-cards','soft full')}<p class="bl-note">Краткие тезисы дополняют учебные материалы педагога.</p></aside></div></div>`;motion.theory();focus($('.bl-theory h1'))}
function daily(){let d=C.today(),old=state.daily[d];if(old?.keys?.length){let q=old.keys.map(k=>qs.get(k)).filter(Boolean);if(q.length===old.keys.length)return q}let a=C.choose(ts,state,{mode:'daily',limit:5,seed:'biology-'+d});state.daily[d]={...(old||{}),keys:a.map(q=>q.key)};save();return a}
function begin(mode=setup.mode,{topic=null,keys=null}={}){setup.mode=mode;if(mode==='learn'){showTheory(topic||getTopic());return}if(mode!=='teacher'&&active()&&!confirm('Начать новое занятие? Уже проверенные ответы сохранятся.'))return;let local=topic?[topic]:selected({query:''}),n=Math.min(20,Math.max(5,Number(setup.limit)||10)),a=mode==='daily'?daily():mode==='cards'?C.selectCards(local,state,n):keys?keys.map(k=>qs.get(k)).filter(Boolean):C.choose(local,state,{...setup,mode,limit:n});if(!a.length){toast(mode==='review'?'Срок повторения ещё не подошёл.':mode==='errors'?'Ошибок по этим темам нет.':mode==='cards'?'Нет карточек к повторению.':'Нет заданий по выбранным параметрам.');return}if(mode==='teacher'){teacher={items:a,index:0,answers:false,project:false,reveal:false};renderTeacher(true);return}let id=Date.now().toString(36)+Math.random().toString(36).slice(2,7);state.active={id,mode,items:a.map(q=>q.key),index:0,responses:{},hinted:{},orderTouched:{},results:Array(a.length).fill(null),started:Date.now(),flipped:false,setting:{...setup}};save();renderSession(true)}
function opts(q,s,locked){let v=s.responses[q.key],disabled=locked?' disabled':'',rnd=C.random(s.id+q.key);
 if(['single','multi'].includes(q.type)){let type=q.type==='single'?'radio':'checkbox';return `<fieldset class="bl-answers"><legend class="sr-only">${q.type==='single'?'Выберите один ответ':'Выберите все верные ответы'}</legend>${C.shuffle(C.options(q),rnd).map((o,i)=>{let ck=type==='radio'?v===o:Array.isArray(v)&&v.includes(o),ok=q.type==='single'?q.answer===o:q.answer.includes(o);return `<label class="bl-option${locked?(ok?' right':ck?' wrong':''):''}"><input name="answer" type="${type}" value="${E(o)}"${ck?' checked':''}${disabled}><b>${String.fromCharCode(65+i)}</b><span>${E(o)}</span><i aria-hidden="true"></i></label>`}).join('')}</fieldset>`}
 if(q.type==='order'){let ar=Array.isArray(v)?v:C.shuffle(C.options(q),rnd);if(!Array.isArray(v)){if(C.grade(q,ar)&&ar.length>1)ar.push(ar.shift());s.responses[q.key]=ar;}return `<div class="bl-order"><p class="bl-note">Расположите элементы по порядку кнопками ↑ и ↓.</p>${ar.map((x,i)=>`<div class="bl-order-row"><b>${i+1}</b><span>${E(x)}</span><button type="button" class="bl-icon-button" data-act="up" data-i="${i}" aria-label="Переместить ${E(x)} выше"${locked||!i?' disabled':''}>↑</button><button type="button" class="bl-icon-button" data-act="down" data-i="${i}" aria-label="Переместить ${E(x)} ниже"${locked||i===ar.length-1?' disabled':''}>↓</button></div>`).join('')}${!locked?btn(s.orderTouched?.[q.key]?'Порядок выбран ✓':'Подтвердить порядок','confirm-order','soft'):''}</div>`}
 if(q.type==='match'){let p=C.normalMatch(q),r=C.shuffle([...new Set(p.map(a=>a[1]))],rnd);return `<div class="bl-match"><p class="bl-note">Подберите соответствия для всех элементов.</p>${p.map(([l])=>`<label class="bl-match-row"><span>${E(l)}</span><div class="bl-match-field"><select data-match="${E(l)}" aria-label="Соответствие: ${E(l)}"${disabled}><option value="">Выберите ответ</option>${r.map(x=>`<option value="${E(x)}"${v?.[l]===x?' selected':''}>${E(x)}</option>`).join('')}</select><small class="bl-match-preview" aria-hidden="true">${E(v?.[l]||'')}</small></div></label>`).join('')}</div>`}
 return `<label class="bl-free"><span>${q.type==='number'?'Введите число (можно через запятую)':'Введите ответ'}</span><input type="text" ${q.type==='number'?'inputmode="decimal"':''} data-free autocomplete="off" value="${E(v??'')}" placeholder="Ваш ответ"${disabled}></label>`;
}
function tally(s){let a=s.results.filter(r=>r&&!r.skipped);return{graded:a.length,correct:a.filter(r=>r.correct).length,independent:a.filter(r=>r.correct&&!r.assisted).length,xp:a.reduce((n,r)=>n+(r.xp||0),0)}}
function renderSession(go=false){let s=active();if(!s){renderHome();return}view='session';route('session',{id:s.id});let q=item(s),t=topics.get(q.topic),r=s.results[s.index],locked=!!r&&!r.skipped,exam=s.mode==='exam',card=cardMode(s),n=s.items.length,mm=tally(s),content='';
 if(card)content=`<div class="bl-card-face ${s.flipped?'flipped':''}">${label(s.flipped?'Оборот':'Сначала вспомните сами')}<h2 id="bl-question">${E(s.flipped?q.back:q.front)}</h2></div><div class="bl-actions">${s.flipped?btn('Не вспомнил','card-no','soft')+btn('Вспомнил','card-yes','primary'):btn('Перевернуть карточку ↻','flip','primary')}</div><p class="bl-note">Самооценка карточек не приносит XP. Срок повторного показа меняется по результату.</p>`;
 else {let hint=!exam&&!locked&&s.hinted[q.key]?`<div class="bl-hint"><b>Подсказка</b><p>${E(q.hint)}</p></div>`:'',feedback=locked&&!exam?`<div role="status" class="bl-feedback ${r.correct?'pass':'fail'}"><span><i class="study-stamp" aria-hidden="true">${r.correct?'✓':'↻'}</i>${r.correct?r.assisted?'Верно с подсказкой':'Верный ответ':'Понадобится повторение'}</span>${!r.correct?`<p><b>Ответ:</b> ${E(C.reveal(q))}</p>`:''}<p>${E(q.explanation)}</p>${source(t)}</div>`:'';
 content=`<h2 id="bl-question">${E(q.prompt)}</h2>${opts(q,s,locked)}${hint}${feedback}<div class="bl-actions">${exam?(s.index>0?btn('← Назад','prev','ghost'):'')+(s.index<n-1?btn('Следующее →','next','primary'):btn('Завершить контрольную','submit','primary')):r?btn(s.index===n-1?'Итоги занятия →':'Следующее задание →','next','primary'):btn('Проверить ответ','check','primary')+btn('Пропустить','skip','ghost')+(q.hint?btn('Подсказка','hint','soft'):'')}</div>${exam?`<p class="bl-note">Ответы можно изменить до сдачи.</p>${s.index<n-1?btn('Сдать контрольную','submit','ghost'):''}`:''}`}
 let nav=`<div class="bl-session-positions" aria-label="Вопросы занятия">${s.items.map((k,i)=>{let r=s.results[i],cl=i===s.index?'current ':'';cl+=r?r.skipped?'skipped':r.correct||r.known?'correct':'wrong':exam&&ready(qs.get(k),s.responses[k],s)?'done':'';return `<button type="button" data-act="jump" data-i="${i}" class="${cl}" aria-label="Задание ${i+1}"${i===s.index?' aria-current="step"':''}${!exam&&(i>s.index||card)?' disabled':''}>${i+1}</button>`}).join('')}</div>`;
 app.innerHTML=`<div class="bl-wrap bl-session-shell"><div class="bl-topbar">${btn('← Отложить занятие','pause','ghost')}${label(C.modeNames[s.mode])}<span class="bl-pill">Задание ${s.index+1} / ${n}</span></div>${bar((s.index+1)/n*100,'bl-session-progress')}<div class="bl-session-layout"><article class="bl-question"><div class="bl-q-meta"><span class="bl-pill">${card?'Карточка':E(C.types[q.type])}</span><span>${E(t.section)} · ${E(t.title)}</span>${card?'':`<span class="bl-pill">${q.difficulty==='advanced'?'Повышенный':'Базовый'}</span>`}</div>${content}</article><details class="bl-question-aside ws-track"><summary>Ход занятия</summary>${nav}<p>${exam?'Проверка в конце':card?'Повторите и оцените себя':mm.correct+' верно из '+mm.graded+' проверенных'}</p>${source(t)}${statNote()}</details></div></div>`;motion.session(s,q,r,card);if(go){const heading=$('#bl-question');heading.tabIndex=-1;heading.focus({preventScroll:true});if(!firstPaint)$('.bl-session-shell').scrollIntoView({block:'start',behavior:'auto'})}save()
}
function collect(){let s=active();if(!s||cardMode(s))return;let q=item(s);if(q.type==='single'){let e=$('input[name=answer]:checked');if(e)s.responses[q.key]=e.value;else delete s.responses[q.key]}if(q.type==='multi')s.responses[q.key]=$$('input[name=answer]:checked').map(e=>e.value);if(q.type==='match')s.responses[q.key]=Object.fromEntries($$('[data-match]').map(e=>[e.dataset.match,e.value]));if(['text','number'].includes(q.type))s.responses[q.key]=$('[data-free]')?.value??'';save()}
function check(){let s=active();if(!s||s.mode==='exam'||s.results[s.index]||cardMode(s))return;collect();let q=item(s),v=s.responses[q.key];if(!ready(q,v,s)){toast(q.type==='order'?'Переместите элемент или подтвердите порядок.':'Заполните ответ.');return}s.results[s.index]={...C.record(state,q,v,{assisted:!!s.hinted[q.key],session:s.id}),key:q.key};save();renderSession();let feedback=$('.bl-feedback');if(feedback){feedback.tabIndex=-1;feedback.focus({preventScroll:true});feedback.scrollIntoView({block:'center',behavior:'auto'})}}
function next(){let s=active();if(s.mode==='exam'){collect();if(s.index===s.items.length-1){submit();return}}else if(!s.results[s.index])return;if(s.index===s.items.length-1){finish();return}s.index++;s.flipped=false;save();renderSession(true)}
function submit(){let s=active();if(!s||s.mode!=='exam')return;collect();let n=s.items.filter(k=>!ready(qs.get(k),s.responses[k],s)).length;if(n===s.items.length){toast('Ответьте хотя бы на одно задание.');return}if(n&&!confirm('Без ответа: '+n+'. Завершить контрольную?'))return;s.items.forEach((k,i)=>{let q=qs.get(k),v=s.responses[k];s.results[i]=ready(q,v,s)?{...C.record(state,q,v,{session:s.id}),key:k}:{key:k,skipped:true}});finish()}
function finish(){let s=active(),sum=cardMode(s)?{graded:0,correct:0,independent:0,xp:0}:tally(s);result={...C.clone(s),...sum};if(s.mode==='daily'&&sum.graded===s.items.length&&sum.independent>=Math.min(3,s.items.length))state.daily[C.today()]={done:true,keys:s.items};if(sum.graded)state.sessions.push({id:s.id,day:C.today(),mode:s.mode,graded:sum.graded,correct:sum.correct,xp:sum.xp});state.sessions=state.sessions.slice(-180);state.active=null;save();renderResult()}
const wrongKeys=s=>s.results.filter(r=>r&&!r.skipped&&(!r.correct||r.assisted)).map(r=>r.key);
function renderResult(){view='result';route('result',{id:result.id});let s=result,card=cardMode(s),wrong=wrongKeys(s),n=s.items.length,m=metric();app.innerHTML=`<div class="bl-wrap bl-result"><span class="ws-eyebrow">ИТОГИ ЗАНЯТИЯ</span><h1>${card?'Карточки повторены':s.mode==='daily'?m.dailyDone?'Вызов выполнен!':'Вызов ещё можно выполнить':s.correct===n?'Отличная работа!':'Занятие завершено'}</h1><p>${card?'Сроки следующего повторения обновлены.':s.mode==='daily'?'Цель — все пять заданий, минимум три верно без подсказки.':'Прогресс сохранён. Вернитесь к темам, где было сложно.'}</p><div class="bl-result-metrics">${card?`<div><strong>${n}</strong><span>карточек</span></div><div><strong>${s.results.filter(r=>r?.known).length}</strong><span>вспомнили</span></div>`:`<div><strong>${s.correct}/${n}</strong><span>верно</span></div><div><strong>${s.graded?Math.round(s.correct*100/s.graded)+'%':'—'}</strong><span>точность</span></div><div><strong>+${s.xp}</strong><span>XP</span></div><div><strong>${n-s.graded}</strong><span>пропущено</span></div>`}</div><div class="bl-actions">${btn('Выбрать тему →','home','primary')}${!card&&wrong.length?btn('Повторить ошибки ('+wrong.length+')','retry','soft'):''}${btn('Карта освоения','stats','soft')}</div>${card?'':`<section class="bl-review"><h2>Разбор заданий</h2>${s.items.map((k,i)=>{let q=qs.get(k),r=s.results[i];return `<details class="bl-review-card"><summary><span class="bl-status ${r?.correct&&!r?.assisted?'right':'wrong'}">${r?.skipped?'—':r?.correct&&!r?.assisted?'✓':'!'}</span> ${i+1}. ${E(q.prompt)}</summary><div><p><b>Ваш ответ:</b> ${r?.skipped?'Пропущено':E(Array.isArray(r?.response)?r.response.join(' · '):r?.response&&typeof r.response==='object'?Object.entries(r.response).map(p=>p.join(' — ')).join('; '):r?.response)}</p><p><b>Ответ:</b> ${E(C.reveal(q))}</p><p>${E(q.explanation)}</p>${source(topics.get(q.topic))}</div></details>`}).join('')}</section>`}</div>`;motion.result();focus($('.bl-result h1'))}
function cardGrade(known){let s=active();if(!s.flipped||s.results[s.index])return;let q=item(s);C.gradeCard(state,q,known);s.results[s.index]={key:q.key,known};save();next()}
function renderStats(){view='stats';route('stats');let m=metric();app.innerHTML=`<div class="bl-wrap bl-stats">${topbar('ДИАГНОСТИКА')}<h1>Карта освоения</h1><p>Решено — хотя бы один проверенный ответ. Закреплено — два самостоятельных верных ответа в разные дни подряд. XP за первый верный ответ без подсказки и успешное повторение по сроку. Неверный ответ возвращает задание к повторению.</p><div class="bl-stats-layout"><section class="bl-mastery"><div class="bl-section-head"><h2>По темам</h2><span>${m.mastered}/${m.total} закреплено</span></div>${ts.map(t=>{let x=m.per[t.id];return `<div class="bl-mastery-row"><div><a href="study.html?mode=learn&amp;topic=${encodeURIComponent(t.id)}">${E(t.title)}</a><small>${E(t.section)} · ${x.answered}/${x.total} решено · ${x.accuracy==null?'нет ответов':x.accuracy+'% точность'}</small></div><div>${bar(x.total?x.mastered/x.total*100:0)}<small>${x.mastered}/${x.total} закреплено · ${x.due} к повторению</small></div>${x.errors?`<button type="button" class="bl-button soft" data-act="errors-topic" data-topic="${E(t.id)}">Ошибки</button>`:''}</div>`}).join('')}</section><aside>${scorecard(m)}<div class="bl-rail-card"><h3>Данные и приватность</h3><p>Прогресс локальный, без регистрации и персональных данных, не синхронизируется между устройствами.</p>${btn('Скачать прогресс JSON','export','soft full')}${btn('Восстановить из JSON','import','soft full')}<input type="file" accept="application/json,.json" data-import hidden>${btn('Сбросить прогресс','reset','danger full')}</div><div class="bl-rail-card"><h3>Последние занятия</h3>${state.sessions.slice(-8).reverse().map(x=>`<p><b>${E(C.modeNames[x.mode])}</b><br>${E(x.day)} · ${x.correct}/${x.graded} верных</p>`).join('')||'<p>Пока нет занятий.</p>'}</div></aside></div></div>`;motion.stats();focus($('.bl-stats h1'))}
function printable(q,i,showPrompt=true){return `<div class="bl-sheet-q">${showPrompt?`<div class="bl-sheet-title">${i+1}. ${E(q.prompt)} <small>${E(C.types[q.type])}</small></div>`:''}${['single','multi','order'].includes(q.type)?`<ol type="a">${C.shuffle(C.options(q),C.random('print-'+q.key)).map(o=>`<li>${E(o)}</li>`).join('')}</ol>`:q.type==='match'?`<p>${C.normalMatch(q).map(p=>p[0]).map(E).join(' · ')}</p><p>Варианты: ${C.shuffle([...new Set(C.normalMatch(q).map(p=>p[1]))],C.random(q.key)).map(E).join(' · ')}</p><div class="bl-write-line"></div>`:'<div class="bl-write-line"></div>'}</div>`}
function renderTeacher(go=false){view='teacher';if(!teacher)return renderHome();route('teacher',{mode:'teacher'});let t=teacher;if(t.project){let q=t.items[t.index];app.innerHTML=`<div class="bl-project"><div class="bl-topbar">${btn('← К листу','exit-project','ghost')}${label('ПРОЕКТОР · '+(t.index+1)+'/'+t.items.length)}${btn('На весь экран','fullscreen','ghost')}</div><div class="bl-project-content"><span class="bl-kicker">${E(C.types[q.type])} · ${E(topics.get(q.topic).title)}</span><p class="bl-project-help">← → — листать · Пробел — показать ответ · Esc — выход</p><h1>${E(q.prompt)}</h1>${printable(q,t.index,false)}${t.reveal?`<div class="bl-feedback pass"><b>${E(C.reveal(q))}</b><p>${E(q.explanation)}</p></div>`:''}<div class="bl-actions">${btn('← Предыдущий','project-prev','soft')}${btn(t.reveal?'Скрыть ответ':'Показать ответ','project-reveal','primary')}${btn('Следующий →','project-next','soft')}</div></div></div>`;motion.teacher(t);if(go)focus($('.bl-project h1'));return}app.innerHTML=`<div class="bl-wrap bl-teacher"><div class="bl-noprint">${topbar('Методический режим · без записи XP')}<h1>Лист заданий</h1><p>Тренировочные задания для занятия и подготовки. Можно распечатать с отдельным ключом или вывести на проектор.</p><div class="bl-actions">${btn('Печать / PDF','print','primary')}${btn(t.answers?'Убрать ключ':'Добавить ключ ответов','toggle-key','soft')}${btn('Проектор','project','soft')}${btn('Новый вариант','regenerate','ghost')}</div></div><article class="bl-sheet" id="teacher-sheet"><h2>Биология · Тренировочные задания</h2><p>Фамилия, имя __________________________ Класс ____ Дата ________</p><p>Авторские тренировочные задания · ${t.items.length} · не официальный олимпиадный вариант</p>${t.items.map((q,i)=>printable(q,i)).join('')}${t.answers?`<section class="bl-key"><h2>Ключ для педагога</h2>${t.items.map((q,i)=>`<p><b>${i+1}.</b> ${E(C.reveal(q))}. ${E(q.explanation)}</p>`).join('')}</section>`:''}</article></div>`;motion.teacher(t);if(go)focus($('.bl-teacher h1'))}
app.addEventListener('change',async e=>{let a=e.target;if(a.matches('[data-import]')){try{const f=a.files?.[0];if(!f)return;if(f.size>4000000)throw Error();const raw=JSON.parse(await f.text());if(raw.version!==C.VERSION)throw Error();let n=C.normalize(raw);n.active=null;n.answers=Object.fromEntries(Object.entries(n.answers).filter(([k,r])=>qs.has(k)&&r&&Number.isFinite(r.attempts)&&r.attempts>=0&&Number.isFinite(r.correct)&&r.correct>=0&&r.correct<=r.attempts&&Number.isFinite(r.xp)&&r.xp>=0&&Number.isFinite(r.due)&&Number.isFinite(r.streak)));n.cards=Object.fromEntries(Object.entries(n.cards).filter(([k,r])=>cards.has(k)&&r&&Number.isFinite(r.due)&&Number.isFinite(r.streak)));n.sessions=n.sessions.filter(r=>r&&/^\d{4}-\d{2}-\d{2}$/.test(r.day)&&modes.includes(r.mode)&&Number.isFinite(r.graded)&&Number.isFinite(r.correct));n.daily=Object.fromEntries(Object.entries(n.daily).filter(([k,v])=>/^\d{4}-\d{2}-\d{2}$/.test(k)&&v&&Array.isArray(v.keys)&&v.keys.every(q=>qs.has(q))));if(confirm('Заменить прогресс данными из файла? Текущее занятие закроется.')){state=n;save();renderStats();toast('Прогресс восстановлен.')}}catch{toast('Не удалось прочитать файл прогресса.')}finally{a.value=''}return}if(a.matches('[data-cat-grade]')){catalogGrade=a.value;state.preferences.grade=a.value;visibleRows=5;save();refreshCatalog();return}if(a.matches('[data-set]')){let k=a.dataset.set;setup[k]=a.value;if(['grade','section'].includes(k)){setup.topic='all';state.preferences[k]=a.value;save()}configMore=!!$('.ws-settings')?.open;renderConfig();app.querySelector('[data-set="'+k+'"]')?.focus({preventScroll:true});return}if(view==='session'&&a.matches('[name=answer],[data-match],[data-free]')){if(a.matches('[data-match]'))a.parentElement.querySelector('.bl-match-preview').textContent=a.value;collect()}});
app.addEventListener('input',e=>{if(e.target.matches('[data-cat-find]')){catalogQuery=e.target.value;visibleRows=5;refreshCatalog()}else if(view==='session'&&e.target.matches('[data-free]'))collect()});app.addEventListener('keydown',e=>{if(view==='session'&&e.key==='Enter'&&e.target.matches('[data-free]')&&active()?.mode!=='exam'){e.preventDefault();check()}});
app.addEventListener('click',e=>{let b=e.target.closest('[data-act]');if(!b)return;let a=b.dataset.act,s=active();
 if(b.tagName==='A'){if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault()}
 if(a==='catalog'){if(view==='home'){route('home',{catalog:true,grade:catalogGrade,section:catalogScope});sectionScroll();}else renderHome(false,true);return}
 if(a==='more-topics'){const old=visibleRows;visibleRows+=5;refreshCatalog();$('#topic-list .ws-row:nth-child('+(old+1)+') h3 a')?.focus({preventScroll:true});return}
 if(a==='clear-catalog'){catalogGrade='all';catalogScope='all';catalogQuery='';visibleRows=5;state.preferences.grade='all';save();renderHome(false,true);return}
 if(a==='quick'){setup={...setup,grade:catalogGrade,section:catalogScope,topic:'all',type:'all',difficulty:'basic',limit:5,query:''};begin('practice');return}
 if(a==='home'||a==='pause'){save();renderHome(true,a==='home');return}
 if(a==='mode'){setup={...setup,mode:b.dataset.mode,grade:catalogGrade,section:catalogScope,topic:'all',type:'all',difficulty:'all',query:'',limit:b.dataset.mode==='teacher'||b.dataset.mode==='exam'?10:5};configMore=false;renderConfig(true);return}
 if(a==='start'){begin();return}if(a==='learn-topic'||a==='practice-topic'||a==='errors-topic'){setup.type=setup.difficulty='all';setup.limit=6;setup.topic=b.dataset.topic;setup.grade=setup.section='all';setup.query='';let t=topics.get(setup.topic);if(a==='learn-topic'){setup.mode='learn';showTheory(t)}else begin(a==='errors-topic'?'errors':'practice',{topic:t});return}if(a==='start-theory'||a==='topic-cards'){begin(a==='topic-cards'?'cards':'practice',{topic:getTopic()});return}if(a==='daily'||a==='review'){setup.topic=setup.grade=setup.section='all';setup.query='';begin(a);return}if(a==='resume'){renderSession(true);return}if(a==='discard'){if(confirm('Закрыть занятие? Уже проверенные ответы сохранятся.')){state.active=null;save();renderHome()}return}if(a==='stats'){renderStats();return}if(a==='retry'){begin('errors',{keys:wrongKeys(result)});return}
 if(a==='reset'){if(confirm('Удалить весь прогресс, историю и XP? Отменить нельзя.')){state=C.fresh();save();renderStats()}return}if(a==='export'){let u=URL.createObjectURL(new Blob([JSON.stringify({...state,active:null},null,2)],{type:'application/json'})),d=document.createElement('a');d.href=u;d.download='biolab-progress-'+C.today()+'.json';d.click();setTimeout(()=>URL.revokeObjectURL(u),1000);return}
 if(a==='import'){$('[data-import]')?.click();return}if(a==='print'){window.print();return}if(a==='toggle-key'){teacher.answers=!teacher.answers;renderTeacher();return}if(a==='regenerate'){teacher.items=C.choose(selected({query:''}),state,{...setup,mode:'teacher'});teacher.index=0;renderTeacher(true);return}if(a==='project'){teacher.project=true;teacher.index=0;teacher.reveal=false;renderTeacher(true);return}if(a==='exit-project'){if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});teacher.project=false;renderTeacher(true);return}if(a==='fullscreen'){document.documentElement.requestFullscreen?.().catch(()=>toast('Полноэкранный режим недоступен.'));return}if(a==='project-reveal'){teacher.reveal=!teacher.reveal;renderTeacher();return}if(a==='project-next'||a==='project-prev'){teacher.index=Math.max(0,Math.min(teacher.items.length-1,teacher.index+(a==='project-next'?1:-1)));teacher.reveal=false;renderTeacher(true);return}
 if(!s)return;if(a==='check'){check();return}if(a==='next'){next();return}if(a==='submit'){submit();return}if(a==='prev'&&s.mode==='exam'){collect();s.index=Math.max(0,s.index-1);renderSession(true);return}if(a==='jump'){let i=Number(b.dataset.i);if(s.mode==='exam'){collect();s.index=i;renderSession(true)}else if(!cardMode(s)&&i<=s.index&&s.results[i]){s.index=i;renderSession(true)}return}
 if(a==='hint'&&!s.results[s.index]){collect();s.hinted[item(s).key]=true;save();renderSession();return}if(a==='skip'&&!s.results[s.index]){s.results[s.index]={key:item(s).key,skipped:true};save();next();return}if(a==='flip'){s.flipped=true;save();renderSession();return}if(a==='card-yes'||a==='card-no'){cardGrade(a==='card-yes');return}
 if(a==='confirm-order'){s.orderTouched??={};s.orderTouched[item(s).key]=true;save();renderSession();return}if(['up','down'].includes(a)){let q=item(s),ar=s.responses[q.key],i=Number(b.dataset.i),j=i+(a==='up'?-1:1);if(!s.results[s.index]&&q.type==='order'&&j>=0&&j<ar.length){[ar[i],ar[j]]=[ar[j],ar[i]];s.orderTouched??={};s.orderTouched[q.key]=true;save();renderSession();$('[data-act="'+a+'"][data-i="'+j+'"]')?.focus()}}
});
document.addEventListener('keydown',e=>{if(view!=='teacher'||!teacher?.project||e.target.matches('input,select,textarea,button'))return;let acts={ArrowRight:'project-next',ArrowLeft:'project-prev',' ':'project-reveal',Escape:'exit-project'},a=acts[e.key];if(a){e.preventDefault();app.querySelector('[data-act="'+a+'"]')?.click()}});
if(bank.issues.length)console.warn('Invalid bank entries',bank.issues);
if(!ts.length){app.innerHTML='<div class="bl-wrap bl-empty"><h1>Тренажёр временно недоступен</h1><p>Не удалось загрузить банк. Учебные документы в библиотеке.</p><a href="materials.html">Библиотека →</a></div>';return}
if(params.get('resume')==='1'&&active())renderSession(true);
else if(params.get('mode')==='stats')renderStats();
else if(setup.mode==='learn'&&topics.has(setup.topic))showTheory(topics.get(setup.topic));
else if(params.has('mode')&&modes.includes(params.get('mode'))&&setup.mode!=='learn'){
 if(setup.mode==='teacher'||setup.mode==='exam')setup.limit=10;if(grades.includes(Number(params.get('grade')))&&setup.topic==='all')setup.grade=String(params.get('grade'));
 if(params.get('configure')==='1')renderConfig();else if(setup.mode==='practice'&&!active()){if(topics.has(setup.topic))setup.limit=6;else setup.difficulty='basic';begin('practice',{topic:topics.get(setup.topic)})}
 else if(setup.mode==='practice'&&active()&&!topics.has(setup.topic))renderSession(true);else renderConfig()
}else renderHome(false,params.get('mode')==='learn'||location.hash==='#catalog',location.hash==='#catalog');
firstPaint=false;
window.BioStudy={stats:metric,validate:()=>bank.issues.slice()};
})();
