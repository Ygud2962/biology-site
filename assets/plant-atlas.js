/* Original school botany plates: geometry is illustrative, not a species identification key. */
(() => {
  'use strict';
  const $ = s => document.querySelector(s), $$ = s => Array.from(document.querySelectorAll(s));
  const content = {
    flower: {
      title:'Обоеполый цветок', caption:'Общий вид', apart:'Детали вразнос', open:'Разобрать цветок', close:'Собрать цветок',
      limit:'Сборная схема, а не портрет вида. Число частей и их пропорции условны. При разборке части раздвигаются только для удобства наблюдения.',
      prompt:'Предложите отличить защитные части от частей, участвующих в размножении. Пусть ученики покажут, откуда и куда переносится пыльца при опылении.',
      items:[
        ['sepals','Чашелистики','Образуют чашечку. У многих растений она защищает развивающийся цветок, пока он в бутоне.','Зелёные заострённые листочки снаружи, под лепестками.','Какие части образуют чашечку и прикрывают бутон?'],
        ['petals','Лепестки','Вместе образуют венчик. У многих насекомоопыляемых растений окраска венчика помогает опылителю заметить цветок.','Широкие розовые пластинки расположены между чашечкой и тычинками.','Какие части цветка вместе называются венчиком?'],
        ['stamens','Тычинки','У каждой есть тычиночная нить и пыльник. Внутри пыльника образуются пыльцевые зёрна.','Тонкие нити с золотистыми пыльниками окружают пестик.','На каких органах находятся пыльники, в которых созревает пыльца?'],
        ['pistil','Пестик','На рыльце при опылении попадает пыльца. Под ним расположен столбик, внизу — завязь с семязачатками.','В центре виден зеленоватый орган с расширенным основанием и светлым рыльцем.','Какой орган несёт и рыльце, принимающее пыльцу, и завязь с семязачатками?']
      ]
    },
    leaf: {
      title:'Лист в разрезе', caption:'Поперечный срез', apart:'Раздвинутые слои', open:'Раздвинуть слои', close:'Соединить слои',
      limit:'Схема типичного листа двудольного растения с разным строением верхней и нижней сторон. Устьице показано снизу; у других листьев расположение тканей и устьиц может отличаться. Размеры не в масштабе.',
      prompt:'Попросите проследить путь углекислого газа от устьичной щели через межклетники к фотосинтезирующим клеткам. Затем сравните этот путь с движением воды по сосудам ксилемы.',
      items:[
        ['cuticle','Кутикула','Прозрачное покрытие из веществ, выделяемых клетками эпидермы. Оно уменьшает потерю воды через поверхность листа.','Тонкая светлая кайма снаружи. Кутикула не является слоем клеток.','Какое наружное покрытие уменьшает испарение и само не состоит из клеток?'],
        ['epidermis','Эпидерма','Покровная ткань отделяет внутренние ткани от среды. В этой модели её клетки образуют по одному слою сверху и снизу.','Почти бесцветные сомкнутые клетки сразу под кутикулой. Эпидерму также называют кожицей.','Как называется покровная ткань, которая образует верхнюю и нижнюю кожицу?'],
        ['palisade','Столбчатая ткань','Её вытянутые клетки содержат много хлоропластов. Здесь активно идёт фотосинтез. Вместе с губчатой тканью она образует мезофилл.','Плотный ряд продолговатых клеток под верхней кожицей. Тёмные зёрна обозначают хлоропласты.','В какой ткани вытянутые фотосинтезирующие клетки стоят плотным рядом?'],
        ['spongy','Губчатая ткань','Её клетки тоже фотосинтезируют. Крупные межклетники соединены между собой и облегчают движение газов внутри листа.','Рыхло расположенные клетки неправильной формы. Тёмные промежутки — заполненные воздухом межклетники.','В какой части мезофилла больше всего крупных воздушных промежутков?'],
        ['vein','Жилка','В жилке проходят проводящие ткани. Ксилема доставляет в лист воду и минеральные вещества; флоэма переносит органические вещества.','Пучок в толще листа: сверху показаны крупные сосуды ксилемы, снизу — флоэма.','Где рядом проходят ткани, проводящие воду и продукты фотосинтеза?'],
        ['stoma','Устьице','Две замыкающие клетки регулируют ширину щели. Через неё углекислый газ может входить в лист, а водяной пар — выходить.','Небольшая щель между двумя зеленоватыми клетками в нижней кожице.','Где две замыкающие клетки регулируют газообмен и испарение?']
      ]
    }
  };
  const state = {model:'flower', active:0, apart:false, quiz:false, step:0, solved:false, completed:false, order:[]};
  const pad = n => String(n).padStart(2,'0');
  const data = () => content[state.model];
  function chooseModel(){
    const next = location.hash.toLowerCase()==='#leaf'?'leaf':'flower';
    Object.assign(state,{model:next,active:0,apart:false,quiz:false,step:0,solved:false,completed:false,order:[]});
    document.title=data().title+' · Атлас растений · Ресурсный центр «Биология»';
    $$('[data-board]').forEach(n => n.hidden = n.dataset.board!==next);
    $$('[data-model]').forEach(n => n.dataset.model===next?n.setAttribute('aria-current','true'):n.removeAttribute('aria-current'));
    $('#plate-code').textContent='Таблица '+(next==='flower'?'01':'02')+' / 02';
    $('#plate-title').textContent=data().title;$('#bot-limit').textContent=data().limit;$('#bot-prompt').textContent=data().prompt;
    $('#bot-options').replaceChildren(...data().items.map((item,i) => {
      const b=document.createElement('button');b.type='button';b.dataset.option=item[0];
      const num=document.createElement('span');num.setAttribute('aria-hidden','true');num.textContent=pad(i+1);
      const name=document.createElement('b');name.textContent=item[1];b.append(num,name);b.addEventListener('click',()=>select(i));return b;
    }));
    draw();
  }
  function draw(){
    const d=data(), it=d.items[state.active], target=state.order[state.step], waiting=state.quiz&&!state.solved;
    $('#plant-stage').classList.toggle('apart',state.apart);
    $('#plate-caption').textContent=state.apart?d.apart:d.caption;
    $('#bot-spread').setAttribute('aria-pressed',String(state.apart));$('#spread-label').textContent=state.apart?d.close:d.open;
    $('#bot-test').setAttribute('aria-pressed',String(state.quiz));$('#bot-test').textContent=state.quiz?'Выйти из проверки':'Проверить себя';
    $('#part-code').textContent=state.quiz?'Проверка · '+pad(state.step+1)+' / '+pad(d.items.length):'Деталь '+pad(state.active+1)+' / '+pad(d.items.length);
    $('#part-title').textContent=waiting?'Найди деталь':it[1];
    $('#part-body').textContent=waiting?d.items[target][4]:it[2];
    $('#part-note-label').textContent=waiting?'Как ответить':'Как узнать';
    $('#part-note').textContent=waiting?'Нажми на деталь рисунка, её номер или название ниже. Модель можно разобрать.':it[3];
    $('#parts-heading').textContent=waiting?'Варианты ответа':'Выбери деталь';
    $$('[data-option]').forEach((b,i)=>{const picked=!waiting&&state.active===i;b.setAttribute('aria-pressed',String(picked));b.classList.toggle('chosen',picked)});
    const board=$('[data-board="'+state.model+'"]');
    board.querySelectorAll('[data-part]').forEach(n=>n.classList.toggle('picked',!waiting&&n.dataset.part===it[0]));
    $('#bot-feedback').textContent='';
    $('#bot-next').hidden=true;
  }
  function select(i){
    if(state.quiz){
      if(state.solved) return;
      if(i!==state.order[state.step]){
        $('#bot-feedback').textContent='Пока нет: это '+data().items[i][1].toLocaleLowerCase('ru')+'. Сравни функцию с вопросом и попробуй ещё раз.';
        return;
      }
      state.active=i;state.solved=true;draw();
      const last=state.step+1===data().items.length;
      $('#bot-feedback').textContent=last?'Верно! Все детали этой модели определены.':'Верно! Прочитай короткое пояснение к детали.';
      $('#bot-next').textContent=last?'Завершить проверку →':'Следующий вопрос →';$('#bot-next').hidden=false;
    } else {state.active=i;draw()}
  }
  $('#bot-spread').addEventListener('click',()=>{state.apart=!state.apart;$('#plant-stage').classList.toggle('apart',state.apart);$('#plate-caption').textContent=state.apart?data().apart:data().caption;$('#bot-spread').setAttribute('aria-pressed',String(state.apart));$('#spread-label').textContent=state.apart?data().close:data().open});
  $('#bot-test').addEventListener('click',()=>{
    state.quiz=!state.quiz;state.solved=false;state.step=0;state.order=data().items.map((_,i)=>i);
    for(let i=state.order.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[state.order[i],state.order[j]]=[state.order[j],state.order[i]]}
    draw(); if(state.quiz && window.matchMedia('(max-width:760px)').matches) $('#part-code').scrollIntoView({block:'start',behavior:'instant'});
  });
  $('#bot-next').addEventListener('click',()=>{
    if(state.step+1===data().items.length){state.quiz=false;state.solved=false;draw();$('#bot-test').focus();return}
    ++state.step;state.solved=false;draw();$('[data-option]').focus();
  });
  $('#plant-stage').addEventListener('click',e=>{const n=e.target.closest('[data-part]');if(!n)return;const i=data().items.findIndex(a=>a[0]===n.dataset.part);if(i>=0)select(i)});
  window.addEventListener('hashchange',chooseModel);chooseModel();
})();
