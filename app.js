"use strict";
let stamp=0,lastPanel='',returnFocus=null;
function fit13(){let width=window.innerWidth/(opt().scale/100),body=document.body;body.style.zoom=opt().scale/100;body.classList.toggle('stack13',width<=920);body.classList.toggle('tiny13',width<=620);chainEq();centerPhase()}
window.addEventListener('resize',fit13);
function resumeClock(){let id=++stamp;requestAnimationFrame(()=>requestAnimationFrame(()=>{if(id===stamp&&page==='run'&&F?.q&&!F.q.paused&&!document.hidden&&$('#overlay').hidden&&!tick){tick=performance.now();clock()}}))}
function pop(title,s){freeze();if($('#overlay').hidden)returnFocus=document.activeElement;$('#app').inert=true;let el=$('#overlay');el.innerHTML=`<div class="modal" role="dialog" aria-label="${esc(title)}"><div class="modal-head"><h2>${esc(title)}</h2>${btn('Закрыть','closePop()','small')}</div>${s}</div>`;el.hidden=false;el.scrollTop=0;el.querySelector('.modal-head button').focus({preventScroll:true})}
function closePop(){if(!$('#overlay').hidden&&F?.type==='duel'&&page==='run'&&$('.modal')?.getAttribute('aria-label')==='Пауза'&&(F.q||F.miss)&&!F.receipt)return resumeDuel();$('#app').inert=false;$('#overlay').hidden=true;if(returnFocus?.isConnected)returnFocus.focus({preventScroll:true});returnFocus=null;$('#overlay').innerHTML='';resumeClock()}
function go(p){freeze();page=p;closePop();commit();window.scrollTo(0,0)}
function commit(){save();render()}
function render(){freeze();fit13();let panel=page==='run'?F.q?'task':F.miss?'miss':F.receipt?'reply':'field':page;if(panel!==lastPanel)window.scrollTo(0,0);lastPanel=panel;Sound.play(page==='run'&&['siege','duel'].includes(F?.type)?'battle':'menu');$('#app').innerHTML=page==='menu'?menu():page==='map'?world():page==='result'?results():page==='end'?epilogue():head(titleRun(F.type)+' · '+L[F.i].name)+(F.type==='siege'&&!F.q&&!F.miss&&!F.receipt?board():prompt13());chainEq();centerPhase();if(document.fonts)document.fonts.ready.then(()=>{chainEq();centerPhase()});if($('#ans13')&&$('#overlay').hidden)$('#ans13').focus({preventScroll:true});resumeClock()}
function restart13(){if(!confirm('Начать заново? Прежний профиль останется в контрольной точке.'))return;save();Store.set(slot()+'-check',S);let o=opt();S=fresh();S.options=o;S.sessions=1;F=null;go('menu');toast('Выбери режим и начни приключение')}
function abort13(){if(!F||!confirm('Закончить текущее задание без награды за победу?'))return;let p=F.back;F=null;go(p==='end'||p==='menu'?p:'map')}
function pauseGame(){freeze();save();let duel=F?.type==='duel'&&page==='run'&&!!(F.q||F.miss),live=duel&&!F.q?.schoolLoop;pop('Пауза',(live?'<p class="pause-note">Когда вернёшься, текущий пример засчитается брошенным: как промах без урона хранителю и без награды. Ты получишь новый пример.</p>':'')+group(ibt('arrow',live?'Вернуться в дуэль':'Продолжить',live?'resumeDuel()':'closePop()','primary')+ibt('settings','Настройки','settings()')+ibt('book','Лагерь','journal()')+ibt('quill','Журнал боя','logBook()')+ibt('map','Сохранить и выйти',"go('menu')")+btn('Покинуть задание','abort13()')))}
function logBook(){let r=F||S.results;if(!r)return;pop('Журнал действий',btn('Скачать журнал',"download('log',(F||S.results).log)")+join(r.log.slice().reverse().map(l=>box(`<b>§${l.p} · ${esc(l.task)}</b><p>${esc(l.input??'Время')} · ${l.ok?'Верно':'Ошибка'} · ${l.auto?'Автоответ':l.second?'Исправление':l.solo?'Самостоятельно':'С опорой'} · ${l.seconds} с</p>${esc(l.solution)}<br>${esc(l.result||'')}`)))+join(r.events.map(e=>box(esc(e)))))}
function resultFace(r){if(r.t==='duel')return `<img class="medal result-face13" src="ui/duel-${duelFoe[r.i]}.webp" alt="">`;if(r.t==='siege')return `<img class="medal result-face13 fort-face13" src="ui/fort-${L[r.i].icon}.webp" alt="">`;return pic('master')}
function duelTurns(log){let turns=[];for(let row of log||[]){let t=row.second&&turns.at(-1)||{rows:[]};if(!t.rows.length)turns.push(t);t.rows.push(row)}
 return turns.filter(t=>t.rows.some(r=>r.settled)).map(t=>{let tone=t.rows[0].tone||(!t.rows.at(-1).ok?'miss':t.rows[0].solo&&!t.rows.at(-1).second?'clean':'hint2');return {p:t.rows[0].p,ok:tone!=='miss',clean:tone==='clean'}})}
function duelDotRow(label,turns,pick,kind){let n=turns.filter(pick).length;return `<div class="result-dots-row13"><span>${label}</span><span class="result-dots13" role="img" aria-label="${label}: ${n} из ${turns.length}">${turns.map(t=>`<i class="${pick(t)?kind:'off'}"></i>`).join('')}</span></div>`}
function duelTopicBits(turns){let map=new Map;for(let t of turns){let x=map.get(t.p)||{p:t.p,n:0,ok:0,clean:0};x.n++;x.ok+=+t.ok;x.clean+=+t.clean;map.set(t.p,x)}
 let list=[...map.values()],rate=x=>x.n?x.ok/x.n:0,ranked=list.slice().sort((a,b)=>rate(b)-rate(a)||b.clean-a.clean||a.p-b.p),name=p=>course[p].name;
 let failed=list.filter(x=>x.ok<x.n).sort((a,b)=>rate(a)-rate(b)||a.clean-b.clean||a.p-b.p);
 let better=failed.length?ranked.filter(x=>x.ok===x.n):ranked;
 if(failed.length&&!better.length)better=ranked.slice(0,1).filter(x=>x.ok);
 let worse=failed.slice(0,3);
 return {better:better.map(x=>name(x.p)),worse:worse.map(x=>name(x.p)),failed:failed.map(x=>x.p),even:!failed.length}}
function duelTopics13(turns){if(!turns.length)return '';let t=duelTopicBits(turns),bits=[];
 if(t.even)bits.push(`<p>Все темы прошли ровно${t.better.length?': '+t.better.map(esc).join(' · '):''}.</p>`);
 else{
  if(t.better.length)bits.push(`<p><b>Лучше</b> ${t.better.map(esc).join(' · ')}</p>`);
  if(t.worse.length)bits.push(`<p><b>Слабее</b> ${t.worse.map(esc).join(' · ')}</p>`)}
 let drill='';
 if(t.failed.length){let say=t.failed.length===1?'«'+esc(course[t.failed[0]].name)+'»':'эти темы';
  drill=`<div class="result-drill13"><p>Стоит потренировать ${say}.</p>${ibt('quill','Потренировать',`start('train',[${t.failed.join(',')}],3)`)}</div>`}
 return bits.length||drill?`<div class="result-topics13">${join(bits)}${drill}</div>`:''}
function duelResult(r){let turns=duelTurns(r.log),name=boss(r.i).name,story=r.win?r.story:'Награда за ответы сохраняется.';
 let changed=r.items.length?r.items.map(t=>t.split(' · ')[0]):r.win?[]:['Земля и армия без изменений'];
 let loot=`${goldUI(r.gold,true)}　·　+${r.xp} XP　·　${r.mr>=0?'+':''}${r.mr} MR`;
 let next=r.win?['tower','На карту к осаде']:['map','На карту'];
 return head(titleRun(r.t))+`<section class="panel book13 result13 result-duel13${r.win?'':' is-loss'}">
  <figure class="result-portrait13"><span class="result-frame13"><img src="ui/duel-${duelFoe[r.i]}.webp" alt="${esc(name)}"></span><figcaption>${esc(name)}</figcaption></figure>
  <div class="result-main13"><p class="result-kicker13">Дуэль · ${esc(L[r.i].name)}</p><h1 class="${r.win?'ok13':'bad13'}">${r.win?'Победа':'Поражение'}</h1><p class="result-story13">${esc(story)}</p>${changed.length?`<h2>Что изменилось</h2><ul class="result-changed13">${join(changed.map(t=>`<li>${esc(t)}</li>`))}</ul>`:''}<h2>Награда</h2><p class="result-loot13">${loot}</p>
  ${turns.length?`<div class="result-dots-block13">${duelDotRow('Верно',turns,t=>t.ok,'ok')}${duelDotRow('Самостоятельно',turns,t=>t.clean,'solo')}</div>`:''}${duelTopics13(turns)}</div>
  ${group(ibt(next[0],next[1],"go('map')",'primary')+ibt('bag','Снаряжение','journal(1)')+ibt('quill','Журнал боя','logBook()'))}</section>`}
function results(){let r=S.results;if(r.t==='duel')return duelResult(r);
 let siege=r.t==='siege',train=r.t==='train',battle=siege,txt=r.win?train?'Тренировка завершена':'Победа':battle?'Поражение':'Попробуем ещё?',next=siege&&r.win&&S.won===7?'end':!siege&&['menu','end'].includes(r.back)?r.back:'map';
 let act=next==='end'?['crest','К финалу']:next==='menu'?['map','В главное меню']:['map','На карту'];
 let who=siege?L[r.i].name:'',story=r.win?r.story:battle?'Награда за ответы сохраняется.':r.story;
 let changed=r.items.length?r.items.map(t=>t.split(' · ')[0]):battle&&!r.win?['Земля и армия без изменений']:[];
 let loot=`${goldUI(r.gold,true)}　·　+${r.xp} XP　·　${r.mr>=0?'+':''}${r.mr} MR`;
 return head(titleRun(r.t))+`<section class="panel book13 result13">${resultFace(r)}<p class="result-kicker13">${esc(titleRun(r.t))}${who?' · '+esc(who):''}</p><h1 class="${r.win?'ok13':'bad13'}">${txt}</h1><p class="result-story13">${esc(story)}</p>${changed.length?`<h2>Что изменилось</h2><ul class="result-changed13">${join(changed.map(t=>`<li>${esc(t)}</li>`))}</ul>`:''}<h2>Награда</h2><p class="result-loot13">${loot}</p><p class="result-score13">Верно ${r.correct} из ${r.n} · самостоятельно ${r.clean}</p>${group(ibt(act[0],act[1],`go('${next}')`,'primary')+ibt('bag','Снаряжение','journal(1)')+ibt('quill','Журнал боя','logBook()'))}</section>`}
function epilogue(){return head('Свободная Цифроляндия')+`<section class="panel book13">${pic('princess')}<div class="stars reveal13">◆ ◆ ◆ ◆ ◆ ◆ ◆</div><h1>Цифроляндия свободна!</h1><p>Семь осколков соединяются. Над Цитаделью впервые за долгие годы светлеет небо. Логика распахивает ворота, а Снежок тянется за яблоком.</p><p><b>Лорд Хаоса:</b> «Ты ведь не мог запомнить все числа мира!»<br><b>${esc(S.name)}:</b> «Мне и не пришлось. Я научился понимать, как они устроены».<br><b>Арифметикус:</b> «В этом и заключается главный секрет Магистра!»</p><h2>${S.crown?'Великий Магистр':'Хранитель равновесия'}</h2>${summary()}<p>Башня: пять решений подряд, на каждом пятом этаже — десять. Экспедиция: доставь письмо Принцессы через семь испытаний.</p>${group(btn('Карта',"go('map')",'primary')+btn('Башня · '+(S.tower+1),"start('tower',ME.shuffle(paras.slice(),rng),(S.tower+1)%5?5:10)")+btn('Экспедиция',"start('trip',paras,7)")+btn('Великий Магистр · 30 ★★★',"start('exam',paras,10)",'',!paras.every(p=>stars(p)===3)))}</section>`}
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!$('#overlay').hidden)closePop();else if(page==='run')pauseGame();else settings()}if(e.key==='Enter'&&F?.receipt&&page==='run'&&$('#overlay').hidden&&e.target===document.body&&!e.repeat)afterTurn()});render();
