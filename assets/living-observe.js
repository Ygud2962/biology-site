/* Hero illustration lens, progressive enhancement, no network or tracking. */
(() => {
  const open=document.getElementById('morpho-open'), dialog=document.getElementById('morpho-look');
  if(!open || !dialog || typeof dialog.showModal!=='function') return;
  const copy={
    all:'У бабочки две пары крыльев. На иллюстрации видна одна сторона: переднее крыло лежит над задним.',
    wing:'Найдите переход от синего к бирюзовому. Перелив у морфо возникает благодаря тому, как микроскопические структуры чешуек отражают свет.',
    head:'Проследите два тонких усика, выходящих от головы. Они помогают бабочке улавливать запахи.'
  };
  const note=dialog.querySelector('#morpho-note'), buttons=dialog.querySelectorAll('[data-look]'), close=dialog.querySelector('[data-look-close]');
  function change(key){if(!copy[key])return;dialog.dataset.detail=key;note.textContent=copy[key];for(const b of buttons)b.setAttribute('aria-pressed',String(b.dataset.look===key))}
  open.hidden=false;
  open.addEventListener('click',()=>{change('all');dialog.showModal();close.focus({preventScroll:true})});
  close.addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{if(e.target===dialog){dialog.close();return}const el=e.target.closest('[data-look]');if(el)change(el.dataset.look)});
  dialog.addEventListener('close',()=>open.focus({preventScroll:true}));
})();
