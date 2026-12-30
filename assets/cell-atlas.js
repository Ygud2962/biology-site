/* Original diagram drawn in layers. Each visible part has a corresponding,
   keyboard-accessible list button; specimen data also drives the exercises. */
(() => {
'use strict';
const $=s=>document.querySelector(s);
const O={
 wall:['Клеточная стенка','Граница и опора','Прочная оболочка снаружи от мембраны. Целлюлозные волокна придают клетке форму и помогают ей выдерживать давление изнутри.','Наружный ребристый ободок толще мембраны.'],
 membrane:['Мембрана','Избирательная граница','Плазматическая мембрана отделяет содержимое клетки от среды и избирательно пропускает вещества. Она состоит из двойного слоя липидов с белками.','У клетки листа мембрана проходит непосредственно под стенкой.'],
 vacuole:['Центральная вакуоль','Запас и давление','Полость с клеточным соком, окружённая собственной мембраной. Накопление воды помогает поддерживать тургор: содержимое клетки давит на стенку.','В зрелой клетке листа вакуоль занимает большую часть объёма.'],
 nucleus:['Ядро','Хранение информации','Бо́льшая часть ДНК клетки находится в ядре. Ядерная оболочка с порами отделяет его содержимое от цитоплазмы.','Тёмное ядрышко внутри ядра участвует в образовании субъединиц рибосом.'],
 chloroplast:['Хлоропласт','Преобразование энергии','В хлоропласте идёт фотосинтез. Хлорофилл в мембранах тилакоидов поглощает свет; его энергия используется для образования органических веществ.','Стопки дисков внутри хлоропласта называются гранами.'],
 mito:['Митохондрия','Клеточное дыхание','При аэробном дыхании в митохондриях образуется большая часть АТФ клетки. Внутренняя мембрана образует складки, увеличивающие её поверхность.','Складки внутренней мембраны называются кристами.'],
 er:['Шероховатая ЭПС','Синтез и транспорт','На мембранах шероховатой эндоплазматической сети расположены рибосомы. Здесь синтезируются, в частности, белки для мембран и выделения из клетки.','Ищите уплощённые мембраны с мелкими точками рядом с ядром.'],
 golgi:['Аппарат Гольджи','Сортировка и упаковка','Стопки уплощённых мембран изменяют и сортируют поступившие молекулы. От краёв отходят пузырьки, которые переносят их дальше.','В отличие от шероховатой ЭПС, поверхность этих стопок не усеяна рибосомами.'],
 lysosome:['Лизосома','Внутриклеточное расщепление','Мембранный пузырёк содержит ферменты, которые расщепляют крупные молекулы и изношенные части клетки.','В клетках растений сходную роль могут выполнять вакуоли.']
};
const models={
 plant:{name:'Растительная клетка',path:'M103 169 Q106 146 139 132 L303 65 Q346 48 395 62 L560 103 Q605 115 617 148 Q628 182 611 211 L543 283 Q530 295 498 304 L382 337 Q352 345 310 332 L150 285 Q119 275 110 246 L96 202 Q91 182 103 169Z',h:26,ids:['wall','membrane','vacuole','nucleus','chloroplast','mito','er','golgi'],
  pins:{wall:[551,289,597,305,0],membrane:[563,247,652,246,1],vacuole:[359,184,385,188,2],nucleus:[177,177,106,129,2],chloroplast:[231,122,199,74,2],mito:[430,103,491,70,2],er:[195,229,128,288,2],golgi:[478,227,505,249,2]},
  tasks:[['Какая часть снаружи от мембраны поддерживает форму клетки?','wall'],['Найдите органоид со стопками тилакоидов.','chloroplast'],['Где накапливается клеточный сок?','vacuole'],['Где при клеточном дыхании образуется большая часть АТФ?','mito']]},
 animal:{name:'Животная клетка',path:'M107 171 C99 137 123 108 182 102 C240 95 249 79 296 63 C343 48 379 67 422 76 C463 86 514 80 563 104 C608 127 636 155 620 183 C607 211 579 221 562 253 C542 288 515 311 461 312 C417 312 394 329 347 336 C294 343 264 321 231 310 C201 301 150 302 123 280 C97 262 102 239 94 214 C88 191 109 183 107 171Z',h:15,ids:['membrane','nucleus','er','golgi','mito','lysosome'],
  pins:{membrane:[577,241,643,242,0],nucleus:[287,173,302,95,2],er:[231,171,145,125,2],golgi:[457,209,512,237,2],mito:[482,132,541,83,2],lysosome:[234,260,208,310,2]},
  tasks:[['Найдите структуру, в которой хранится бо́льшая часть ДНК.','nucleus'],['Где сортируются белки и формируются транспортные пузырьки?','golgi'],['Какие мембраны покрыты прикреплёнными рибосомами?','er'],['Какой органоид расщепляет изношенные части клетки?','lysosome']]}
};
let type=new URLSearchParams(location.search).get('type')==='animal'?'animal':'plant', selected='nucleus', split=false, quiz=false,qN=0,won=false;
const svg=$('#ca-svg'), stage=$('#cell-explorer'),readout=$('#ca-readout'),parts=$('#ca-parts'),result=$('#ca-outcome'),next=$('#ca-next');
function circle(cx,cy,r,style){return '<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" '+style+'/>'}
function path(d,style){return '<path d="'+d+'" '+style+'/>'}
function seeded(n){let v=n;return()=>((v=(v*1664525+1013904223)>>>0)/4294967296)}
function defs(d){
const lg=(id,stops,vec='x2="0" y2="1"')=>'<linearGradient id="'+id+'" '+vec+' gradientUnits="objectBoundingBox">'+stops.map((s,i)=>'<stop offset="'+i/(stops.length-1)+'" stop-color="'+s+'"/>').join('')+'</linearGradient>';
const rg=(id,stops)=>'<radialGradient id="'+id+'" cx=".33" cy=".22" r=".92">'+stops.map((s,i)=>'<stop offset="'+i/(stops.length-1)+'" stop-color="'+s+'"/>').join('')+'</radialGradient>';
return '<defs><clipPath id="ca-clip">'+path(d,'')+'</clipPath>'+lg('ca-rind',['#f8de9c','#a8bd6a','#67965f','#245e46'],'x1=".2" y1="0" x2=".8" y2="1"')+lg('ca-wall-depth',['#527754','#8ba65e','#406746','#2e5140'])+rg('ca-pcyto',['#f2e59f','#c5dd98','#83c6a0','#438c89'])+rg('ca-acyto',['#ffe8bd','#f4bea9','#e99e9e','#b47da0'])+lg('ca-an-depth',['#bfa9be','#936e8d','#684862'])+rg('ca-vac',['#e5f9bd','#a5ead0','#5cc1be','#29969f'])+rg('ca-nuc',['#ffe6ae','#f1a184','#cc7e87','#935d77'])+rg('ca-nucdot',['#e8ae7e','#b56c74','#743d5a'])+rg('ca-chl',['#daff85','#afe375','#63a353','#2c6c4a'])+rg('ca-mito',['#fff0a8','#ffc37a','#db8655','#9b5c4c'])+rg('ca-lys',['#fdcfb0','#d39abb','#846291'])+lg('ca-er',['#ecd9f0','#baacd4','#8c7daa'])+lg('ca-go',['#fff1ba','#dbbc85','#a47963'])+
'<filter id="ca-shadow" x="-40%" width="190%" y="-45%" height="210%"><feGaussianBlur stdDeviation="9"/></filter><filter id="ca-soft" x="-40%" width="180%" y="-45%" height="220%"><feGaussianBlur stdDeviation="2"/></filter><pattern id="ca-ribs" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(20)"><path d="M0 0v7" stroke="#e1d494" opacity=".45" stroke-width="1.45"/></pattern><pattern id="ca-micro" width="57" height="49" patternUnits="userSpaceOnUse">'+Array.from({length:64},(_,i)=>{const r=seeded((i+1)*317519);return circle((r()*57).toFixed(2),(r()*49).toFixed(2),(.36+r()*.62).toFixed(2),i%3?'fill="#233f3b" opacity=".29"':'fill="#fbf2c6" opacity=".5"')}).join('')+'</pattern></defs>';
}
function org(id,x,y,rot,scale,body){return '<g class="ca-target" data-id="'+id+'" transform="translate('+x+' '+y+') rotate('+rot+') scale('+scale+')">'+body+'</g>'}
function mito(x,y,r,s){
const d='M-31 1Q-26-15-8-14C8-12 17-20 29-12Q44-3 34 10Q23 21 8 16C-3 11-14 21-24 16Q-36 13-31 1Z';
return org('mito',x,y,r,s,path(d,'transform="translate(1 3)" fill="#825c53" opacity=".64"')+path(d,'fill="url(#ca-mito)" stroke="#945944" stroke-width="1.8"')+path('M-26 5 C-21-10-15-10-17 0S-12 13-10 4S-10-8-4-8S0-1-1 6S5 11 6 4S6-10 13-10S17-5 15 2S19 11 21 4S22-9 28-8S32-2 31 4','fill="none" stroke="#9d5b4d" stroke-width="2.15" stroke-linecap="round"')+path('M-23-5Q-14-15-3-11M9-12q12-6 18-1','fill="none" stroke="#ffe2ac" opacity=".8" stroke-width="2"'));
}
function chl(x,y,r,s){
let discs='';for (let i=0;i<5;i++){let a=-21+i*10.2,b=Math.sin(i*1.3)*3;for(let j=0;j<3;j++)discs+='<ellipse cx="'+a+'" cy="'+(b+j*2.1)+'" rx="5.7" ry="2.3" fill="#638f57" stroke="#355f48" stroke-width=".95"/>'}
return org('chloroplast',x,y,r,s,'<ellipse cy="4" rx="37" ry="16.5" fill="#3e6b51"/><ellipse rx="37" ry="17" fill="url(#ca-chl)" stroke="#507b47" stroke-width="1.7"/><ellipse rx="32" ry="13.8" fill="none" stroke="#c7df92" opacity=".8"/>'+path('M-27 3q14-8 25-2t28-1','fill="none" stroke="#507d52" stroke-width="1.5"')+discs);
}
function nucleus(x,y,s){
let threads='';const rnd=seeded(32);
for(let i=0;i<36;i++){let a=rnd()*6.283,d=Math.sqrt(rnd()),xx=Math.cos(a)*47*d,yy=Math.sin(a)*33*d;threads+=path('M'+xx.toFixed(2)+' '+yy.toFixed(2)+'q5 -5 9 -1t7 0','fill="none" stroke="#ad6c75" stroke-width=".9" opacity=".58"')}
let pores='';for(let i=0;i<20;i++){let a=i*.314;pores+='<ellipse cx="'+(Math.cos(a)*63).toFixed(1)+'" cy="'+(Math.sin(a)*44).toFixed(1)+'" rx="2.2" ry="1.4" fill="#815972" stroke="#e8bca5" stroke-width=".65"/>'}
return org('nucleus',x,y,-8,s,'<ellipse cx="3" cy="6" rx="65" ry="47" fill="#8a766e" opacity=".32" filter="url(#ca-soft)"/><ellipse rx="65" ry="47" fill="url(#ca-nuc)" stroke="#ac817a" stroke-width="1.9"/><ellipse rx="60" ry="42" fill="none" stroke="#f4c4aa" stroke-width="1.9"/>'+threads+pores+'<ellipse cx="8" cy="0" rx="18" ry="14" fill="url(#ca-nucdot)" stroke="#a7706d" stroke-width="1.3"/><ellipse cx="4" cy="-4" rx="6" ry="3.4" fill="#fccb9c" opacity=".53"/>');
}
function er(x,y,r,s){
let b='';for(let i=0;i<5;i++){const yy=i*6,j=i%2*4;b+='<g transform="translate('+j+' '+yy+')">'+path('M-49 -11Q-36-21-18-18C-4-15 15-5 44-12Q40-3 22 0Q0 3-20-8Q-34-14-49-8Z','fill="url(#ca-er)" stroke="#756c90" stroke-width="1.5"');for(let k=0;k<9;k++)b+=circle(-40+k*9,-12+(k>2?Math.min(8,(k-2)*2):0),1.5,'fill="#565771"');b+='</g>'}
return org('er',x,y,r,s,b);
}
function golgi(x,y,r,s){
let b='';for(let i=0;i<6;i++){const xx=Math.sin(i*.8)*7,yy=i*6.2;b+='<g transform="translate('+xx+' '+yy+')">'+path('M-34 -10 C-14-17 3 4 33-10 Q39-11 37-6 C3 15-17-7-35-3 Q-41-5-34-10Z','fill="url(#ca-go)" stroke="#a37e64" stroke-width="1.5"')+'</g>'}for(const [a,c,z] of [[40,-5,4.6],[44,11,3],[36,24,3.8],[-42,10,3.5]])b+=circle(a,c,z,'fill="#d9b789" stroke="#9b775e" stroke-width="1.5"');
return org('golgi',x,y,r,s,b);
}
function lys(x,y,r){let b=circle(0,0,r,'fill="url(#ca-lys)" stroke="#936f93" stroke-width="1.5"');const rnd=seeded(46);for(let i=0;i<10;i++){const a=rnd()*6.28,d=rnd()*.78*r;b+=circle(Math.cos(a)*d,Math.sin(a)*d,.7+rnd()*1.4,'fill="#976b83" opacity=".8"')}return org('lysosome',x,y,0,1,b)}
function vac(){
const v='M249 162C241 132 265 112 302 105Q342 97 365 121C385 140 409 144 437 140C461 134 493 143 498 170Q511 194 486 205C466 214 448 203 431 221C407 241 422 267 397 284Q372 307 337 286C312 272 289 272 267 256Q242 238 251 216Q265 190 249 162Z';
return org('vacuole',0,0,0,1,path(v,'transform="translate(1 4)" fill="#508b88" opacity=".65"')+path(v,'fill="url(#ca-vac)" stroke="#6d9e9f" stroke-width="2.4"')+path('M260 146Q269 112 304 111T358 124M457 146Q487 145 494 165M398 279Q372 301 344 284','stroke="#ecf3ce" stroke-width="2.8" fill="none" opacity=".8"')+path('M266 226Q263 244 289 255M431 212q20-15 42-11','stroke="#d6edce" stroke-width="2" fill="none" opacity=".65"'));
}
function callout(id,i,p){
let [x,y,nx,ny]=p;
return '<g class="ca-call" data-id="'+id+'" aria-hidden="true">'+path('M'+x+' '+y+'L'+nx+' '+ny,'class="trace"')+circle(x,y,2.7,'fill="#f5f0c8" stroke="#18402f" stroke-width="1"')+circle(nx,ny,17,'class="focus-ring" fill="none" opacity="0"')+circle(nx,ny,13,'class="pin-ring"')+'<text x="'+nx+'" y="'+(ny+.8)+'" text-anchor="middle" dominant-baseline="central" class="pin-num">'+(i+1)+'</text>'+circle(nx,ny,19,'class="ca-hit"')+'</g>';
}
function draw(){
const m=models[type],plant=type==='plant',d=m.path,h=m.h;
const a=plant?.942:.983,tx=360*(1-a),ty=194*(1-a);
let base=path(d,'transform="translate(0 '+h+')" fill="url(#'+(plant?'ca-wall-depth':'ca-an-depth')+')" stroke="'+(plant?'#789364':'#9b7a8e')+'" stroke-width="3"')+path(d,'transform="translate(0 '+h+')" fill="url(#ca-ribs)" opacity="'+(plant?'.7':'.25')+'"')+path(d,'fill="url(#'+(plant?'ca-rind':'ca-an-depth')+')" stroke="'+(plant?'#cfca8b':'#d0b0b7')+'" stroke-width="3"');
base='<g data-id="'+(plant?'wall':'membrane')+'" class="ca-target">'+base+'</g>';
const faceStyle='fill="url(#'+(plant?'ca-pcyto':'ca-acyto')+')" stroke="'+(plant?'#654f71':'#935d7b')+'" stroke-width="'+(plant?'4':'4.3')+'"';
let cyt='<g transform="translate('+tx+' '+ty+') scale('+a+')">'+path(d,faceStyle)+'<g class="ca-target" data-id="membrane">'+path(d,'fill="none" stroke="transparent" stroke-width="7"')+'</g><g pointer-events="none" clip-path="url(#ca-clip)">'+path(d,'fill="url(#ca-micro)" opacity=".82"');
const rnd=seeded(plant?778:438);
for(let i=0;i<130;i++){
let x=96+530*rnd(),y=70+260*rnd(),r=.65+rnd()*1.6;
cyt+='<ellipse cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" rx="'+(r*1.4).toFixed(1)+'" ry="'+r.toFixed(1)+'" fill="'+(plant?'#426e66':'#82616f')+'" opacity="'+(.18+rnd()*.30).toFixed(2)+'"/>';
}
for(let i=0;i<36;i++){let x=105+500*rnd(),y=75+250*rnd();cyt+=path('M'+x.toFixed(1)+' '+y.toFixed(1)+'q8 -7 18 -2t14 -3','stroke="'+(plant?'#689285':'#b5879e')+'" stroke-width="1" opacity=".4" fill="none"')}
cyt+='</g></g>';
let inn=plant?vac()+er(173,215,10,.72)+nucleus(177,168,.70)+golgi(482,208,-18,.70)+mito(431,103,-2,.75)+mito(434,270,-22,.74)+chl(231,122,-22,.84)+chl(540,154,32,.95)+chl(263,285,12,.82)+chl(326,81,-7,.65):er(242,163,53,1.12)+er(338,236,-28,.79)+nucleus(308,177,1.04)+golgi(466,195,-18,1.01)+mito(482,132,12,1.04)+mito(185,219,-31,.81)+mito(383,278,20,.91)+mito(395,105,-9,.69)+lys(234,260,12)+lys(515,194,9)+lys(364,129,7);
const marks=[[],[],[]];m.ids.forEach((id,i)=>marks[m.pins[id][4]].push(callout(id,i,m.pins[id])));
svg.innerHTML=defs(d)+path(d,'transform="translate(0 34)" fill="#061d19" opacity=".7" filter="url(#ca-shadow)"')+'<g class="ca-guides" fill="none" stroke="#d1ddbc" stroke-width="1" stroke-dasharray="4 7" opacity="0"><path d="M146 158L146 246M554 147L554 235M356 258L356 346"/></g><g class="ca-svg-group ca-base">'+base+'</g><g class="ca-svg-group ca-matrix">'+cyt+'</g><g class="ca-svg-group ca-inner">'+inn+'</g>'+marks.map((v,i)=>'<g class="ca-svg-group ca-pins'+i+'">'+v.join('')+'</g>').join('');
svg.setAttribute('aria-label',m.name+' в разрезе. Части модели также доступны в списке.');
}
function moveLayers(){
svg.classList.toggle('is-split',split);
$('#ca-layers').textContent=split?'Соединить слои':'Раздвинуть слои';$('#ca-layers').setAttribute('aria-pressed',split);
}
const detailNames={wall:'Слои целлюлозных волокон',membrane:'Липидный бислой',vacuole:'Граница вакуоли: тонопласт',nucleus:'Оболочка с порами и ядрышко',chloroplast:'Граны: стопки тилакоидов',mito:'Складки внутренней мембраны',er:'Рибосомы на мембранах',golgi:'Стопка цистерн и пузырьки',lysosome:'Содержимое мембранного пузырька'};
function magnify(id){
 const preview=$('#ca-detail');let art='';
 switch(id){
 case 'nucleus':art=nucleus(0,0,.68);break;
 case 'chloroplast':art=chl(0,0,-12,1.14);break;
 case 'mito':art=mito(0,0,-12,1.18);break;
 case 'er':art=er(0,-7,-8,.88);break;
 case 'golgi':art=golgi(0,-9,-8,.91);break;
 case 'lysosome':art=lys(0,0,22);break;
 case 'vacuole':art='<g transform="translate(-120 -65) scale(.32)">'+vac()+'</g>';break;
 case 'wall':for(let j=0;j<3;j++){art+='<g transform="translate(0 '+(j*12-12)+') skewY(-7)">';for(let i=0;i<13;i++){let k=-50+i*8;art+=path('M'+k+' 5l16 -9','stroke="'+(['#a9a165','#d5bf88','#a0b97b'][j])+'" fill="none" stroke-width="4" stroke-linecap="round"')}art+='</g>'}break;
 case 'membrane':for(let i=0;i<11;i++){let x=i*9-46;for (const n of [-1,1]){let y=n*15;art+=path('M'+(x-1)+' '+y+'l-2 '+(-6*n)+'l3 '+(-4*n)+'l-2 '+(-4*n)+'m3 '+(14*n)+'l2 '+(-7*n)+'l-2 '+(-6*n),'fill="none" stroke="#c5b180" stroke-width="1.4"')+circle(x,y,3.9,'fill="#b5ceb9" stroke="#567966" stroke-width="1"')}}break;
 }
 preview.innerHTML=art;textIt('zoom-caption',detailNames[id]);$('#ca-loupe').hidden=false;
}
function pickButtons(){
const m=models[type];parts.replaceChildren();
m.ids.forEach((id,i)=>{const b=document.createElement('button');b.className='ca-part';b.type='button';b.dataset.id=id;b.innerHTML='<span>'+(i+1)+'</span>'+O[id][0];parts.append(b)});
}
function highlight(id){
stage.querySelectorAll('#ca-svg .ca-target').forEach(g=>g.classList.toggle('ca-target-active',g.dataset.id===id));
 stage.querySelectorAll('.ca-call').forEach(g=>g.classList.toggle('is-active',g.dataset.id===id));
parts.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.id===id));
}
function textIt(id,txt){$('#ca-'+id).textContent=txt}
function clearOutcome(){result.textContent='';next.hidden=true;}
function question(){
const tasks=models[type].tasks;
textIt('tag','Самопроверка · '+(qN+1)+' из '+tasks.length);
textIt('part-title',tasks[qN][0]);textIt('desc','Нажмите на часть клетки или на её название в списке.');
$('#ca-observe').hidden=true;$('#ca-loupe').hidden=true;clearOutcome();highlight(null);
}
function show(id){
if(!O[id]||!models[type].ids.includes(id))return;
if(quiz){
 if(won)return;
 let right=models[type].tasks[qN][1];highlight(id);
 if(id===right){won=true;result.textContent='Верно. '+O[id][0]+': '+O[id][2];next.hidden=false;next.textContent=qN===models[type].tasks.length-1?'Подвести итог →':'Следующее задание →';}
 else{result.textContent='Это '+O[id][0].toLocaleLowerCase('ru')+'. '+O[id][3]+' Попробуйте ещё раз.'}
 return;
}
selected=id;magnify(id);const [name,tag,desc,hint]=O[id];
textIt('tag',String(models[type].ids.indexOf(id)+1).padStart(2,'0')+' / '+tag);textIt('part-title',name);textIt('desc',desc);textIt('observe',id==='membrane'&&type==='animal'?'На схеме тонкий контур отделяет цитоплазму животной клетки от среды.':hint);$('#ca-observe').hidden=false;clearOutcome();highlight(id);
}
function modeUI(){
$('#ca-mode').innerHTML=quiz?'Вернуться к модели <span aria-hidden="true">↶</span>':'Проверить себя <span aria-hidden="true">→</span>';$('#ca-mode').setAttribute('aria-pressed',quiz);
$('#ca-pick-label').textContent=quiz?'Выбрать ответ':'Найти на модели';
}
function reset(){
stage.hidden=false;stage.dataset.specimen=type;stage.querySelectorAll('[data-type]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.type===type));
textIt('plate',models[type].name);draw();moveLayers();pickButtons();modeUI();if(quiz)question();else show(selected);
}
stage.addEventListener('click',e=>{
 const target=e.target.closest('button,[data-id]');if(!target)return;
 if(target.dataset.type){if(type===target.dataset.type)return;type=target.dataset.type;selected='nucleus';qN=0;won=false;reset();
 try{const u=new URL(location.href);u.searchParams.set('type',type);history.replaceState(null,'',u);}catch{}return}
 if(target.id==='ca-layers'){split=!split;moveLayers();return}
 if(target.id==='ca-mode'){quiz=!quiz;qN=0;won=false;modeUI();if(quiz)question();else show(selected);return}
 if(target.id==='ca-next'){if(qN<models[type].tasks.length-1){qN++;won=false;question();parts.querySelector('button')?.focus({preventScroll:true})}else{
 quiz=false;won=false;modeUI();show(selected);result.textContent='Готово: вы нашли все четыре структуры этой модели.';$('#ca-mode').focus({preventScroll:true})}return}
 if(target.dataset.id)show(target.dataset.id);
});
reset();
})();
