/* Interactive plate: original vector drawing; no remote data or tracking. */
(() => {
'use strict';
const $=id=>document.getElementById('bg-'+id),stage=$('stage'),controls=$('controls'),modes=[...document.querySelectorAll('[data-mode]')];
if(!stage||!controls)return;
const exterior={
 elytra:['Надкрылья','Это изменённая передняя пара крыльев. В покое плотные надкрылья прикрывают тонкие задние крылья и брюшко. Найди шов между двумя половинами.',355,265,426,241],
 head:['Голова','На голове расположены усики, сложные глаза и ротовые органы. У взрослого жука ротовой аппарат грызущего типа.',332,86,389,55],
 antennae:['Усики','Одна пара членистых усиков на голове. Они помогают воспринимать запахи и прикосновения.',251,41,182,42],
 thorax:['Переднеспинка','Это спинная пластинка первого из трёх грудных сегментов, а не вся грудь. К каждому грудному сегменту прикрепляется пара ног.',319,145,404,118],
 legs:['Ноги','У взрослого жука шесть ног, по паре на каждом из трёх грудных сегментов. К брюшку настоящие ноги не прикрепляются.',217,253,155,235]
};
const internal={
 air:['Дыхательная','Воздух входит через дыхальца по бокам тела. От них разветвляются трахеи: по этим трубочкам кислород поступает к тканям.',268,245,190,227],
 gut:['Пищеварительная','От рта до заднего конца тела тянется пищеварительный канал. В среднем отделе переваривается пища и всасывается большая часть питательных веществ.',344,251,408,238],
 nerve:['Нервная','В голове расположен головной мозг. Ниже пищеварительного канала, со стороны брюшка, проходит нервная цепочка с узлами. На схеме показана отдельно, в проекции сверху.',320,226,408,220]
};
const guide=$('guides'),ns='http://www.w3.org/2000/svg';
let mode='outside',part='elytra',sys='air',spread=85;
function el(tag,attrs){const node=document.createElementNS(ns,tag);for(const [a,b] of Object.entries(attrs))node.setAttribute(a,b);return node}
function marker(a){guide.replaceChildren();if(!a)return;const [,,x,y,x2,y2]=a;const sg=x2>x?1:-1;const p=el('path',{d:'M'+x+' '+y+' L'+(x2-12*sg)+' '+y2+' h'+12*sg,fill:'none',stroke:'#3c503d','stroke-width':'1.4'});const c=el('circle',{cx:x,cy:y,r:5.5,fill:'#e9ebd8',stroke:'#30553e','stroke-width':'1.5'});const d=el('circle',{cx:x,cy:y,r:2,fill:'#294e37'});guide.append(p,c,d)}
function note(data){$('word').textContent=data[0];$('note').textContent=data[1];marker(data.length>2?data:null)}
function button(label,kind='bg-choice'){const b=document.createElement('button');b.type='button';b.className=kind;b.textContent=label;return b}
function setPressed(group,k){group.querySelectorAll('[data-opt]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.opt===k)))}
function partsUI(data,value,change){const group=document.createElement('div');group.className='bg-parts';group.setAttribute('role','group');group.setAttribute('aria-label',mode==='inside'?'Выбрать систему органов':'Выбрать часть тела');for(const [k,a] of Object.entries(data)){const b=button(a[0]);b.dataset.opt=k;b.addEventListener('click',()=>{change(k);setPressed(group,k)});group.append(b)}controls.append(group);setPressed(group,value)}
function pose(n,open){stage.style.setProperty('--cap',n*.49+'deg');stage.style.setProperty('--wing',(-10+n*.68)+'deg');stage.style.setProperty('--visiblewing',open?Math.min(1,n/22):0)}
function wingLabels(n){if(n<12){note(['Сложенные крылья','Снаружи заметны только надкрылья. Под каждым лежит сложенное перепончатое заднее крыло.']);return}
if(n<65){note(['Между слоями','Надкрылья расходятся, и становятся видны светлые перепончатые крылья с жилками. Справа и слева видны одинаковые пары.']);return}
note(['Две разные пары','Зелёные надкрылья защищают тело. Светлые задние крылья с жилками служат для полёта. По центру открывается сегментированное брюшко.'])}
function drawWings(){const lab=document.createElement('label');lab.className='bg-labelrow';lab.htmlFor='bg-range';lab.append('Раскрытие крыльев');const out=document.createElement('output');out.setAttribute('for','bg-range');lab.append(out);
const r=document.createElement('input');r.type='range';r.id='bg-range';r.className='bg-range';r.min='0';r.max='100';r.step='1';r.value=spread;const reset=button('','bg-minibtn');
const upd=()=>{spread=+r.value;out.textContent=spread+'%';pose(spread,true);wingLabels(spread);reset.textContent=spread>0?'Сложить крылья':'Раскрыть крылья';};r.addEventListener('input',upd);reset.addEventListener('click',()=>{r.value=spread>0?0:100;upd()});controls.append(lab,r,reset);upd()}
const titles={outside:['ТАБЛИЦА I / III','Внешнее строение','Выбери часть тела на схеме или нажми её название.','Вид сверху'],wings:['ТАБЛИЦА II / III','Под надкрыльями','Подвигай ползунок и сравни две пары крыльев.','Раскладка слоёв'],inside:['ТАБЛИЦА III / III','Внутри жука','Выбери систему. Для ясности мы показываем их по одной.','Условный разрез']};
function setMode(m,hash=false){if(!titles[m])m='outside';mode=m;stage.dataset.view=m;modes.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===m)));let [plate,heading,instruct,persp]=titles[m];$('plate').textContent=plate;$('heading').textContent=heading;$('instruct').textContent=instruct;$('perspective').textContent=persp;controls.replaceChildren();if(m==='outside'){pose(0,false);partsUI(exterior,part,k=>{part=k;note(exterior[k])});note(exterior[part])}else if(m==='wings'){drawWings()}else{pose(85,false);const pick=k=>{sys=k;stage.dataset.sys=k;note(internal[k])};partsUI(internal,sys,pick);pick(sys)}
if(hash){try{history.replaceState(null,'','#'+m)}catch{}}}
modes.forEach(b=>b.addEventListener('click',()=>setMode(b.dataset.mode,true)));
$('specimen').addEventListener('click',e=>{if(mode!=='outside')return;let target=e.target.closest('[data-hit]')?.dataset.hit;if(!exterior[target])return;part=target;setPressed(controls,part);note(exterior[part])});
const fromHash=()=>{let k=location.hash.slice(1);if(titles[k])setMode(k);else setMode('outside')};addEventListener('hashchange',fromHash);fromHash();
const qs=[['Какую пару крыльев жука называют надкрыльями?',['Заднюю','Переднюю','Обе пары'],1,'Надкрылья образовались из передней пары; задние крылья обычно перепончатые.'],['Где у взрослого жука прикреплены три пары ног?',['На груди','На брюшке','На голове и груди'],0,'Каждый из трёх грудных сегментов несёт по одной паре ног.'],['Через какие отверстия воздух попадает в трахеи?',['Через устьица','Через рот','Через дыхальца'],2,'Дыхальца открываются по бокам тела и ведут в систему трахей.']];
const practice=$('practice');let q=0,total=0;
function ask(focus=false){practice.replaceChildren();practice.classList.add('bg-running');const caption=document.createElement('p');caption.className='bg-overline';caption.textContent='ВОПРОС '+(q+1)+' ИЗ '+qs.length;const question=document.createElement('p');const title=document.createElement('strong');title.textContent=qs[q][0];question.append(title);const ans=document.createElement('div');const msg=document.createElement('p');msg.setAttribute('role','status');msg.className='bg-feedback';let answered=false;
qs[q][1].forEach((a,i)=>{let b=button(a,'bg-answer');b.addEventListener('click',()=>{if(answered)return;answered=true;let ok=i===qs[q][2];if(ok)total++;b.setAttribute('aria-pressed','true');[...ans.children].forEach(n=>n.setAttribute('aria-disabled','true'));msg.textContent=(ok?'Верно. ':'Правильный ответ: «'+qs[q][1][qs[q][2]]+'». ')+qs[q][3];let next=button(q===qs.length-1?'Завершить':'Следующий вопрос →','bg-minibtn');next.onclick=()=>{q++;if(q<qs.length)ask(true);else{practice.replaceChildren();const result=document.createElement('p');result.tabIndex=-1;result.textContent='Результат: '+total+' из '+qs.length+'.';let again=button('Попробовать ещё раз','bg-minibtn');again.onclick=()=>{q=0;total=0;ask(true)};practice.append(result,again);result.focus({preventScroll:true})}};practice.append(next)});ans.append(b)});practice.append(caption,question,ans,msg);if(focus)ans.firstElementChild.focus({preventScroll:true})}
$('start').addEventListener('click',()=>ask(true));
})();
