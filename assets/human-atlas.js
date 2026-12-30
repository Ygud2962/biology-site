(() => {
'use strict';
const $=x=>document.getElementById('ha-'+x), NS='http://www.w3.org/2000/svg';
const step=(name,copy,x,y,path,ink)=>({name,copy,x,y,path,ink});
const blue='#236181',red='#944536',air='#326955';
const data={
 heart:{title:'Сердце',latin:'Cor',plate:'01',alt:'Сердце человека в разрезе: правые камеры слева от наблюдателя, левые справа.',method:'Условный разрез: несколько плоскостей совмещены, чтобы были видны все четыре камеры. Траектории показывают направление, а не скорость тока крови.',src:['работа сердца','https://www.nhlbi.nih.gov/health/heart/blood-flow'],question:'По какому сосуду кровь из сердца направляется в лёгкие?',answers:['По аорте','По лёгочной артерии','По лёгочной вене'],correct:1,feedback:'Лёгочная артерия несёт кровь от сердца к лёгким. Артерию определяет направление тока, а не количество кислорода.',hint:'Артерии несут кровь от сердца. Вспомните, куда ведёт аорта.',modes:[
 ['Камеры',[
 step('Правое предсердие','Сюда по верхней и нижней полым венам приходит кровь от органов тела. Затем она направляется в правый желудочек.',191,210),
 step('Правый желудочек','Получает кровь из правого предсердия. При сокращении он направляет кровь в лёгочный ствол, а затем по лёгочным артериям к лёгким.',245,307),
 step('Левое предсердие','Сюда по лёгочным венам возвращается кровь, которая в лёгких обогатилась кислородом.',397,184),
 step('Левый желудочек','Выталкивает кровь в аорту и далее к органам тела. Его мышечная стенка толще, чем у правого желудочка.',374,324)]],
 ['Клапаны',[
 step('Трёхстворчатый клапан','Между правым предсердием и правым желудочком. При сокращении желудочка створки закрываются и препятствуют обратному току.',194,259),
 step('Клапан лёгочного ствола','На выходе из правого желудочка. Он не даёт крови вернуться из лёгочного ствола обратно в желудочек.',273,216),
 step('Митральный клапан','Две створки отделяют левое предсердие от левого желудочка. Они открываются, когда кровь идёт из предсердия в желудочек.',399,243),
 step('Клапан аорты','На выходе из левого желудочка. После выброса крови его заслонки закрываются, препятствуя обратному току из аорты.',329,207)]],
 ['Путь крови',[
 step('От тела в сердце','Кровь с меньшим содержанием кислорода входит в правое предсердие по полым венам. Показан один из входов.',0,0,'M171 97 Q177 134 179 165 Q180 193 193 213',blue),
 step('В правый желудочек','Из правого предсердия кровь проходит через трёхстворчатый клапан в правый желудочек.',0,0,'M190 207 Q172 233 190 261 Q206 288 239 312',blue),
 step('К лёгким','Правый желудочек выталкивает кровь через клапан лёгочного ствола. Дальше ствол ветвится на правую и левую лёгочные артерии.',0,0,'M238 314 Q243 273 260 245 Q274 224 274 196 Q271 150 290 133 Q311 115 345 113 Q378 111 400 96',blue),
 step('Из лёгких в сердце','В лёгких кровь получает кислород. По лёгочным венам она возвращается в левое предсердие.',0,0,'M491 144 Q467 153 446 160 Q419 166 394 187',red),
 step('В левый желудочек','Из левого предсердия кровь проходит через митральный клапан и наполняет левый желудочек.',0,0,'M397 185 Q411 211 401 237 Q389 264 375 308',red),
 step('К органам тела','Левый желудочек выталкивает кровь через клапан аорты. По аорте и её ветвям кровь идёт к органам большого круга.',0,0,'M374 342 Q349 306 339 259 Q329 220 327 193 Q322 158 311 129 Q299 84 322 79 Q328 77 326 39',red)]]]},
 lungs:{title:'Лёгкие',latin:'Pulmones',plate:'02',alt:'Правое и левое лёгкие с деревом бронхов, над ними трахея, снизу диафрагма.',method:'Условная проекция: видны только крупные ветви бронхов. Альвеола показана отдельно и многократно увеличена. Движение замедлено и не задаёт ритм дыхания.',src:['дыхание и газообмен','https://www.nhlbi.nih.gov/health/lungs/breathing-benefits'],question:'Что делает диафрагма при спокойном вдохе?',answers:['Сокращается и опускается','Расслабляется и поднимается','Остаётся неподвижной'],correct:0,feedback:'Диафрагма сокращается и опускается. Объём грудной полости увеличивается, и воздух входит в лёгкие.',hint:'Для вдоха объём грудной полости должен увеличиться.',modes:[
 ['Строение',[
 step('Трахея','Воздух из гортани идёт по трахее. Хрящевые полукольца поддерживают просвет, а внизу трахея делится на два главных бронха.',300,110),
 step('Главные бронхи','Правый и левый главные бронхи проводят воздух к соответствующим лёгким. Далее бронхи ветвятся и переходят в более мелкие бронхиолы.',262,234),
 step('Лёгкие','Правое лёгкое состоит из трёх долей, левое из двух. Со стороны сердца у левого лёгкого есть вырезка.',416,254),
 step('Диафрагма','Куполообразная мышца отделяет грудную полость от брюшной. Её движение меняет объём грудной полости.',260,425)]],
 ['Дыхание',[
 step('Вдох','Диафрагма сокращается и опускается, грудная полость увеличивается. Давление воздуха в лёгких становится ниже атмосферного, и воздух входит.',0,0,'M300 48 L300 177 Q297 206 262 228 Q227 257 207 286',air),
 step('Спокойный выдох','Диафрагма расслабляется, её купол поднимается. Лёгкие благодаря эластичности уменьшаются в объёме, и воздух выходит.',0,0,'M207 286 Q227 257 262 228 Q297 206 300 177 L300 48',air)]],
 ['Газообмен',[
 step('Кислород: в кровь','Альвеола — крошечный воздушный пузырёк. Кислород проходит из альвеолярного воздуха через тонкий барьер в кровь капилляра.',0,0,'M248 226 Q278 265 276 300 Q276 338 283 365',red),
 step('Углекислый газ: в альвеолу','Углекислый газ проходит в обратную сторону: из крови капилляра в воздух альвеолы. Затем он выводится при выдохе.',0,0,'M358 355 Q355 331 345 308 Q336 268 343 224',blue)]]]}
};
const state={organ:'heart',mode:0,i:0,playing:false,epoch:0};
const cache=new Map(),reduced=matchMedia('(prefers-reduced-motion:reduce)');
function el(t,a={}){const n=document.createElementNS(NS,t);for(const [k,v] of Object.entries(a))n.setAttribute(k,String(v));return n}
function btn(word,fn){const b=document.createElement('button');b.type='button';b.textContent=word;b.addEventListener('click',fn);return b}
function now(){return data[state.organ]}
function lesson(){return now().modes[state.mode]}
function focusRestore(id){const b=document.querySelector(id);if(b)b.focus({preventScroll:true})}
let frame=0,deltaT=0,lastTime=null,activePath=null,ball=null,breathBlend=null,marked=null;
const gsvg=()=>document.querySelector('.ha-art'),url=f=>'assets/human-atlas-'+f+'.svg';
async function loadOrgan(name){
 const img=$('base');img.src=url(name);img.alt=now().alt;img.hidden=false;document.querySelector('.ha-art')?.remove();const stamp=++state.epoch;
 try{
 if(!cache.has(name)){let res=await fetch(url(name));if(!res.ok)throw Error('file');let doc=new DOMParser().parseFromString(await res.text(),'image/svg+xml');if(doc.documentElement.localName!=='svg')throw Error('not svg');cache.set(name,doc.documentElement)}
 if(stamp!==state.epoch)return;
 const svg=document.importNode(cache.get(name),true);svg.classList.add('ha-art');svg.setAttribute('aria-hidden','true');svg.removeAttribute('role');img.after(svg);img.hidden=true;renderFlow();
 }catch{/* Local/offline file: static img and independently drawn flow remain usable. */}
}
function organ(name,voice=false){
 if(!data[name])name='heart';state.organ=name;state.mode=0;state.i=0;state.playing=false;deltaT=0;lastTime=null;
 const v=now();document.querySelectorAll('[data-which]').forEach(a=>a.setAttribute('aria-current',String(a.dataset.which===name)));
 $('organ').textContent=v.title;$('latin').textContent=v.latin;$('table-no').textContent='Таблица '+v.plate;$('method').textContent=v.method;$('src').textContent=v.src[0];$('src').href=v.src[1];
 $('resp-src').hidden=name!=='lungs';$('question').textContent=v.question;$('feedback').textContent='';$('answers').replaceChildren();
 v.answers.forEach((word,j)=>{const b=btn(word,()=>{[...$('answers').children].forEach((ch,idx)=>ch.setAttribute('aria-pressed',String(j===idx)));
 $('feedback').textContent=(j===v.correct?'Верно. '+v.feedback:'Пока нет. '+v.hint);});b.setAttribute('aria-pressed','false');$('answers').append(b)});
 $('modes').replaceChildren();v.modes.forEach(([label],j)=>{const b=btn(label,()=>{if(state.mode===j)return;state.mode=j;state.i=0;state.playing=wantsMotion()&&!reduced.matches;deltaT=0;view(true)});b.setAttribute('aria-pressed','false');$('modes').append(b)});
 loadOrgan(name);view(voice);
}
function wantsMotion(){return state.organ==='heart'?state.mode===2:state.mode>0}
function view(voice=false){
 const [title,nodes]=lesson(), n=nodes[state.i];
 [...$('modes').children].forEach((b,k)=>b.setAttribute('aria-pressed',String(k===state.mode)));
 $('name').textContent=n.name;$('copy').textContent=n.copy;$('stage').textContent=title+' · '+String(state.i+1).padStart(2,'0')+' / '+String(nodes.length).padStart(2,'0');
 $('orientation').textContent=state.organ==='lungs'&&state.mode===2?'Одна альвеола и прилежащий капилляр. Не в масштабе.':'Вид спереди. Правая сторона человека слева на рисунке.';
 $('legend').replaceChildren();
 const legend=state.organ==='heart'?[['','Меньше кислорода'],['red','Больше кислорода']]:state.mode===2?[['red','O₂: в кровь'],['','CO₂: из крови']]:[['air','Воздухоносные пути']];
 legend.forEach(([cls,txt])=>{const span=document.createElement('span'),i=document.createElement('i');i.className='ha-dot '+cls;i.setAttribute('aria-hidden','true');span.append(i,txt);$('legend').append(span)});
 if(state.organ==='heart'){$('legend').append(Object.assign(document.createElement('small'),{textContent:'Цвет условный: кровь в сосудах не синяя.'}))}
 let hadPin=$('pins').contains(document.activeElement);$('pins').replaceChildren();
 if(!wantsMotion())nodes.forEach((node,j)=>{const b=btn('',()=>{state.i=j;view(true)});b.className='ha-pin';b.setAttribute('aria-label',(j+1)+'. '+node.name);b.setAttribute('aria-pressed',String(state.i===j));const sp=document.createElement('span');sp.textContent=j+1;b.append(sp);b.style.left=node.x/6+'%';b.style.top=node.y/5.2+'%';$('pins').append(b)});
 if(hadPin&&$('pins').children[state.i])$('pins').children[state.i].focus({preventScroll:true});
 $('motion').hidden=!wantsMotion();motionText();$('help').hidden=wantsMotion();
 if(voice)$('live').textContent=now().title+'. '+n.name+'. '+n.copy;
 renderFlow();
}
function motionText(){$('motion').textContent=state.playing?'Ⅱ  Остановить движение':'▷  Показать движение';$('motion').setAttribute('aria-pressed',String(state.playing))}
function stepBy(k){const len=lesson()[1].length;state.i=(state.i+k+len)%len;deltaT=0;view(true)}
$('prev').addEventListener('click',()=>stepBy(-1));$('next').addEventListener('click',()=>stepBy(1));$('motion').addEventListener('click',()=>{state.playing=!state.playing;motionText();lastTime=null;if(state.playing&&!frame)frame=requestAnimationFrame(tick);else if(!state.playing&&frame){cancelAnimationFrame(frame);frame=0}});
function alveolus(svg){
 // A magnified alveolus, one adjacent blood capillary and a thin exchange barrier.
 const defs=el('defs'),gr=el('linearGradient',{id:'ha-bloodgrad',x1:'0%',y1:'0%',x2:'100%',y2:'0%'});for(const [off,c] of [[0,'#76a4b3'],[.38,'#a6a3a4'],[.72,'#cc8e82'],[1,'#b87567']])gr.append(el('stop',{offset:off,'stop-color':c}));defs.append(gr);svg.append(defs);
 const p=(d,fill,stroke,w)=>svg.append(el('path',{d,fill,stroke,'stroke-width':w,'stroke-linecap':'round','stroke-linejoin':'round'}));
 const neck='M236 64 Q269 115 226 142 C162 156 133 217 148 265 C164 325 217 343 272 339 C343 354 407 324 432 275 C466 207 433 158 375 143 Q338 119 369 64';
 p(neck,'#f2d3ad','#926f59',10);p(neck,'none','#f6e4c6',4);
 p('M83 296 C152 307 168 373 269 376 C359 395 412 360 446 318 Q473 293 515 289','none','#876e68',54);
 p('M83 296 C152 307 168 373 269 376 C359 395 412 360 446 318 Q473 293 515 289','none','url(#ha-bloodgrad)',49);
 for(const [x,y,rot] of [[112,312,26],[167,346,31],[223,369,12],[305,381,1],[392,358,-32],[454,311,-29],[499,292,-13]]){const a=el('ellipse',{cx:x,cy:y,rx:13,ry:7,fill:'#b56c5d',stroke:'#85544b','stroke-width':1.4,transform:'rotate('+rot+' '+x+' '+y+')'});svg.append(a)}
 for(const [x,y] of [[199,219],[238,184],[279,235],[344,183],[383,243],[252,284],[330,271]])svg.append(el('circle',{cx:x,cy:y,r:4,fill:'#b78566',opacity:.6}));
 for(const [x,y,t] of [[301,119,'Альвеола'],[304,449,'Капилляр']]){const a=el('text',{x,y,fill:y>400?'#425c50':'#6a4c36','text-anchor':'middle','font-family':'Georgia,serif','font-size':22,'font-style':'italic',class:y>400?'ha-caption-svg':''});a.textContent=t;svg.append(a)}
}
function resetLungs(){
 const svg=gsvg();if(!svg)return;for(const s of ['.ha-diaphragm','.ha-lobes'])svg.querySelector(s)?.removeAttribute('transform');
}
function renderFlow(){
 if(frame)cancelAnimationFrame(frame);frame=0;lastTime=null;activePath=null;ball=null;breathBlend=null;
 const draw=$('overlay');draw.replaceChildren();resetLungs();const gas=state.organ==='lungs'&&state.mode===2;
 if(gsvg())gsvg().style.visibility=gas?'hidden':'visible';$('base').style.visibility=gas?'hidden':'visible';
 if(gas)alveolus(draw);if(!wantsMotion())return;
 const n=lesson()[1][state.i],stroke=n.ink;
 const under=el('path',{d:n.path,fill:'none',stroke:'#fff6df','stroke-width':10,opacity:.87,'stroke-linecap':'round'});
 const line=el('path',{d:n.path,fill:'none',stroke,'stroke-width':3.3,'stroke-dasharray':'4 5','stroke-linecap':'round'});draw.append(under,line);activePath=line;
 for(const pos of [.46,.95]){const L=line.getTotalLength(),p=line.getPointAtLength(L*pos),p2=line.getPointAtLength(Math.max(0,L*pos-2)),angle=Math.atan2(p.y-p2.y,p.x-p2.x)*180/Math.PI;draw.append(el('path',{d:'M-7 -5 L1 0 -7 5',stroke,fill:'none','stroke-width':3,'stroke-linecap':'round','stroke-linejoin':'round',transform:'translate('+p.x+' '+p.y+') rotate('+angle+')'}))}
 ball=el('circle',{r:5.7,fill:'#fff7db',stroke,'stroke-width':3});draw.append(ball);
 if(state.organ==='lungs'&&state.mode===1)breathBlend=state.i;
 paint();if(state.playing)frame=requestAnimationFrame(tick);
}
function paint(){
 if(!ball||!activePath)return;const t=(deltaT%3400)/3400;const p=activePath.getPointAtLength(activePath.getTotalLength()*t);ball.setAttribute('cx',p.x.toFixed(2));ball.setAttribute('cy',p.y.toFixed(2));
 if(breathBlend!==null&&gsvg()){
 let f=0.5-.5*Math.cos(Math.min(t/.82,1)*Math.PI);if(breathBlend===1)f=1-f;
 const g=gsvg();g.querySelector('.ha-diaphragm')?.setAttribute('transform','translate(0,'+(f*16).toFixed(2)+') translate(300 451) scale(1,'+(1-f*.42).toFixed(3)+') translate(-300 -451)');g.querySelector('.ha-lobes')?.setAttribute('transform','translate(300 110) scale('+(1+f*.025).toFixed(4)+' '+(1+f*.032).toFixed(4)+') translate(-300 -110)');
 }
}
function tick(t){frame=0;if(!state.playing||!activePath)return;if(lastTime!==null)deltaT+=Math.min(t-lastTime,80);lastTime=t;
 // Alternate the two breathing phases without a snap between inhale/exhale.
 if((breathBlend!==null || state.organ==='heart'&&state.mode===2)&&deltaT>=3400){state.i=(state.i+1)%lesson()[1].length;deltaT=0;view(false);return}
 paint();frame=requestAnimationFrame(tick);
}
reduced.addEventListener?.('change',()=>{if(reduced.matches){state.playing=false;motionText();renderFlow()}});
document.querySelectorAll('[data-which]').forEach(a=>a.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();if(state.organ!==a.dataset.which){history.pushState(null,'',a.getAttribute('href'));organ(a.dataset.which,true)}}));addEventListener('hashchange',()=>organ(location.hash.slice(1)));organ(location.hash.slice(1));
})();
