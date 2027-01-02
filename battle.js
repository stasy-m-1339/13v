"use strict";
// Odd-row offset grid. All state (including unresolved attacks) is JSON.
const cells=Array.from({length:63},(_,i)=>i),row=p=>Math.floor(p/9),col=p=>p%9,ax=p=>col(p)-Math.floor(row(p)/2),dist=(a,b)=>{let x=ax(a)-ax(b),y=row(a)-row(b);return Math.max(Math.abs(x),Math.abs(y),Math.abs(x+y))},near=p=>cells.filter(x=>dist(x,p)===1),living=(side=null)=>F.units.filter(u=>u.hp>0&&(side==null||u.foe===side)),at=p=>living().find(x=>x.pos===p),active=()=>F.units[F.turn],count=u=>Math.ceil(u.hp/u.baseHP),unitName=u=>U[u.k].name,empty=p=>!at(p)&&!F.rocks.includes(p),targets=()=>living(true),team=()=>living(false);
const nodes=[[],[28],[15,51],[14,50],[35],[14,33,50],[15,32,51]],nodeName=['','Архив','Источник','Переправа','Ворота','Печать','Кристалл'];
function unit(k,pos,foe){let u=troops(k,foe),size=u.count;if(foe){let scale=C().scales[opt().war]/100;if(size===1)u.baseHP=Math.ceil(u.baseHP*scale);else size=Math.ceil(size*scale);let m=S.meet[k]??={seen:0,defeat:0};m.seen++}
 let hp=u.baseHP*size;F.units.push({...u,k,pos,id:F.units.length,hp,max:hp,foe,shield:k==='orc',guard:false})}
function castleCell(i){for(let p of [35,44,26,53,17,8,62])if(!nodes[i].includes(p))return p;return 44}
function deploy(){let i=F.i,castle=castleCell(i),rocks=[[12,49,23],[13,40,48],[12,21,39,48],[22,31,40],[4,13,22,40,49,58],[11,24,46],[12,23,39,49]][i].slice();if(!rocks.includes(castle))rocks.push(castle);Object.assign(F,{units:[],nodes:nodes[i].slice(),rocks,cover:[20,42],castle,queue:[],setup:true,turn:0,round:0,pages:6,shieldKeys:[],casts:0});allies.slice(0,Math.max(S.duels,1)).forEach((k,j)=>unit(k,[27,9,45,36][j],false));C().army[i].forEach((k,j)=>unit(k,[34,16,52,25,43,7,61,8,17,26,44,53,62].find(p=>empty(p)&&!F.nodes.includes(p)&&p!==castle),true))}
function split(){let u=active(),p=cells.find(x=>col(x)<2&&empty(x)&&!F.nodes.includes(x));if(!F.setup||team().length>=7||count(u)<2||p==null)return;let hp=Math.floor(count(u)/2)*u.baseHP;u.max=u.hp-=hp;F.units.push({...u,max:hp,hp,pos:p,id:F.units.length});commit()}
function walk(u,limit=u.movePoints){let m=new Map([[u.pos,0]]);for(let [p,d] of m)if(d<limit)for(let q of near(p))if(!m.has(q)&&empty(q))m.set(q,d+1);return [...m.keys()].slice(1)}
function begin(){F.setup=false;advance()}
function event13(text){F.events.push(text);F.notice=text;if(F.events.length>200)F.events.shift()}
function verdict(){if(!team().length||F.pages<=0||F.round>50)return -1;let i=F.i;if(i<=1)return targets().length?0:1;return !F.nodes.length&&(i!==6||!targets().some(u=>u.k==='dragon'))?1:0}
function done(){let v=verdict();if(v)finish(v===1);return !!v}
function advance(){F.focus=null;F.advice=null;F.notice='';F.preview=null;for(let loop=0;loop<100;loop++){
 if(done())return;if(!F.queue.length){if(F.round){if(F.i===1&&targets().some(u=>dist(u.pos,28)<2)){F.pages--;event13('Под угрозой архив! Осталось листов: '+F.pages)}if(F.i===2&&F.nodes.length&&F.round%2===0&&targets().length<5){let p=near(F.nodes[0]).find(empty);if(p!=null)unit('goblin',p,true)}for(let u of team())if(u.until&&u.until<=F.round)u.hp=0}
 F.round++;F.casts=0;if(done())return;F.queue=living().sort((a,b)=>b.initiative-a.initiative||a.id-b.id).map(u=>u.id);for(let u of living()){u.waited=false;u.counter=false}}
 F.turn=F.queue.shift();let u=active();if(!u.hp)continue;u.guard=false;if(!u.foe){commit();return}
 let priority=t=>dist(u.pos,t.pos)*3+(opt().war?count(t)*.18-(t.k==='healer'||t.k==='archer'?3:0):0),t=team().sort((a,b)=>priority(a)-priority(b))[0];if(!canHit(u,t)){let goal=F.i===1&&F.round<4?28:t.pos;let steps=walk(u).sort((a,b)=>dist(a,goal)-dist(b,goal));if(steps.length&&dist(steps[0],goal)<=dist(u.pos,goal))u.pos=steps[0]}
 t=team().filter(z=>canHit(u,z)).sort((a,b)=>priority(a)-priority(b))[0];if(t){let n=roll(u,t);if(F.half){n=Math.ceil(n*.5);F.half=false}if(F.reduce){n=Math.ceil(n*.6);F.reduce=false}ask({type:'defend',to:t.id,amount:n});return}}
 finish(false)}
function canHit(u,t){let d=dist(u.pos,t.pos);return d<=u.attackRange&&(d===1||!living(!u.foe).some(v=>dist(u.pos,v.pos)===1)||u.k==='mage'||u.k==='dragon')}
const immune=t=>t.shield||t.k==='dragon'&&F.nodes.length>0;
function harm(u,t,x){if(immune(t))return 0;let d=dist(u.pos,t.pos),n=count(u)*x;
 if(u.attackRange>1&&d===u.attackRange)n*=.75;if(d===1&&['archer','gobarch'].includes(u.k))n*=.5;
 if(!u.foe){if(u.k==='mage'&&F.square)n*=2;if(F.boost===F.round)n*=1.25;if(wear(12)&&team().some(v=>dist(v.pos,u.pos)===1))n*=1.2}
 if(t.guard)n*=.5;if(F.cover.includes(t.pos)&&d>1)n*=.7;if(!t.foe&&has('endure'))n--;return Math.max(1,Math.round(n))}
const roll=(u,t)=>harm(u,t,rng.int(u.damageMin,u.damageMax));
function hurt(t,n){let before=count(t);n=clamp(Math.round(n),0,t.hp);if(!opt().war&&!t.foe&&before>1)n=Math.min(n,t.hp-(before-2)*t.baseHP-1);t.hp-=n;if(!t.hp&&t.foe)S.meet[t.k].defeat++;return {n,lost:before-count(t)}}
function heal(t,n){let x=Math.min(t.max-t.hp,Math.ceil(n));t.hp+=x;return x}
const reply=(u,t)=>t.canCounter&&!t.counter&&dist(u.pos,t.pos)===1&&!immune(t);
function available(u=active()){let out=[],walks=walk(u);if(u.k==='healer'){for(let t of team())if(t.hp<t.max&&dist(u.pos,t.pos)<=u.attackRange)out.push({type:'heal',to:t.id,pos:t.pos})}
 else for(let t of targets())if(canHit(u,t)&&!(t.k==='dragon'&&F.nodes.length))out.push({type:'attack',to:t.id,pos:t.pos});
 if(F.i>=2)for(let p of F.nodes)if(dist(p,u.pos)<=1)out.unshift({type:'node',node:nodes[F.i].indexOf(p),pos:p});
 for(let p of walks)if(!out.some(a=>a.pos===p))out.push({type:'move',pos:p});return out}
function cell(p){if(F.q||F.receipt||F.miss)return;let u=active(),t=at(p);if(F.setup){if(t&&!t.foe)F.turn=t.id;else if(col(p)<2&&empty(p)&&!F.nodes.includes(p))u.pos=p;else if(t)return inspectUnit(t.id);return commit()}
 let a=available().find(a=>a.pos===p);if(!a){if(t)return inspectUnit(t.id);return toast('Выбери подсвеченную клетку')}
 if(a.type==='move'){F.preview=null;u.pos=p;if(F.i>=2&&F.nodes.includes(p))return ask({type:'node',pos:p,node:nodes[F.i].indexOf(p)});return advance()}F.preview=a;F.advice=p;commit();if(document.body.classList.contains('stack13'))$('.war13 aside').scrollIntoView({block:'nearest'})}
function confirmAct(){if(!F.preview||F.q||F.miss||F.receipt)return;let a=available().find(a=>a.type===F.preview.type&&a.pos===F.preview.pos);F.preview=null;if(a)ask(a);else commit()}
function tip(){F.preview=null;let acts=available(),u=active();let goals=F.i>=2&&F.nodes.length?F.nodes:targets().map(v=>v.pos);let best=acts.find(a=>a.type==='node')||acts.find(a=>a.type==='heal')||acts.find(a=>a.type==='attack'&&!immune(F.units[a.to]))||acts.find(a=>a.type==='attack')||acts.sort((a,b)=>Math.min(...goals.map(p=>dist(p,a.pos)))-Math.min(...goals.map(p=>dist(p,b.pos))))[0];F.advice=best?.pos;F.notice=best?'Золотой контур — совет. Нажми на клетку сам.':'Защищайся или подожди.';commit()}
function delay(wait){let u=active();if(wait){if(u.waited)return;u.waited=true;F.queue.push(u.id)}else u.guard=true;advance()}
