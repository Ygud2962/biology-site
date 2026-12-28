(function(){
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'),hero=document.querySelector('.bl-hero'),cv=document.querySelector('#biolab-pollen'),art=hero?.querySelector('.bl-hero-img');
 if(hero&&cv&&art&&!reduced.matches){
  const ctx=cv.getContext('2d',{alpha:true});let visible=true,last=0,w=0,h=0,pts=[],raf=0;
  function resize(){const b=hero.getBoundingClientRect();w=b.width;h=b.height;const d=Math.min(devicePixelRatio||1,1.45);cv.width=Math.round(w*d);cv.height=Math.round(h*d);cv.style.width=w+'px';cv.style.height=h+'px';ctx.setTransform(d,0,0,d,0,0);pts=Array.from({length:Math.min(44,Math.max(16,Math.floor(w/25)))},()=>({x:w*(.24+.76*Math.random()),y:h*Math.random(),r:.5+Math.random()*2.2,s:.12+Math.random()*.36,a:.16+Math.random()*.44,p:Math.random()*Math.PI*2}))}
  function frame(t){raf=requestAnimationFrame(frame);if(!visible||document.hidden||t-last<31)return;const dt=Math.min(48,t-last)/16;last=t;ctx.clearRect(0,0,w,h);for(const p of pts){p.y-=p.s*dt;p.x+=Math.sin(t*.00032+p.p)*.22*dt;if(p.y<-10){p.y=h+10;p.x=w*(.28+.72*Math.random())}const a=p.a*(.67+.33*Math.sin(t*.0012+p.p)),r=p.r;ctx.beginPath();ctx.fillStyle='rgba(210,241,167,'+Math.max(.05,a)+')';ctx.shadowBlur=r*4;ctx.shadowColor='rgba(180,255,125,.55)';ctx.arc(p.x,p.y,r,0,Math.PI*2);ctx.fill()}ctx.shadowBlur=0}
  const observer=new ResizeObserver(resize);observer.observe(hero);resize();new IntersectionObserver(entries=>{visible=entries.some(x=>x.isIntersecting)},{threshold:.05}).observe(hero);raf=requestAnimationFrame(frame);
  if(matchMedia('(pointer: fine)').matches){hero.addEventListener('pointermove',e=>{const b=hero.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;art.style.setProperty('--px',(-x*13).toFixed(2)+'px');art.style.setProperty('--py',(-y*10).toFixed(2)+'px')},{passive:true});hero.addEventListener('pointerleave',()=>{art.style.setProperty('--px','0px');art.style.setProperty('--py','0px')})}
  reduced.addEventListener?.('change',e=>{if(e.matches){cancelAnimationFrame(raf);ctx.clearRect(0,0,w,h);art.style.setProperty('--px','0px');art.style.setProperty('--py','0px')}else{last=0;raf=requestAnimationFrame(frame)}});
 }
 const plates=[
  ['plate-leaf.webp','Растительные клетки','Хлоропласты и границы клеток'],
  ['diatoms-small.webp','Диатомовые водоросли','Кремнезёмный панцирь'],
  ['plate-blood.webp','Кровь человека','Форма эритроцитов'],
  ['plate-water.webp','Пресноводный мир','Реснички одноклеточного организма']
 ];
 const lens=document.getElementById('optic-image'),deck=document.querySelector('.bl-specimens');let token=0;
 if(lens&&deck){deck.addEventListener('click',async e=>{let b=e.target.closest('[data-plate]');if(!b)return;const i=Number(b.dataset.plate),p=plates[i],stamp=++token,pre=new Image;pre.src='assets/'+p[0];try{await pre.decode()}catch{return}if(stamp!==token)return;lens.classList.add('changing');const update=()=>{if(stamp!==token)return;lens.src='assets/'+p[0];lens.alt='Учебная иллюстрация: '+p[1];document.querySelector('.bl-lens-scale').textContent='MICRO · 0'+(i+1);document.getElementById('optic-name').textContent=p[1];document.getElementById('optic-description').textContent=p[2];for(const k of deck.querySelectorAll('button'))k.setAttribute('aria-pressed',String(k===b));requestAnimationFrame(()=>lens.classList.remove('changing'))};if(reduced.matches)update();else setTimeout(update,165)})}
 if('IntersectionObserver'in window&&!reduced.matches){let io=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){e.target.classList.add('in-view');io.unobserve(e.target)}},{threshold:.12});for(const n of document.querySelectorAll('.bl-optic-inner,.bl-path,.bl-smart,.bl-about')){n.classList.add('reveal-on-view');io.observe(n)}}
})();
