"use strict";
function applyAction(q,ok,clean,auto){let a=F.action,fast=clean&&q.speed>0&&q.ms<=q.limit*500,part=!ok?0:q.retry?(wear(0)?.7:.5):fast?1.25:clean||auto?1:.75,block=!ok?0:q.retry?.25:fast?.8:clean||auto?.6:.4;
 let extra=[];if(part===.75&&wear(1)&&!F.feather&&['duel','attack'].includes(a.type)){part=1;F.feather=true;extra.push('Перо Писца')}
 if(!ok&&wear(7)&&!F.grace&&['duel','defend'].includes(a.type)){F.grace=true;block=1;extra.push('Сострадание')}
 if(F.type==='duel'){let n=Math.min(F.hp,Math.round(part*10));F.hp-=n;if(!n&&block!==1)F.lives--;return n?`Хранитель теряет ${n} здоровья. ${fast?'Быстрый удар!':''}`:block===1?'Сострадание сохранило сердце.':'Промах. Потеряно одно сердце.'}
 if(F.type!=='siege')return ok?q.retry?'Исправлено!':'Верно!':'Пока не получилось.';
 let u=active(),t=F.units[a.to],text='';if(ok&&targets().some(v=>v.shield)){
 unique(F.shieldKeys,q.p);if(F.shieldKeys.length>=2||opt().allowed.length===1){for(let v of targets())v.shield=false;extra.push('Щит разрушен!')}else extra.push('Щит: нужен другой приём')}
 if(a.type==='node'){if(ok){F.nodes=F.nodes.filter(p=>p!==a.pos);if(empty(a.pos))u.pos=a.pos;text=nodeName[F.i]+' · готово! Осталось: '+F.nodes.length}else text='Печать не поддалась. Попробуй на следующем ходу.'}
 else if(a.type==='heal')text='Восстановлено здоровья: '+heal(t,count(u)*u.healPerCreature*part);
 else{let defense=a.type==='defend',base=defense?a.amount:roll(u,t),res=hurt(t,defense?base*(1-block):base*part);text=defense?`Отражено ${base-Math.round(base*(1-block))}. ${unitName(t)}: получено ${res.n} урона.`:ok?(immune(t)?'Удар остановлен щитом.':`Нанесено ${res.n} урона. ${fast?'Быстрый удар!':''}`):'Промах.';
 if(res.lost)text+=` Потери ${defense?'отряда':'врага'}: ${res.lost}.`;
 if(defense&&clean&&wear(2)&&!immune(u)){let x=hurt(u,base*(has('art')?.75:.5));extra.push('Зеркальный Щит: врагу −'+x.n)}
 if(!defense&&res.n)F.echo={to:t.id,n:res.n};if(ok&&res.n&&t.hp&&u.hp&&reply(u,t)&&!immune(u)){t.counter=true;let x=hurt(u,roll(t,u));extra.push(`Ответный удар: −${x.n}, потери: ${x.lost}`)}}
 return [text,...extra].join(' · ')}
function magic(j){if(F?.type!=='siege'||F.setup||F.q||F.miss||F.receipt||F.casts>=1+Number(has('master'))||!knows(j)||S.mr<price(j))return;let u=active(),p=near(u.pos).find(empty),t=F.units[F.echo?.to],shield=targets().filter(v=>v.shield),n=0,text='';
 switch(j){case 0:if(F.reduce)return;F.reduce=true;break;case 1:if(p==null)return toast('Нет свободной соседней клетки');n=Math.ceil(count(u)/2)*u.baseHP;F.units.push({...u,id:F.units.length,pos:p,hp:n,max:n,until:F.round+1});break;
 case 2:if(F.half)return;F.half=true;break;case 3:if(!shield.length)return toast('Нет щитов орков');shield.slice(0,wear(9)?99:1).forEach(v=>v.shield=false);break;case 4:if(F.boost===F.round)return;F.boost=F.round;break;
 case 5:if(!t?.hp)return toast('Нужен предыдущий удар по живой цели');text=' · урон '+hurt(t,F.echo.n/2).n;F.echo=null;break;
 case 6:if(F.square||!team().some(v=>v.k==='mage'))return toast('Нужны неусиленные маги');F.square=true;break;
 case 7:if(!shield.length&&(!F.nodes.length||![2,5,6].includes(F.i)))return toast('Нет магической защиты');shield.forEach(v=>v.shield=false);if([2,5,6].includes(F.i))F.nodes.shift();break;
 case 8:n=sum(team().map(v=>heal(v,.3*v.max)));if(!n)return toast('Все здоровы');text=' · восстановлено '+n;break}
 F.preview=null;F.advice=null;S.mr-=price(j);F.casts++;Sound.effect('magic');closePop();event13(spells[j][0]+text+' · −'+price(j)+' MR');if(!done())commit()}
function breath(){if(!has('breath')||F.breath)return;let u=active(),x=heal(u,u.max/5);if(!x)return toast('Здоровье полное');F.breath=true;event13('Второе дыхание: +'+x);commit()}
let tick=0;
function freeze(){if(tick&&F?.q)F.q.ms+=performance.now()-tick;tick=0}
function clock(){let q=F?.q;if(!q||!tick||q.paused)return;let ms=q.ms+performance.now()-tick,grow=q.grow,pct=grow?Math.min(100,100*ms/(q.limit*1000)):Math.max(0,100*(1-ms/(q.limit*1000)));
 if($('#clock13'))$('#clock13').textContent=grow?(ms/1000).toFixed(1)+' с ↑':Math.max(0,Math.ceil(q.limit-ms/1000))+' с';
 let bar=$('#q-progress');if(bar){bar.style.width=pct+'%';bar.style.background=grow?'#6fd6a2':'#ff7164'}
 if(q.speed===3&&ms>=q.limit*1000)answer13(null)}
setInterval(clock,100);document.addEventListener('visibilitychange',()=>{freeze();lastTime=Date.now();if(document.hidden&&page==='run'&&$('#overlay').hidden)pauseGame();else if(!document.hidden)resumeClock()});
function answer13(val,auto=false){let q=F?.q;if(!q||page!=='run'||!$('#overlay').hidden)return;freeze();if(F.drop){val='Брошено'}else if(val!==null){val=String(val).trim().replace(',','.');if(!/^\d+(\.\d+)?$/.test(val)||!isFinite(+val)){resumeClock();return toast('Введи число')};val=+val}
 let ok=val===q.answer,info=record(q,ok,val,auto);if(F.drop)info.msg.unshift('Пример брошен во время паузы. Засчитан как промах.');
 // School: mandatory explain → similar. Duel/siege: soft second chance.
 if(!ok&&!q.retry&&!auto&&!F.drop&&((F.type==='train')||(['duel','siege'].includes(F.type)&&F.count!==0))){
  F.miss={p:q.p,fact:q.fact,input:val,answer:q.answer,solution:q.solution,why:q.why,labels:q.engine?.labels,schoolLoop:F.type==='train'};F.q=null;Sound.effect('bad');return commit()}
 settle(q,ok,info,auto)}
function retry13(yes){if(!F?.miss)return;let m=F.miss;F.miss=null;if(yes)ask(F.action,{p:m.p,form:'direct',fact:m.fact,schoolLoop:!!m.schoolLoop});else settle(m,false,{msg:[],clean:false},false)}
function settle(q,ok,info,auto){let row=F.log.at(-1),text=applyAction(q,ok,info.clean,auto);row.result=text;F.n++;F.correct+=+ok;F.clean+=+info.clean;let tone=!ok||F.drop?'miss':!info.clean?q.help===1&&!q.retry?'hint1':'hint2':'clean';F.log.filter(r=>!r.settled).forEach(r=>{r.settled=true;r.tone=tone});F.drop=false;F.q=null;F.receipt={text,msg:info.msg,ok,input:row.input,answer:row.answer,solution:row.solution,labels:q.engine?.labels,retry:!!q.retry};event13(text);Sound.effect(ok?'good':'bad');commit()}
function resumeDuel(){if(F?.type!=='duel'||page!=='run'||F.receipt)return closePop();let q=F.q,m=F.miss;$('#overlay').hidden=true;closePop();if(m)return retry13(false);if(q){F.drop=true;answer13(null)}}
function hint13(){freeze();let q=F.q;if(!q||q.help>=3)return;q.help++;q.paused=true;commit()}
function rune(){if(!wear(6)||F.rune||F.type==='exam')return;F.rune=true;answer13(F.q.answer,true)}
