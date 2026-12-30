(()=>{'use strict';const dock=document.querySelector('.ex-dock');if(!dock)return;
function active(){if(location.pathname.endsWith('study.html')){const p=new URLSearchParams(location.search),hash=new URLSearchParams(location.hash.slice(1)),m=hash.get('mode')||p.get('mode')||'learn';const v=document.querySelector('[data-study-app]')?.dataset.studyView,section=v?(['home','learn'].includes(v)?'book':'target'):(m==='learn'?'book':'target');dock.querySelectorAll('a').forEach(a=>{if(a.dataset.exTab===section)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})}}
active();addEventListener('bio-study-route',active);addEventListener('hashchange',active);addEventListener('popstate',active);
const stageNav=document.querySelector('.station .dock');if(stageNav){let pending=false;
const update=()=>{pending=false;const show=stageNav.getBoundingClientRect().bottom<36;dock.classList.toggle('ex-on',show);dock.inert=!show};
const later=()=>{if(!pending){pending=true;requestAnimationFrame(update)}};
update();addEventListener('scroll',later,{passive:true});addEventListener('resize',later,{passive:true});addEventListener('pageshow',later);addEventListener('hashchange',later)}

})();

/* Shared decorative-motion preference, viewport-aware animation budget and navigation feedback.
   Never use an opacity-zero pre-state; reading and hit targets stay available on failure. */
(()=>{
'use strict';
const root=document.documentElement,key='science-motion-off-v1',reduce=matchMedia('(prefers-reduced-motion: reduce)');
let off=root.dataset.scienceMotion==='off';
try{off=localStorage.getItem(key)==='1'}catch{}
const permitted=()=>!off&&!reduce.matches;
const draw=()=>{if(off)root.dataset.scienceMotion='off';else delete root.dataset.scienceMotion};
draw();

const lookup=document.querySelector('.lookup'),head=lookup?.querySelector('.lookup-head');
let motionButton;
if(head){
 const row=document.createElement('div');row.className='ex-motion-preferences';
 motionButton=document.createElement('button');motionButton.className='ex-motion-toggle';motionButton.type='button';
 const glyph=document.createElement('span');glyph.setAttribute('aria-hidden','true');
 const label=document.createElement('span');motionButton.append(glyph,label);row.append(motionButton);head.insertAdjacentElement('afterend',row);
 function renderButton(){
  motionButton.disabled=reduce.matches;
  motionButton.setAttribute('aria-pressed',String(permitted()));
  label.textContent=reduce.matches?'Анимация: выкл. (система)':off?'Анимация: выкл.':'Анимация: вкл.';
 }
 motionButton.addEventListener('click',()=>{
  if(reduce.matches)return;off=!off;
  try{localStorage.setItem(key,off?'1':'0')}catch{}
  updateChoice();
 });
 motionButton.render=renderButton;renderButton();
}

let observer;const moving=new Map();
function cancelMotion(){for(const a of moving.values())a.cancel();moving.clear()}
function reveal(){
 observer?.disconnect();
 if(!permitted()||!('IntersectionObserver' in window)||!Element.prototype.animate)return;
 const selector='.ex-home .ex-j-inner > :not(.ex-rows), .ex-home .ex-rows a, .ex-reading :is(.fg-row,.fg-grade,.toolbox,.material-item,.lesson-card,.contact-card,.schedule-card,.question-card,.goal-card,.topic-card,.info-box,.download-banner)';
 observer=new IntersectionObserver(entries=>{
  let order=0;
  for(const e of entries){if(!e.isIntersecting)continue;observer.unobserve(e.target);
   if(!permitted()||document.hidden||e.target.matches(':focus-within')||e.target.dataset.motionSeen==='1')continue;
   e.target.dataset.motionSeen='1';
   const anim=e.target.animate([{opacity:.72,translate:'0 13px'},{opacity:1,translate:'0 0'}],{duration:590,delay:Math.min(order++,4)*68,easing:'cubic-bezier(.2,.75,.22,1)',fill:'none'});
   moving.set(e.target,anim);
   const done=()=>{if(moving.get(e.target)===anim)moving.delete(e.target)};
   anim.onfinish=done;anim.oncancel=done;
  }
 },{threshold:.07,rootMargin:'0px 0px -3% 0px'});
 for(const el of document.querySelectorAll(selector))if(el.dataset.motionSeen!=='1')observer.observe(el);
}
function updateChoice(){draw();motionButton?.render();if(!permitted()){observer?.disconnect();cancelMotion()}else reveal();pauseAmbient()}
addEventListener('storage',e=>{if(e.key===key||e.key===null){off=e.newValue==='1';updateChoice()}});
if(reduce.addEventListener)reduce.addEventListener('change',updateChoice);else reduce.addListener(updateChoice);
document.addEventListener('focusin',e=>{for(const [el,a] of moving)if(el.contains(e.target))a.cancel()});

const ambient=new Map([...document.querySelectorAll('.station,.ex-mast,.ex-reading .section-hero')].map(el=>[el,true]));
function pauseAmbient(){for(const [el,inView] of ambient)el.classList.toggle('ex-motion-off',document.hidden||!inView||!permitted())}
if('IntersectionObserver'in window){
 const ambientObserver=new IntersectionObserver(entries=>{for(const e of entries)ambient.set(e.target,e.isIntersecting&&e.intersectionRatio>.005);pauseAmbient()},{threshold:[0,.005]});
 for(const el of ambient.keys())ambientObserver.observe(el);
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)cancelMotion();pauseAmbient()});
pauseAmbient();reveal();

const dock=document.querySelector('.ex-dock');
if(dock){
 const pill=document.createElement('span');pill.setAttribute('aria-hidden','true');pill.className='ex-active-pill ex-pill-initial';dock.prepend(pill);
 let ready=false,queued=false;
 function place(){
  queued=false;
  const a=dock.querySelector('a[aria-current=page]');
  if(!a||!dock.offsetWidth){pill.classList.remove('ex-pill-show');dock.classList.remove('ex-motion-ready');ready=false;return}
  const r=a.getBoundingClientRect(),d=dock.getBoundingClientRect();
  // The common dock itself can be translating during arrival. Subtract the two rects.
  const x=r.left-d.left-dock.clientLeft,y=r.top-d.top-dock.clientTop;
  pill.style.width=r.width+'px';pill.style.height=r.height+'px';pill.style.transform='translate('+x+'px,'+y+'px)';
  if(!dock.classList.contains('ex-motion-ready'))dock.classList.add('ex-motion-ready');
  pill.classList.add('ex-pill-show');
  if(!ready){ready=true;requestAnimationFrame(()=>requestAnimationFrame(()=>pill.classList.remove('ex-pill-initial')))}
 }
 function schedule(){if(!queued){queued=true;requestAnimationFrame(place)}}
 const mutations=new MutationObserver(schedule);mutations.observe(dock,{subtree:true,attributes:true,attributeFilter:['aria-current']});
 if('ResizeObserver'in window)new ResizeObserver(schedule).observe(dock);
 addEventListener('resize',schedule,{passive:true});addEventListener('pageshow',schedule);
 addEventListener('bio-study-route',schedule);document.fonts?.ready.then(schedule);schedule();
}
})();
