/* The atlas enhances static pages. Reading, navigation and document links require no script. */
(() => {
'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const txt=s=>String(s||'').toLocaleLowerCase('ru').replaceAll('ё','е').trim();
const rootWord=x=>/^[а-я]{5,}$/u.test(x)?x.replace(/(иями|ями|ами|ией|ией|его|ого|ими|ыми|ую|юю|ая|яя|ое|ее|ые|ие|ий|ый|ой|ах|ях|ов|ев|ам|ям|ом|ем|ия|ии|ью|а|я|ы|и|е|у|ю)$/u,''):x;
const matchesWord=(hay,x)=>hay.includes(x)||(rootWord(x).length>=4&&rootWord(x)!==x&&hay.includes(rootWord(x)));
const make=(tag,cl,word)=>{const e=document.createElement(tag); if(cl)e.className=cl;if(word)e.textContent=word;return e};
const menu=$('.menu-open'), nav=$('#top-nav');
const closeMenu=()=>{nav?.classList.remove('open');menu?.setAttribute('aria-expanded','false')};
menu?.addEventListener('click',()=>menu.setAttribute('aria-expanded',String(nav.classList.toggle('open'))));
document.addEventListener('click',e=>{if(!e.target.closest('.mast'))closeMenu()});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav?.classList.contains('open')){closeMenu();menu.focus()}});
const seen=new Map; (window.atlasIndex||[]).forEach(row=>seen.set(row[1],row));
const all=[...seen.values()],dialog=$('.lookup'),open=$('.search-open'),input=$('.lookup input'),results=$('.lookup-items'),summary=$('.lookup-count');
function query() {
 const terms=txt(input.value).split(/\s+/).filter(Boolean);
 const matches=all.map(row=>{const [t,u,g,d]=row,name=txt(t),meta=txt(g+' '+d);return [row,terms.every(x=>matchesWord(name+' '+meta,x))?terms.reduce((n,x)=>n+(name.startsWith(x)?8:name.includes(x)?5:matchesWord(name,x)?3:1),0):-1]}).filter(x=>x[1]>=0).sort((a,b)=>b[1]-a[1]);
 const list=terms.length?matches.slice(0,35):matches.slice(0,8);
 results.replaceChildren(...list.map(([[title,url,group]])=>{const a=make('a');a.href=url;a.append(make('small','',group),document.createTextNode(title));return a}));
 summary.textContent=!terms.length?'Разделы и подсказки. Можно искать по названию и описанию.':!matches.length?'Совпадений нет. Попробуйте другое слово.':matches.length>35?'Найдено: '+matches.length+'. Показаны первые 35.':'Найдено: '+matches.length;
}
open?.addEventListener('click',()=>{closeMenu();query();dialog.showModal();input.focus()});
$('.close-lookup')?.addEventListener('click',()=>dialog.close());
dialog?.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});dialog?.addEventListener('close',()=>open.focus());input?.addEventListener('input',query);
input?.addEventListener('keydown',e=>{if(e.key==='ArrowDown'){e.preventDefault();$('a',results)?.focus()} if(e.key==='Enter'&&$('a',results))$('a',results).click()});
document.addEventListener('keydown',e=>{if(e.key==='/'&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&!e.target.isContentEditable&&!e.target.closest('input,textarea,select')&&!dialog.open){e.preventDefault();open.click()}});
const key='biology.atlas.bookmarks.v1'; let saved;try{saved=new Set(JSON.parse(localStorage.getItem(key)||'[]'))}catch{saved=new Set}
const persist=()=>{try{localStorage.setItem(key,JSON.stringify([...saved]))}catch{/* Optional if storage disabled. */}};
const tools=$('.toolbox'), field=$('.toolbox input'), only=$('.saved-only'), count=$('.toolbox output');
let onlySaved=false;
const kinds={lesson:'.lesson-card',topic:'.program-blocks .topic-card',material:'.material-item'};
const cards=tools?$$(kinds[tools.dataset.kind]):[];
function filter(){
 if(!tools)return;let n=0;const terms=txt(field.value).split(/\s+/).filter(Boolean);
 for(const card of cards){const id=$('[data-save]',card)?.dataset.save; card.hidden=!(terms.every(w=>matchesWord(txt(card.textContent),w))&&(!onlySaved||saved.has(id)));if(!card.hidden)n++}
 count.textContent=(n?'Показано: ':'Ничего не найдено. ')+n+' из '+cards.length;
 $$('.months-section,.material-list,.program-blocks .topics-grid').forEach(section=>{
  const cs=cards.filter(c=>section.contains(c));if(!cs.length)return;const hide=cs.every(c=>c.hidden);section.hidden=hide;
  if(section.classList.contains('material-list')){let p=section.previousElementSibling;if(p?.classList.contains('section-subtitle')){p.hidden=hide;p=p.previousElementSibling}if(p?.matches('h2'))p.hidden=hide}
  else if(section.matches('.topics-grid')&&section.previousElementSibling?.matches('.block-header'))section.previousElementSibling.hidden=hide
 })
}
function paint(btn){const on=saved.has(btn.dataset.save);btn.setAttribute('aria-pressed',String(on));btn.textContent=on?'В избранном ✓':'В избранное';btn.setAttribute('aria-label',(on?'Убрать из избранного: ':'В избранное: ')+$('.material-title',btn.closest('.material-item')).textContent)}
$$('[data-save]').forEach(btn=>{paint(btn);btn.addEventListener('click',()=>{const id=btn.dataset.save;if(saved.has(id))saved.delete(id);else saved.add(id);paint(btn);persist();filter()})});
only?.addEventListener('click',()=>{onlySaved=!onlySaved;only.setAttribute('aria-pressed',String(onlySaved));filter()});field?.addEventListener('input',filter);filter();
const isQuiz=!!$('#checkBtn'), aside=$('.side-nav'), toggle=$('.side-toggle');
toggle?.addEventListener('click',()=>{toggle.setAttribute('aria-expanded',String(aside.classList.toggle('expanded')))});
$$('.nav-section h4').forEach(el=>{const p=el.parentElement;el.tabIndex=0;el.setAttribute('role','button');el.setAttribute('aria-expanded',String(!p.classList.contains('collapsed')));el.addEventListener('click',()=>{if(!isQuiz)p.classList.toggle('collapsed');el.setAttribute('aria-expanded',String(!p.classList.contains('collapsed')))});el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();el.click()}})});
if(!isQuiz&&aside&&'IntersectionObserver'in window){const links=$$('a[href^="#"]',aside);const io=new IntersectionObserver(entries=>{const entry=entries.find(x=>x.isIntersecting);if(!entry)return;links.forEach(a=>a.classList.toggle('active',a.hash==='#'+entry.target.id))},{rootMargin:'-10% 0px -67% 0px'});for(const a of links){const t=document.getElementById(a.hash.slice(1));if(t)io.observe(t)}}
$$('.slide,.mode-btn').forEach(el=>{const sel=el.classList.contains('slide')?'.slide':'.mode-btn';el.setAttribute('aria-pressed',String(el.classList.contains('active')));el.addEventListener('click',()=>queueMicrotask(()=> $$(sel).forEach(b=>b.setAttribute('aria-pressed',String(b.classList.contains('active'))))))});
})();

document.querySelector('.print-page')?.addEventListener('click',()=>window.print());
(() => {
 const art=document.querySelector('.cover-img'), rail=document.querySelector('.plate-controls');if(!art||!rail)return;
 const catalog=[
 ['diatoms.webp','diatoms-small.webp','Панцирь диатомеи','Ажурный кремнезёмный панцирь диатомовой водоросли'],
 ['plate-leaf.webp','plate-leaf.webp','Растительная ткань','Растительные клетки с хлоропластами'],
 ['plate-blood.webp','plate-blood.webp','Эритроциты','Двояковогнутые эритроциты при боковом освещении'],
 ['plate-water.webp','plate-water.webp','Реснички инфузории','Вытянутый одноклеточный организм с ресничками по контуру']
 ];let pos=0,token=0;
 rail.hidden=false;
 rail.addEventListener('click',async e=>{
  const step=e.target.closest('[data-step]');if(!step)return;
  pos=(pos+Number(step.dataset.step)+catalog.length)%catalog.length; const idx=pos, t=++token, [large,small,name,description]=catalog[idx];
  const preload=new Image();preload.src='assets/'+(matchMedia('(max-width:680px)').matches?small:large);art.classList.add('switching');
  try{await preload.decode()}catch{if(t===token)art.classList.remove('switching');return}
  if(t!==token)return;
  art.closest('picture').querySelector('source').srcset='assets/'+small;art.src='assets/'+large;art.alt='Художественная визуализация: '+description;
  document.getElementById('plate-index').textContent='Таблица 0'+(idx+1)+' / визуализация';document.getElementById('plate-name').textContent=name;
  requestAnimationFrame(()=>art.classList.remove('switching'))
 });
})();
