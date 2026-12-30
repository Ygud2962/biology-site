/* Progressive motion for the Expedition biology labs. No changes to scientific
   state, controls, storage, SVG transforms, or pointer-coordinate calculations. */
(() => {
'use strict';
const body=document.body,main=document.querySelector('body.ex-lab main');
if(!main||!Element.prototype.animate)return;
const q=s=>main.querySelector(s),all=(s,root=main)=>Array.from(root.querySelectorAll(s));
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const off=()=>reduce.matches||document.documentElement.dataset.scienceMotion==='off'||(()=>{try{return localStorage.getItem('science-motion-off-v1')==='1'}catch{return false}})();
const motionOK=()=>!off()&&!document.hidden;
const ease='cubic-bezier(.2,.73,.22,1)';
const animations=new Set(),latest=new WeakMap(),watched=new WeakSet(),seen=new WeakSet(),beams=new WeakMap();
let io=null, queued=false, ready=false;
const onscreen=el=>!!el?.isConnected&&el.getClientRects().length>0&&!el.closest('[hidden]')&&el.getBoundingClientRect().bottom>=0&&el.getBoundingClientRect().top<innerHeight+65;
function cancelMotion(){
 for(const a of animations)a.cancel();animations.clear();
 all('.ex-lm-beam.ex-lm-sweep').forEach(el=>el.classList.remove('ex-lm-sweep'));
}
function play(el,frames,duration=570,delay=0,force=false){
 if(!el||!motionOK()||(!force&&!onscreen(el))||!el.isConnected)return;
 latest.get(el)?.cancel();
 try{const a=el.animate(frames,{duration,easing:ease,delay,fill:'none'});latest.set(el,a);animations.add(a);const end=()=>{animations.delete(a);if(latest.get(el)===a)latest.delete(el)};a.addEventListener('finish',end,{once:true});a.addEventListener('cancel',end,{once:true});return a}catch{}
}
function rise(el,delay=0,duration=650,shift=8){
 return play(el,[{opacity:.57,transform:'translate3d(0,'+shift+'px,0)'},{opacity:1,transform:'translate3d(0,0,0)'}],duration,delay);
}
function fade(el,delay=0,duration=560){
 return play(el,[{opacity:.76},{opacity:1}],duration,delay);
}
function ink(el,delay=0){
 if(!el||!el.textContent.trim())return;
 return play(el,[{opacity:.62,transform:'translate3d(0,4px,0)'},{opacity:1,transform:'translate3d(0,0,0)'}],510,delay);
}
function flashText(selectors){for(const [i,el] of all(selectors).filter(onscreen).entries())if(i<7)ink(el,Math.min(i,5)*42)}
function streak(el){
 if(!el||!motionOK()||!onscreen(el))return;
 let beam=beams.get(el);
 if(!beam||!beam.isConnected){
  beam=document.createElement('span');beam.className='ex-lm-beam';beam.setAttribute('aria-hidden','true');
  if(getComputedStyle(el).position==='static')el.classList.add('ex-lm-static');
  el.classList.add('ex-lm-frame');el.append(beam);beams.set(el,beam)
 }
 if(!beam.classList.contains('ex-lm-sweep'))beam.classList.add('ex-lm-sweep');
 else{beam.classList.remove('ex-lm-sweep');requestAnimationFrame(()=>{if(motionOK()&&beam.isConnected)beam.classList.add('ex-lm-sweep')})}
 beam.onanimationend=e=>{if(e.target===beam&&e.animationName==='lm-light-envelope')beam.classList.remove('ex-lm-sweep')};
}
const scenes='.ah-hero-picture,.ex-photo,.scope-stage,.genvisual,#bg-stage,.vt-plate,.bot-stage,.ca-panel,.ha-content';
const reveal=[
 '.lab-v3 .hubintro,.ah-hero','.ex-indexhead,.ah-collection-head',
 '.exhibits .exhibit,.ah-exhibit,.lab-atlas-entrance','.scope-intro,.model-intro,.bg-title,.vt-header,.bot-heading,.ca-title,.ha-hero',
 '.bench-layout,.modgrid,.bg-grid,.vt-work,.bot-work,.ca-deck,.ha-bench','.lowergrid .note,.journal,.comparison,.experimentdetail,.trials,.labnext',
 '.bg-check,.bg-details,.vt-bottom,.bot-facts,.bot-notes,.ca-compare,.ca-info,.ha-lower,.ex-record,.ex-register'
].join(',');
function intro(section){if(!section||!onscreen(section))return;
 const texts=all('.eyebrow,.bg-overline,.vt-kicker,.bot-kicker,.ca-kicker,.ha-kicker,.ah-kicker,h1,h2,p:not([class])',section).filter(n=>n.getClientRects().length&&onscreen(n));
 const h=texts.filter(n=>n.matches('h1,h2')).slice(0,2);for(const [i,el] of h.entries())rise(el,65+i*90,730,12);
 const rest=texts.filter(n=>!n.matches('h1,h2')).slice(0,3);for(const [i,el] of rest.entries())rise(el,115+i*85,610,7);
 section.querySelectorAll('.ah-start,.ex-primary').forEach(el=>fade(el,270,500))
}
function onEntry(el){
 if(seen.has(el))return;seen.add(el);
 if(el.matches('.hubintro,.ah-hero,.scope-intro,.model-intro,.bg-title,.vt-header,.bot-heading,.ca-title,.ha-hero,.ah-collection-head,.ex-indexhead,.ex-indexhead h2'))intro(el);
 else if(el.matches('.exhibit,.ah-exhibit,.lab-atlas-entrance'))rise(el,Math.min(Array.from(el.parentElement.children).indexOf(el)%3,2)*82,730,11);
 else fade(el,35,620);
 for(const plate of all(scenes,el))if(onscreen(plate))streak(plate)
}
function watch(){
 all('.exhibits .exhibit,.ah-exhibit,.lab-atlas-entrance').forEach(el=>el.classList.add('ex-lm-card'));
 for(const el of all(reveal)){
  if(watched.has(el))continue;watched.add(el);
  if(io)io.observe(el);else if(onscreen(el))onEntry(el)
 }
}
function renew(){
 if(!motionOK())return;
 watch();
 // Hash routes can hide one whole lab and show another. Animate only the route
 // which is now visible, never change hash or scroll position.
 const title=q('.model:not([hidden]) .model-intro,#labHub:not([hidden]) .hubintro');
 if(title){intro(title);for(const el of all(scenes,title.closest('section')||main))if(onscreen(el))streak(el)}
 else if(body.matches('.bg-body,.vt,.botanical,.ca-page,.ha-body'))for(const el of all(scenes))if(onscreen(el))streak(el)
}
function queueRefresh(){if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;renew()})}
function start(){
 body.dataset.labMotion=off()?'off':'on';
 if(off()||ready)return;
 ready=true;
 if('IntersectionObserver'in window){io=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting){io.unobserve(e.target);if(motionOK())onEntry(e.target)}}},{rootMargin:'0px 0px -3% 0px',threshold:.025});}
 watch();
 for(const p of all(scenes))if(onscreen(p))streak(p)
}
function focusHalo(){
 const lens=q('#lens'),status=q('#focusState');if(!lens||!status)return;
 lens.classList.toggle('ex-lm-focused',!off()&&/изображение в фокусе/i.test(status.textContent))
}
const scene=(s)=>streak(q(s));
function respond(btn){
 if(!motionOK()||!btn)return;
 if(body.matches('.scope-page')){
  if(btn.matches('[data-slide],[data-obj],#center,#calibrate,#ruler')){scene('.scope-stage');flashText('.stage-caption b,#magnify,#specTitle,#specLook,.focusmsg');focusHalo()}
  if(btn.matches('#snap')){scene('.scope-stage');flashText('#status')}
  if(btn.matches('#choices button'))flashText('#taskResult')
 }else if(body.matches('.model-page')){
  if(btn.matches('#cross')){for(const [i,n] of all('#punnett span').entries())play(n,[{opacity:.45,transform:'translateY(5px) scale(.97)'},{opacity:1,transform:'translateY(0) scale(1)'}],560,i*42);scene('#genetics .genvisual');flashText('#genResult,#ratio')}
  if(btn.matches('#sample16,#sample160')){scene('#genetics .genvisual');flashText('#observed,#sampleCap,#ratio')}
  if(btn.matches('[data-light],#saveTrial')){scene('#photosynthesis .genvisual');flashText('#photoStatus,.metric,#graphAlt')}
  if(btn.matches('[data-reason]'))flashText('#photoResult')
 }else if(body.matches('.bg-body')){
  if(btn.matches('.bg-menu button,[data-opt],#bg-stage [data-hit],.bg-minibtn')){scene('#bg-stage');flashText('#bg-heading,#bg-word,#bg-note,#bg-perspective')}
  if(btn.matches('#bg-start,.bg-answer,#bg-practice .bg-minibtn')){const list=all('#bg-practice .bg-answer');for(const [i,el] of list.entries())fade(el,i*70,430);flashText('#bg-practice .bg-feedback')}
 }else if(body.matches('.vt')){
  if(btn.matches('#v-fish,#v-frog,.vt-modes button,.vt-choices button,.vt-pin,#v-quiz')){scene('.vt-plate');flashText('#v-name,#v-part,#v-text,#v-task-title,#v-feedback')}
 }else if(body.matches('.botanical')){
  if(btn.matches('[data-model],#bot-spread,#bot-test,#bot-next,[data-option],[data-part]')){scene('.bot-stage');flashText('#plate-title,#plate-caption,#part-title,#part-body,#part-note,#bot-feedback')}
 }else if(body.matches('.ca-page')){
  if(btn.matches('[data-type],#ca-layers,#ca-mode,#ca-next,[data-id]')){scene('.ca-panel');flashText('#ca-part-title,#ca-desc,#ca-zoom-caption,#ca-observe,#ca-outcome');fade(q('#ca-loupe'),60,510)}
 }else if(body.matches('.ha-body')){
  if(btn.matches('[data-which],#ha-modes button,#ha-prev,#ha-next,.ha-pin')){scene('.ha-content');flashText('#ha-organ,#ha-name,#ha-copy,#ha-stage')}
  if(btn.matches('#ha-answers button'))flashText('#ha-feedback')
 }
 if(btn.matches('.ex-notebtn'))flashText('.ex-status');
 // A quick tactile response; no scale, transform or event interference on the buttons.
 if(btn.matches('button:not(:disabled)')&&!btn.matches('.ha-pin,.vt-pin,.ca-part')){
  play(btn,[{filter:'brightness(1.07)'},{filter:'none'}],220)
 }
}
main.addEventListener('click',e=>{
 if(!motionOK())return;
 const el=e.target instanceof Element?e.target.closest('button,a,[data-part],[data-hit],[data-id],.vt-pin,.ha-pin'):null;
 if(el&&!el.closest('[hidden]')&&!el.matches(':disabled'))requestAnimationFrame(()=>respond(el));
},true);
main.addEventListener('change',e=>{
 if(!motionOK())return;const t=e.target;if(!(t instanceof Element))return;
 if(body.matches('.scope-page')&&t.matches('#slideSelect'))requestAnimationFrame(()=>{scene('.scope-stage');flashText('.stage-caption b,#magnify,#specTitle,#specLook');focusHalo()});
 if(body.matches('.model-page')&&t.matches('#trait,#p1,#p2'))requestAnimationFrame(()=>{scene('#genetics .genvisual');flashText('#parentBrief,#alleles')});
 if(body.matches('.model-page')&&t.matches('input[type=range]'))requestAnimationFrame(()=>{scene('#photosynthesis .genvisual');flashText('.metric,#graphAlt')});
 if(body.matches('.bg-body')&&t.matches('#bg-range'))requestAnimationFrame(()=>{scene('#bg-stage');flashText('#bg-word,#bg-note')})
});
main.addEventListener('toggle',e=>{
 const d=e.target;if(!motionOK()||!(d instanceof HTMLDetailsElement)||!d.open)return;
 const children=Array.from(d.children).filter(n=>n.tagName!=='SUMMARY').slice(0,4);for(const [i,el] of children.entries())rise(el,i*52,530,5);
 requestAnimationFrame(watch)
},true);
const observableFeedback=['taskResult','status','calStatus','genResult','photoStatus','photoResult','bot-feedback','v-feedback','ca-outcome','ha-feedback'];
if('MutationObserver'in window){
 for(const id of observableFeedback){
  const el=document.getElementById(id);if(!el||!main.contains(el))continue;
  let prev=el.textContent.trim();const o=new MutationObserver(()=>{const next=el.textContent.trim();if(next!==prev&&next&&motionOK())ink(el);prev=next});o.observe(el,{childList:true,characterData:true,subtree:true})
 }
 const fs=q('#focusState');if(fs){const ob=new MutationObserver(focusHalo);ob.observe(fs,{childList:true,characterData:true,subtree:true})}
 const j=q('#records');if(j){let count=j.querySelectorAll('.jrow').length;new MutationObserver(()=>{const rows=all('.jrow',j),len=rows.length;if(len>count&&motionOK())for(const el of rows.slice(count))rise(el,80,700,10);count=len}).observe(j,{childList:true})}
 if(body.matches('.model-page'))for(const el of all('#genetics,#photosynthesis,#labHub'))new MutationObserver(queueRefresh).observe(el,{attributes:true,attributeFilter:['hidden']});
}
window.addEventListener('hashchange',queueRefresh);
function preference(){if(off()){body.dataset.labMotion='off';cancelMotion();focusHalo()}else{body.dataset.labMotion='on';start();queueRefresh();focusHalo()}}
reduce.addEventListener?.('change',preference);
new MutationObserver(preference).observe(document.documentElement,{attributes:true,attributeFilter:['data-science-motion']});
window.addEventListener('storage',e=>{if(e.key==='science-motion-off-v1')preference()});
document.addEventListener('visibilitychange',()=>{if(document.hidden)cancelMotion();else if(motionOK())watch()});
start();focusHalo();
})();
