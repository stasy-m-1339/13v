"use strict";
const stat=p=>S.stats[p]??={n:0,ok:0,solo:0,right:0,hints:0,fixed:0,auto:0,recent:[],rank:0,due:0,miss:0,forms:[],known:[],later:[]},stars=p=>S.stats[p]?.rank||0,learned=()=>paras.filter(p=>stars(p)>=2).length;
const marks=p=>'★'.repeat(stars(p))+'☆'.repeat(3-stars(p)),rankName=p=>['Открыт','Знаком','Освоен','Закреплён'][stars(p)]||'Не изучен',weak=p=>stat(p).miss>0||stat(p).recent.length>=3&&sum(stat(p).recent)/stat(p).recent.length<.7;
function gainMR(x){let before=S.mr;S.mr=Math.min(maxMR(),S.mr+x);return S.mr-before}
function record(q,ok,input,auto=false){let {p,fact,form,answer}=q,t=stat(p),now=Date.now(),solo=!auto&&!q.help&&!q.retry&&form!=='support',clean=solo&&ok,wasWeak=weak(p),grade=t.rank,msg=[];
 let row={p,date:now,fact,form,task:q.title,answer,input,ok,auto,solo,hint:!!q.help,second:!!q.retry,mode:q.choices.length?'Выбор':'Ввод',seconds:Math.round(q.ms/100)/10,solution:q.solution};F.log.push(row);if(auto)return {clean:false,msg:[]};
 S.history.push(row);if(S.history.length>4500)S.history.shift();unique(S.read,p);t.n++;t.ok+=+ok;t.hints+=+!!q.help;t.fixed+=+(ok&&!!q.retry);
 if(solo){t.solo++;t.recent.push(+ok);if(t.recent.length>10)t.recent.shift();if(clean){t.right++;t.miss=0;if(!t.rank&&t.right>=3)t.rank=1;if(t.rank<2&&t.recent.length===10&&sum(t.recent)>=opt().target){t.rank=2;t.since=now;t.known=t.known.slice(-4);t.later=[]}
 if(t.rank===2&&now-t.since>=86400000&&!t.known.includes(fact)&&!t.later.some(x=>x.fact===fact)){t.later.push({fact,form});if(new Set(t.later.map(x=>x.form)).size>=2)t.rank=3}
 if(t.rank<2||t.since===now){t.known.push(fact);if(t.known.length>5)t.known.shift()}t.due=t.rank===2?t.since+86400000:now+[3600000,14400000,86400000,259200000][t.rank]}
 else{t.miss++;t.due=now;F.repeat=p}}
 if(clean){let mr=gainMR(3+2*has('pupil')+2*(wasWeak&&has('recall'))+2*(opt().speed>0&&has('rhythm'))+3*has('sage')+3*(wear(3)&&[11,22].includes(p))+2*(wear(11)&&p>=7&&p<=10));let gold=1+Number(has('notes'));S.gold+=gold;S.xp+=Number(has('scholar'));msg.push(`+${gold} зол.`,mr?'+'+mr+' MR':'Запас MR полон')}
 if(t.rank>grade){let g=[0,5,15,30][t.rank];S.gold+=g;S.xp+=5;msg.push(`§${p} · ${rankName(p)}! +${g} зол., +5 опыта`)}msg.push(...discoveries());return {clean,msg}}
const transferForms=['inverse','story','error','reverse'];
function pickTask(){let i=F.i,o=opt(),pool=F.pool,prev=lands.slice(0,i).flat(),ps=[...new Set([...pool,...prev])],eligible=a=>a.filter(p=>o.allowed.includes(p)),local=eligible(pool),w=eligible(ps.filter(weak)),due=eligible(ps.filter(p=>stat(p).due&&stat(p).due<Date.now())),roll=rng.int(1,100),p,form=F.form||'direct';if(!local.length)local=o.allowed;
 p=local[F.n%local.length];let duel=F.type==='duel';if(F.type==='trip'){let g=eligible(lands[F.n%7]);p=rng.pick(g.length?g:local);form=rng.pick(['direct','inverse','story','error'])}
 if(duel){if(roll>o.duel&&prev.length)p=rng.pick(eligible(prev))||p;else if(i===1)form='inverse';else if(i===2)p=[7,9,8,10][F.n%4];else if(i===3&&F.n%3===2)p=22;else if(i===4&&F.n%2===0)p=rng.pick([20,21]);else if(i===5&&F.n%2===0)p=rng.pick([25,26]);else if(i===6){p=rng.pick(paras);form=F.hp>60?'inverse':F.hp>30?'error':rng.pick(transferForms)}}
 else if(F.type==='siege'){if((roll<=o.review)&&(due.length||prev.length))p=rng.pick(due.length?due:eligible(prev))||p;else if(roll<=o.review+o.weak&&w.length)p=rng.pick(w);else if(roll>100-o.transfer||o.math===3&&roll>65)form=rng.pick(transferForms.concat('estimate'));if(i===6&&F.type==='siege'&&!F.nodes.length)p=rng.pick(paras);if(F.action?.node!=null&&i===6)p=[29,12,25][F.action.node%3]}
 else if(F.type==='tower')form=['direct','inverse','story','error','reverse'][S.tower%5];else if(F.type==='exam')form=rng.pick(transferForms);
 else if(F.type==='train'&&F.n&&F.n%4===3&&form==='direct')form=rng.pick(transferForms);
 if(F.type!=='trip'&&F.repeat&&F.n%2===1&&ps.includes(F.repeat)){p=F.repeat;F.repeat=null;form='direct'}if(!o.allowed.includes(p))p=rng.pick(local);
 if(stars(p)===2&&stat(p).since+86400000<=Date.now()&&form==='direct')form=stat(p).later.some(z=>z.form!=='direct')?'direct':'error';return {p,form}}
function ask(action,retry){F.action=action;let {p,form}=retry||pickTask(),o=opt(),diff=stat(p).miss>=2?0:o.math,q;for(let j=0;j<45;j++){q=problem(p,diff,form,rng,j>=12);if(q.fact!==retry?.fact&&q.fact!==F.log.at(-1)?.fact&&(stars(p)!==2||(!stat(p).known.includes(q.fact)&&!stat(p).later.some(l=>l.fact===q.fact))))break}
 q.retry=!!retry;q.help=0;q.ms=0;q.limit=(q.limit+2*has('patience')+wear(4)*(has('art')?3:2))*o.factor/100;q.speed=F.type==='train'&&form==='support'?0:o.speed;F.q=q;F.receipt=null;commit()}
