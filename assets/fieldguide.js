(() => {
'use strict';
function revealHash(){
 let anchor;try{anchor=document.getElementById(decodeURIComponent(location.hash.slice(1)))}catch{return}
 if(!anchor)return;
 let detail=anchor.closest('details');while(detail){detail.open=true;detail=detail.parentElement?.closest('details')}
 const inner=anchor.querySelector(':scope > details');if(inner)inner.open=true;
 if(inner||anchor.closest('details'))requestAnimationFrame(()=>anchor.scrollIntoView({block:'start',behavior:'instant'}));
}
addEventListener('hashchange',revealHash);revealHash();
const field=document.querySelector('.fg-plan .toolbox input');field?.addEventListener('input',()=>{const val=field.value.trim();document.querySelectorAll('.fg-month').forEach(el=>{el.open=Boolean(val)&&!el.hidden})});
let prior=null;
addEventListener('beforeprint',()=>{prior=[...document.querySelectorAll('details:not([open])')];prior.forEach(el=>el.open=true)});
addEventListener('afterprint',()=>{(prior||[]).forEach(el=>el.open=false);prior=null});
})();
(() => {
const pick=document.getElementById('grade-pick'),area=document.getElementById('grade-topics'),data=document.getElementById('grade-data');
if(!pick||!area||!data)return;
const topics=JSON.parse(data.textContent);
function update(){const list=topics.filter(t=>String(t.g)===pick.value);area.replaceChildren();area.hidden=!list.length;
if(!list.length)return;const wrap=document.createElement('ul');for(const t of list){const li=document.createElement('li'),a=document.createElement('a');a.href='study.html?mode=learn&topic='+encodeURIComponent(t.id);a.textContent=t.t;li.append(a);wrap.append(li)}area.append(wrap)}
pick.addEventListener('change',update);update();
})();
