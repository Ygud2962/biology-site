(function(){
 const C=window.BioCore;if(!C)return;let state;try{state=C.read(localStorage)}catch{state=C.fresh()}
 const t=C.validate(window.StudyBank).topics,m=C.metrics(t,state),set=(id,v)=>{const n=document.getElementById(id);if(n)n.textContent=v};
 set('home-level',m.level);set('home-xp',m.xp+' XP · до уровня '+m.nextXP+' XP');set('home-count',m.total||'—');set('home-answered',m.answered+' из '+m.total+' решено');set('home-mastered',m.mastered);set('home-rate',m.accuracy===null?'—':m.accuracy+'%');set('home-review',m.due+' заданий к повторению');set('home-errors',m.errors+' заданий для разбора');document.querySelector('#home-xpbar').style.width=m.xp%100+'%';
 if(m.dailyDone){set('home-daily-title','Вызов выполнен');set('home-daily-num','✓');set('home-daily-status','Следующий вызов — завтра')}
 if(state.active?.items?.length){set('home-start','Продолжить обучение →');document.getElementById('home-start').href='study.html?resume=1'}
 // Real advice based on observed mistakes or due reviews, otherwise a new topic. No invented stats.
 const eligible=C.queryTopics(t,{grade:state.preferences.grade||'all'}),rank=(eligible.length?eligible:t).map(topic=>({topic,m:m.per[topic.id]}));
 const best=rank.find(x=>x.m.errors>0)||rank.find(x=>x.m.due>0)||rank.find(x=>x.m.answered===0)||rank.sort((a,b)=>(a.m.accuracy??0)-(b.m.accuracy??0))[0];
 if(best){
  const mode=best.m.errors?'errors':best.m.due?'review':best.m.answered===0?'learn':'practice';
  set('recommend-label',best.m.errors?'Вернуться к ошибкам':best.m.due?'Пришло время повторить':best.m.answered===0?'Ваш следующий материал':'Улучшить результат');
  set('recommend-title',best.topic.title);set('recommend-text',best.m.errors?best.m.errors+' заданий, которые вызвали трудности':best.m.due?best.m.due+' заданий к повторению':best.topic.summary);
  document.getElementById('recommend-link').href='study.html?mode='+mode+'&topic='+encodeURIComponent(best.topic.id);
 }
 let holder=document.getElementById('week-chart'),history=Array.from({length:7},(_,i)=>{let d=new Date();d.setDate(d.getDate()-6+i);const day=C.today(d);let ss=state.sessions.filter(s=>s.day===day);return {d,day,count:ss.reduce((n,s)=>n+s.graded,0),correct:ss.reduce((n,s)=>n+s.correct,0)}});
 if(holder){const max=Math.max(5,...history.map(d=>d.count));holder.replaceChildren(...history.map(x=>{let div=document.createElement('div');div.className='bl-week-day';div.setAttribute('aria-label',new Intl.DateTimeFormat('ru',{weekday:'long',day:'numeric',month:'long'}).format(x.d)+': '+x.count+' проверено, '+x.correct+' верно');let span=document.createElement('span');span.className='bl-week-bar';span.style.setProperty('--height',100*x.count/max+'%');let correct=document.createElement('i');correct.style.setProperty('--correct',x.count?100*x.correct/x.count+'%':'0%');span.append(correct);let n=document.createElement('b');n.textContent=x.count;let p=document.createElement('small');p.textContent=new Intl.DateTimeFormat('ru',{weekday:'short'}).format(x.d);div.append(n,span,p);return div}))}
 set('week-total',history.reduce((n,d)=>n+d.count,0)+' проверено за неделю');
})();
