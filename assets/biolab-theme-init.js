(function(){
 try{const t=localStorage.getItem('biolab.theme');document.documentElement.dataset.theme=t==='dark'?'dark':'light'}catch{document.documentElement.dataset.theme='light'}
 addEventListener('DOMContentLoaded',()=>{let b=document.querySelector('.bl-theme-toggle');if(!b)return;function draw(){let dark=document.documentElement.dataset.theme==='dark';b.setAttribute('aria-pressed',String(dark));b.setAttribute('aria-label',dark?'Светлая тема':'Тёмная тема');b.title=dark?'Светлая тема':'Тёмная тема';b.querySelector('span').textContent=dark?'☀':'☾'}b.addEventListener('click',()=>{let dark=document.documentElement.dataset.theme!=='dark';document.documentElement.dataset.theme=dark?'dark':'light';try{localStorage.setItem('biolab.theme',dark?'dark':'light')}catch{}draw()});draw()})
})();
