/* Original schematic overlays. Pin and leader coordinates share the 640 × 370 illustration plane. */
(() => {
'use strict';
const $=s=>document.querySelector(s),$$=s=>Array.from(document.querySelectorAll(s));
const section=(name,text,tip,point,pin)=>({name,text,tip,point,pin});
const species={
 fish:{name:'Речной окунь',latin:'Perca fluviatilis',view:'вид сбоку',num:'01',intro:'Как устроена рыба, которая чувствует движение воды даже без зрения?',
 outside:[
 section('Жаберная крышка','Костная пластинка прикрывает нежные жабры. Когда рот и крышки движутся согласованно, через жабры проходит вода.','Найди костную пластинку, которая защищает дыхательный орган.',[163,199],[113,120]),
 section('Грудной плавник','Парные грудные плавники расположены сразу позади жаберных крышек. С их помощью окунь маневрирует и притормаживает.','Найди парный плавник, которым рыба помогает себе поворачивать.',[213,219],[179,299]),
 section('Боковая линия','Под цепочкой пор лежит чувствительный канал. Его рецепторы улавливают местное движение воды, даже когда предмета ещё не видно.','Найди орган чувств, который воспринимает колебания воды.',[365,150],[391,65]),
 section('Хвостовой плавник','Мышцы туловища сгибают тело из стороны в сторону. Хвостовой плавник передаёт это движение воде и помогает окуню продвигаться вперёд.','Найди плавник, который вместе с туловищем даёт основную тягу.',[576,188],[548,267])],
 inside:[
 section('Жабры','Под крышкой лежат жаберные дуги с лепестками. Через их тонкие поверхности кислород из воды переходит в кровь, а углекислый газ выходит из крови.','Найди орган, через который кислород из воды поступает в кровь.',[158,195],[108,119]),
 section('Сердце','Сердце лежит с брюшной стороны за жабрами. В школьной схеме выделяют две основные камеры: предсердие и желудочек. От сердца кровь идёт к жабрам.','Найди орган, который направляет кровь к жабрам.',[177,234],[156,287]),
 section('Плавательный пузырь','Наполненный газом пузырь находится ближе к спине, над кишечником. Он помогает окуню удерживать глубину, не расходуя всё время силы на плавание.','Найди орган, который помогает удерживать глубину.',[336,161],[381,66]),
 section('Кишечник','Сюда из желудка переходит пища. В кишечнике пищеварение продолжается, а продукты расщепления всасываются в организм.','Найди отдел пищеварительного тракта, где всасываются питательные вещества.',[295,225],[361,297])]},
 frog:{name:'Взрослая лягушка',latin:'Rana sp.',view:'вид со спины',num:'02',intro:'Как одно тело приспособлено и к прыжку на суше, и к плаванию?',
 outside:[
 section('Глаза','Выпуклые глаза расположены высоко на голове. Лягушка может видеть над поверхностью, когда большая часть тела остаётся в воде.','Найди парный орган зрения, выступающий над поверхностью головы.',[267,80],[201,44]),
 section('Барабанная перепонка','Позади глаза у многих лягушек заметен округлый диск. Перепонка воспринимает звуковые колебания и передаёт их в среднее ухо.','Найди наружную мембрану, которая воспринимает звук.',[388,112],[459,82]),
 section('Влажная кожа','Через тонкую влажную кожу происходит газообмен. Это дополняет дыхание лёгкими; если кожа высыхает, такой обмен затрудняется.','Найди поверхность тела, которая участвует в дыхании наряду с лёгкими.',[320,171],[391,178]),
 section('Задняя конечность','Длинные задние ноги дают толчок при прыжке. У водных и полуводных лягушек перепонки между пальцами увеличивают площадь гребка.','Найди конечность, которая даёт сильный толчок при прыжке.',[206,217],[134,228])],
 inside:[
 section('Лёгкие','У взрослой лягушки два лёгких. На рисунке они расположены по бокам от сердца. Воздух поступает в них благодаря движениям дна ротовой полости.','Найди парные органы воздушного дыхания.',[359,161],[434,123]),
 section('Сердце','Два предсердия принимают кровь, а один желудочек выталкивает её в сосуды. Кровообращение связано и с лёгкими, и с кожей.','Найди орган с двумя предсердиями и одним желудочком.',[319,148],[231,99]),
 section('Печень','Крупная многолопастная печень вырабатывает желчь; та участвует в переваривании жиров. В живом организме печень частично скрывает другие органы.','Найди орган, который вырабатывает желчь.',[320,188],[419,230]),
 section('Тонкая кишка','Петли кишечника занимают часть полости туловища. В тонкой кишке переваривание продолжается, а питательные вещества всасываются.','Найди отдел, в котором всасывается основная часть питательных веществ.',[310,234],[231,296])]}};
const svgNs='http://www.w3.org/2000/svg';
const p=(d,fill='none',stroke='none',w=1,more='')=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" '+more+'/>';
const group=(id,content)=>'<g class="vt-body-group" data-organ="'+id+'">'+content+'</g>';
const cavity=(d)=>p(d,'#eee8cf','#608168',1.8,'fill-opacity=".87" stroke-dasharray="4 3"');
function fishOrgans(){
 let gill='';
 for(let i=0;i<4;i++){
  const x=146+i*5;gill+=p('M'+x+' '+(169+i*2)+' Q'+(x+22)+' 191 '+(x+5)+' '+(220+i),'none','#8d6350',2.2);
  for(let j=0;j<15;j++){let t=j/14,y=172+t*45,jx=x+12*Math.sin(Math.PI*t);gill+=p('M'+jx+' '+y+'q-5 -1 -9 -6','none',i%2?'#ba7862':'#d49c78',1.9)}
 }
 let wrink='';for(let n=0;n<15;n++){let x=237+n*10;wrink+=p('M'+x+' '+(157-4*Math.cos(n/9))+'q-8 9 -3 12','none','#76908a',.85)}
 let gut='M219 208C239 205 237 230 254 233Q268 234 269 217Q271 206 283 210Q291 213 289 233Q288 241 300 241Q310 240 312 221Q315 208 326 213Q336 218 332 233Q330 241 343 238Q361 237 375 234';
 return cavity('M128 182Q158 144 233 142Q327 126 420 160Q449 169 448 184Q447 213 387 236Q311 266 232 254Q168 252 142 224Q126 210 128 182Z')+
 group(2,p('M217 163C239 145 302 144 348 148Q395 150 416 162Q422 169 398 175Q363 179 327 176Q267 173 219 178Q205 174 217 163Z','#b0c4b2','#557d76',2.1)+wrink+p('M229 159Q291 143 374 158','none','#dfe4c6',2.4))+
 group(3,p(gut,'none','#846749',8.5)+p(gut,'none','#d0a570',5.4)+p('M218 207Q236 205 239 220','none','#eed0a0',1.3))+
 group(0,gill)+group(1,p('M169 226Q163 223 160 227Q158 232 165 236Q171 243 179 247Q186 242 186 233Q191 229 187 223Q183 218 179 224L176 226Z','#b37761','#865945',1.6)+p('M181 226Q181 219 177 215','none','#a47d62',3)+p('M169 230Q177 230 179 237','none','#ce9b78',1.5));
}
function frogOrgans(){
 let lung='';
 for(let side=0;side<2;side++){
 let c=p('M283 140C272 139 269 157 274 177Q279 190 288 194Q297 189 298 171Q299 149 288 139Z','#c3b487','#82795d',1.7);
 for(let i=0;i<5;i++)c+=p('M281 '+(147+8*i)+'q7 3 12 -1m-6 1q0 5 -3 8','none','#9e906f',.95);
 lung+='<g'+(side?' transform="translate(640 0) scale(-1 1)"':'')+'>'+c+'</g>'}
 const gut='M285 212Q275 222 283 232Q289 238 299 222Q305 213 312 217Q319 220 309 230Q298 242 308 246Q315 248 326 234Q341 218 346 228Q352 238 332 250Q320 259 320 265';
 return cavity('M320 116Q355 115 373 144Q382 167 370 211Q358 247 324 275Q302 269 284 248Q257 209 260 165Q262 124 300 118Z')+
 group(0,lung)+group(3,p(gut,'none','#967650',8)+p(gut,'none','#cfb185',5)+p('M288 210Q283 210 281 217','none','#dcc194',4))+
 group(2,p('M281 180Q298 164 319 176Q341 164 357 179Q367 194 349 211Q343 209 338 194Q334 208 322 214Q313 213 310 200Q301 213 285 217Q271 206 281 180Z','#ac9166','#806a50',1.8)+p('M319 180Q317 190 309 200m30 -17q1 7 -1 11','none','#8c7757',1.4))+
 group(1,p('M321 144Q314 138 307 143Q300 136 305 131Q312 125 319 137Q325 126 334 132Q339 141 331 145Q327 161 319 166Q311 163 306 147Z','#b67f69','#855f51',1.8)+p('M318 143q-1 -13 3 -19m-2 7q-5 -5 -11 -5m12 6q5 -5 9 -5','none','#a7826b',3)+p('M310 147Q319 143 328 148','none','#deb396',1.5));
}
const s={id:'fish',mode:'outside',active:0,quiz:null};const el={
 name:$('#v-name'),intro:$('#v-intro'),pic:$('#v-figure'),org:$('#v-organs'),line:$('#v-leaders'),pins:$('#v-pins'),choices:$('#v-choices'),card:$('#v-card'),quiz:$('#v-quiz'),task:$('#v-task-title'),desc:$('#v-task-desc'),feedback:$('#v-feedback'),stage:$('#v-stage')};
const data=()=>species[s.id],arr=()=>data()[s.mode],num=i=>String(i+1).padStart(2,'0');
function place(btn,x,y){btn.style.left=x/640*100+'%';btn.style.top=y/370*100+'%'}
const rounds={fish:0,frog:0};const initial={fish:[['outside',2],['inside',1],['inside',2]],frog:[['outside',1],['inside',0],['inside',2]]};
function chooseTasks(){
 const base=initial[s.id],n=rounds[s.id]++;
 return base.map(([layer,i])=>[layer,(i+n)%4]);
}
function paintMode(animate=false){
 const m=data();el.name.textContent=m.name;el.intro.textContent=m.intro;$('#v-latin').textContent=m.latin;$('#v-view').textContent=m.view+(s.mode==='inside'?' · условная проекция':'');$('#v-num').textContent='ТАБЛИЦА '+m.num;
 $$('.vt-switch a').forEach(a=>a.hash==='#'+s.id?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));
 $$('.vt-modes button').forEach(b=>b.setAttribute('aria-pressed',String(s.mode===b.dataset.mode)));
 const src='assets/vertebrate-'+s.id+'.svg';if(el.pic.getAttribute('src')!==src)el.pic.src=src;
 el.pic.alt='Учебный рисунок: '+m.name.toLowerCase()+', '+m.view;
 el.org.innerHTML=s.id==='fish'?fishOrgans():frogOrgans();el.stage.classList.toggle('vt-inner',s.mode==='inside');
 el.line.replaceChildren();el.pins.replaceChildren();el.choices.replaceChildren();
 arr().forEach((x,i)=>{
  const [a,b]=x.point,[c,d]=x.pin;const bend=a+(c-a)*.38;
  const ln=document.createElementNS(svgNs,'path');ln.setAttribute('d','M '+a+' '+b+' L '+bend+' '+b+' L '+c+' '+d);ln.setAttribute('class','vt-lin');ln.dataset.part=i;
  const dot=document.createElementNS(svgNs,'circle');dot.setAttribute('cx',a);dot.setAttribute('cy',b);dot.setAttribute('r',2.5);dot.setAttribute('class','vt-lin vt-hit');dot.dataset.part=i;el.line.append(ln,dot);
  const pin=document.createElement('button');pin.type='button';pin.className='vt-pin';pin.dataset.index=i;pin.textContent=String(i+1);pin.setAttribute('aria-label',s.quiz?'Отметка '+(i+1):'Показать: '+x.name);place(pin,c,d);el.pins.append(pin);
  const row=document.createElement('button'),idx=document.createElement('span');row.type='button';row.className='vt-choice';row.dataset.index=i;idx.textContent=String(i+1);idx.setAttribute('aria-hidden','true');row.append(idx,document.createTextNode(s.quiz?'Отметка '+(i+1):x.name));el.choices.append(row);
 });
 choose(s.quiz?-1:s.active);
 if(animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&el.card.animate)el.card.animate([{opacity:.55},{opacity:1}],{duration:220});
}
function choose(i){
 s.active=i;const cur=arr()[i];$$('.vt-pin,.vt-choice').forEach(b=>b.setAttribute('aria-pressed',String(i===Number(b.dataset.index))));
 $$('.vt-lin').forEach(n=>n.classList.toggle('vt-sel',Number(n.dataset.part)===i));$$('.vt-body-group').forEach(g=>g.classList.toggle('vt-hi',Number(g.dataset.organ)===i));
 $('#v-key-kicker').textContent=s.quiz?'Задание '+(s.quiz.step+1)+' из 3':'Указатель деталей';
 $('#v-count').textContent=s.quiz?'по рисунку':num(i)+' / 04';
 $('#v-part').textContent=s.quiz?'Найди на рисунке':cur.name;$('#v-text').textContent=s.quiz?arr()[s.quiz.tasks[s.quiz.step][1]].tip:cur.text;
}
function normalTask(){
 s.quiz=null;el.task.textContent='Сможешь найти без подсказки?';el.desc.textContent='Три коротких задания на этом рисунке. Найди нужную деталь по её функции.';el.feedback.textContent='';el.quiz.innerHTML='Проверить себя <span aria-hidden="true">↗</span>';
}
function startStep(){
 const [mode]=s.quiz.tasks[s.quiz.step];s.mode=mode;s.quiz.answered=false;el.feedback.textContent='';el.task.textContent='Наблюдение '+(s.quiz.step+1)+' из 3';el.desc.textContent='Выбери номер на рисунке или в списке отметок. Можно пробовать несколько раз.';el.quiz.textContent='Завершить проверку';paintMode();
}
function quizChoice(i){
 if(s.quiz.answered)return;
 const expected=s.quiz.tasks[s.quiz.step][1],cur=arr()[expected];choose(i);
 const hint=$('#v-text');
 if(i!==expected){s.quiz.missed=true;hint.textContent=cur.tip+' Пока не эта отметка. Попробуй ещё раз.';el.feedback.textContent='Пока не эта отметка. Попробуй ещё раз.';return}
 s.quiz.answered=true;if(!s.quiz.missed)s.quiz.first++;s.quiz.missed=false;
 $('#v-part').textContent='Верно: '+cur.name.toLowerCase();hint.textContent=cur.text;
 el.feedback.textContent='Верно! '+cur.name+'.';el.quiz.textContent=s.quiz.step===2?'Посмотреть итог':'Следующее задание →';
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&el.quiz.animate)el.quiz.animate([{opacity:.3},{opacity:1}],{duration:230});
}
function route(){
 const id=location.hash==='#frog'?'frog':'fish';s.id=id;document.body.dataset.specimen=id;s.active=0;s.mode='outside';normalTask();paintMode();document.title=data().name+' · Анатомический атлас · Ресурсный центр «Биология»';
}
function onPick(e){
 const b=e.target.closest('[data-index]');if(!b)return;const i=Number(b.dataset.index);s.quiz?quizChoice(i):choose(i);
}
el.pins.addEventListener('click',onPick);el.choices.addEventListener('click',onPick);
$$('.vt-modes button').forEach(b=>b.addEventListener('click',()=>{if(!s.quiz&&s.mode===b.dataset.mode)return;normalTask();s.mode=b.dataset.mode;s.active=0;paintMode(true)}));
el.quiz.addEventListener('click',()=>{
 if(!s.quiz){s.quiz={step:0,first:0,missed:false,answered:false,tasks:chooseTasks()};startStep();el.choices.firstElementChild.focus();return}
 if(!s.quiz.answered){s.active=0;normalTask();paintMode();return}
 if(s.quiz.step<2){s.quiz.step++;startStep();el.choices.firstElementChild.focus();return}
 const got=s.quiz.first;s.active=0;normalTask();paintMode();el.task.textContent='Наблюдение завершено';el.desc.textContent='Все три детали найдены. С первой попытки: '+got+' из 3.';el.feedback.textContent='Можно повторить проверку или выбрать другую модель.';el.quiz.textContent='Попробовать снова';
});
$('.lookup')?.addEventListener('keydown',e=>{if(e.key==='Escape'&&e.currentTarget.open){e.preventDefault();e.currentTarget.close()}});
addEventListener('hashchange',()=>{if(['#frog','#fish',''].includes(location.hash))route()});route();
})();
