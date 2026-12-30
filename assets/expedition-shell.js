(()=>{'use strict';const dock=document.querySelector('.ex-dock');if(!dock)return;
function active(){if(location.pathname.endsWith('study.html')){const p=new URLSearchParams(location.search),hash=new URLSearchParams(location.hash.slice(1)),m=hash.get('mode')||p.get('mode')||'learn';const v=document.querySelector('[data-study-app]')?.dataset.studyView,section=v?(['home','learn'].includes(v)?'book':'target'):(m==='learn'?'book':'target');dock.querySelectorAll('a').forEach(a=>{if(a.dataset.exTab===section)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})}}
active();addEventListener('bio-study-route',active);addEventListener('hashchange',active);addEventListener('popstate',active);
const stageNav=document.querySelector('.station .dock');if(stageNav){let pending=false;
const update=()=>{pending=false;const show=stageNav.getBoundingClientRect().bottom<36;dock.classList.toggle('ex-on',show);dock.inert=!show};
const later=()=>{if(!pending){pending=true;requestAnimationFrame(update)}};
update();addEventListener('scroll',later,{passive:true});addEventListener('resize',later,{passive:true});addEventListener('pageshow',later);addEventListener('hashchange',later)}

})();
