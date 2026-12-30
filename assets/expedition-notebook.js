/* A voluntary nine-specimen field notebook. No accounts, telemetry or server.
   Static navigation and the instruments work without this enhancement. */
(()=>{'use strict';
const r=document.querySelector('[data-ex-record]'),g=document.querySelector('[data-ex-register]');
if(!r&&!g)return;
const table=[
 ['beetle','Жук','beetle.html#outside','Чем надкрылья отличаются от крыльев, которые обеспечивают полёт?'],
 ['fish','Речной окунь','vertebrates.html#fish','Какая структура на боку окуня помогает ему замечать движение воды?'],
 ['frog','Лягушка','vertebrates.html#frog','Чем отличаются органы дыхания взрослой лягушки и окуня?'],
 ['flower','Цветок','plant-anatomy.html#flower','На какой части цветка образуется пыльца и куда она попадает при опылении?'],
 ['leaf','Лист','plant-anatomy.html#leaf','Чем на разрезе отличаются столбчатая и губчатая ткани листа?'],
 ['plant','Клетка листа','cells.html?type=plant','Какие две структуры отличают эту клетку от животной клетки в атласе?'],
 ['animal','Животная клетка','cells.html?type=animal','Какие структуры есть и у животной клетки, и у клетки листа?'],
 ['heart','Сердце','human-anatomy.html#heart','Как проследить путь крови от правого желудочка к лёгким?'],
 ['lungs','Лёгкие','human-anatomy.html#lungs','Как меняются положение диафрагмы и объём грудной полости при вдохе?']
];
const store='biology.expedition.observations.v1', max=1500;
let memory={},volatile=false;function load(){if(volatile)return memory;try{let d=JSON.parse(localStorage.getItem(store)||'{}');if(d&&typeof d==='object'&&!Array.isArray(d))memory=d}catch{}return memory}
function save(k,text){const next={...load()};if(text)next[k]=text.slice(0,max);else delete next[k];memory=next;try{localStorage.setItem(store,JSON.stringify(next));volatile=false;return true}catch{volatile=true;return false}}
function el(tag,text,cls){const e=document.createElement(tag);if(text!=null)e.textContent=text;if(cls)e.className=cls;return e}
function id(){let h=location.hash.slice(1);switch(r?.dataset.exRecord){case'beetle':return'beetle';case'vertebrates':return h==='frog'?'frog':'fish';case'plant-anatomy':return h==='leaf'?'leaf':'flower';case'cells':return new URLSearchParams(location.search).get('type')==='animal'?'animal':'plant';case'human-anatomy':return h==='lungs'?'lungs':'heart'}}
const valid=d=>table.filter(([k])=>typeof d[k]==='string'&&d[k].trim());
if(r){
 const d=el('details'),summary=el('summary','Полевой блокнот'),chip=el('small'),body=el('div'),q=el('p',null,'ex-prompt'),label=el('label','Моё наблюдение','ex-notehint'),input=el('textarea',null,'ex-notes'),buttons=el('div',null,'ex-noteflex'),btn=el('button','Сохранить наблюдение','ex-notebtn'),link=el('a','Весь блокнот →'),status=el('span',null,'ex-status');
 summary.append(chip);link.href='anatomy.html#notebook';input.id='ex-observation';input.maxLength=max;input.rows=2;label.htmlFor=input.id;input.placeholder='Что заметили на модели?';btn.type='button';status.setAttribute('role','status');buttons.append(btn,link,status);body.append(q,label,input,buttons,el('p','По желанию. Записи сохраняются только в этом браузере, без имени и регистрации.','ex-hint'));d.append(summary,body);r.append(d);r.hidden=false;
 let current='',drafts={};function sync(){const k=id();if(k===current)return;if(current)drafts[current]=input.value;current=k;const entry=table.find(([n])=>n===k);if(!entry)return;
 q.textContent=entry[3];let text=load()[k];input.value=drafts[k]??(typeof text==='string'?text.slice(0,max):'');chip.textContent=' / '+entry[1];status.textContent='';btn.disabled=input.value.trim()===(typeof text==='string'?text:'')}
 input.addEventListener('input',()=>{btn.disabled=input.value.trim()===(load()[current]||'');status.textContent=''});
 btn.addEventListener('click',()=>{let text=input.value.trim();const ok=save(current,text);input.value=text;btn.disabled=true;status.textContent=ok?(text?'Запись сохранена.':'Запись удалена.'):'Запись доступна до закрытия страницы: браузер отключил хранилище.'});
 sync();window.addEventListener('hashchange',sync);window.addEventListener('popstate',sync);document.addEventListener('click',e=>{if(e.target.closest('[data-type],[data-which],[data-model],#v-fish,#v-frog'))setTimeout(sync,0)});
}
if(g){
 g.id='notebook';let det=el('details'),sum=el('summary','Мой полевой блокнот'),count=el('small'),text=el('p',null,'ex-hint'),list=el('ol',null,'ex-entries'),btn=el('button','Скачать записи (.txt)','ex-notebtn');
 btn.type='button';sum.append(count);det.append(sum,text,list,btn);g.append(det);g.hidden=false;
 function render(){let d=load(),rows=valid(d);count.textContent=rows.length+' из 9 моделей';text.textContent=rows.length?'Нажми на название, чтобы вернуться к модели. Все записи остаются на этом устройстве.':'Пока записей нет. Открой модель и добавь наблюдение в её полевой блокнот.';btn.hidden=!rows.length;list.replaceChildren();for(const [k,n,url] of rows){let li=el('li'),a=el('a',n,'ex-note-route');a.href=url;li.append(a,el('p',d[k]));list.append(li)}}
 function route(){if(location.hash==='#notebook'){det.open=true;g.scrollIntoView({block:'start'})}}
 btn.addEventListener('click',()=>{let d=load(),rows=valid(d);if(!rows.length)return;let data='Полевой блокнот · Ресурсный центр «Биология»\n\n'+rows.map(([k,n,url,q])=>n+'\n'+q+'\n'+d[k]).join('\n\n');let href=URL.createObjectURL(new Blob(['\uFEFF'+data],{type:'text/plain;charset=utf-8'})),a=el('a');a.href=href;a.download='biology-field-notebook.txt';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(href),2000)});
 render();window.addEventListener('storage',e=>{if(e.key===store)render()});window.addEventListener('pageshow',render);window.addEventListener('hashchange',route);route()
}
})();
