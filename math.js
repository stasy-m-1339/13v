"use strict";
const MathEngine=(()=>{
const sets=[['split'],['teens','twenties'],['×4',':4','×8',':8'],['×5','×25',':5'],['×9','×11'],['sq5'],['×15','×125','×75','diffSq','37×3','77×13','×1½','×1¼','×2½','×¾',':1½',':15']];
const extra=['table','chain','round','large','near','square'];
const ids=[...sets.flat(),...extra];
const names=['Десятки и единицы','×11–19','×25–29','×4',':4','×8',':8','×5','×25',':5','×9','×11','Квадрат …5','×15','×125','×75','Разность квадратов','37 × 3n','77 × 13n','×1½','×1¼','×2½','×¾',':1½',':15','11–19 × 2–9','Цепочка множителей','Ближайший десяток','Квадрат …5 за сотней','Соседний квадрат','Квадрат около круглого'];
const secs=[4,6,7,3,3,4,4,2,5,3,3,3,4,5,7,6,6,4,5,4,5,4,5,5,5,4,5,6,5,5,6];
const refs=['1','4–6','4–6','7–8','9–10','7–8','9–10','11','12','22','20','21','25–26','17','18','19','29','30 · опора 111','30 · опора 1001','13','14','15','16','23','24','2','3','4–6','25–26','28','28'];
const label=k=>names[ids.indexOf(k)]||k, target=k=>secs[Math.max(0,ids.indexOf(k))]||6, layers=['С Магистром','Медитация','Штурм'];
const fmt=v=>String(v).replaceAll(/(\d)\.(\d)/g,'$1,$2');
const locOf=k=>{let i=sets.findIndex(g=>g.includes(k));return i<0?0:i};
function generate(loc,rng=new RNG(),variant,ctx={}){
 const n=variant??rng.int(0,Math.max(0,(sets[loc]||sets[0]).length-1));
 let k=ctx.trick||(sets[loc]||sets[0])[n];
 const m=ctx.m||{attempts:0},advanced=!!ctx.advanced;
 const t=ctx.easy?0:Math.min(1,((ctx.attempt??8)*.55+(ctx.success||0)*.8+Math.min(4,Math.floor(m.attempts/4)))/8);
 function range(lo,hi){const d=hi-lo;return rng.int(lo+Math.floor(d*t*.42*(advanced&&t===1&&rng.next()<.35?0:1)),lo+Math.min(d,Math.ceil(d*(.14+.86*t))))}
 let a,b,x,arr=[],title,note='';const add=(text,answer)=>arr.push({text:fmt(text),answer});
 if(k==='split'||k==='table'){
  a=k==='table'?range(11,19):range(12,89);if(a%10===0)a++;b=range(2,9);title=`${a} × ${b}`;x=Math.floor(a/10)*10;add(`${x} × ${b}`,x*b);add(`${a%10} × ${b}`,a%10*b);add(`${x*b} + ${a%10*b}`,a*b)}
 else if(k==='chain'){b=rng.pick([6,8,10,12,14,15,16,18]);a=range(11,advanced?120:48);const f=b%2===0?2:3,g=b/f;title=`${a} × ${b}`;add(`${a} × ${f}`,a*f);add(`${a*f} × ${g}`,a*b);note=`${b} = ${f} × ${g}`}
 else if(k==='round'||k==='teens'||k==='twenties'||loc===1){
  if(k==='round'){a=range(12,59);x=rng.pick([10,20,30]);b=x-rng.int(1,3);title=`${a} × ${b}`;add(`${a} × ${x}`,a*x);add(`${a} × ${x-b}`,a*(x-b));add(`${a*x} − ${a*(x-b)}`,a*b)}
  else{a=range(12,59);b=k==='twenties'||n?range(25,29):range(11,19);x=k==='twenties'||n?20:10;title=`${a} × ${b}`;add(`${a} × ${x}`,a*x);add(`${a} × ${b%10}`,a*(b%10));add(`${a*x} + ${a*(b%10)}`,a*b)}}
 else if(loc===2||['×4',':4','×8',':8'].includes(k)){b=k==='×4'||k===':4'||(n<2&&!['×8',':8'].includes(k))?4:8;const divide=k?.[0]===':'||(!k.startsWith?.('×')&&n%2===1);a=(divide?range(2,65)*b:range(12,230))*(ctx.double?2:1);title=`${a} ${divide?':':'×'} ${b}`;x=a;for(let i=0;i<(b===4?2:3);i++){let y=divide?x/2:x*2;add(`${x} ${divide?':':'×'} 2`,y);x=y}}
 else if(loc===3||['×5','×25',':5'].includes(k)){if(k==='×5'||n===0){a=advanced?range(12,99):range(6,49)*2;title=`${a} × 5`;add(`${a} × 10`,a*10);add(`${a*10} : 2`,a*5)}else if(k==='×25'||n===1){a=advanced?range(12,99):range(1,15)*4;title=`${a} × 25`;x=Math.floor(a/4);const rem=a%4;add(`Целая часть ${a} : 4 (остаток ${rem})`,x);add(`${x} × 100`,x*100);if(rem)add(`${x*100} + ${rem*25}`,a*25);note=rem?`Остаток ${rem} даёт прибавку ${rem} × 25 = ${rem*25}.`:'Остаток равен 0. К сотням ничего не прибавляем.'}else{a=range(3,60)*5;title=`${a} : 5`;add(`${a} × 2`,a*2);add(`${a*2} : 10`,a/5)}}
 else if(loc===4||['×9','×11'].includes(k)){a=range(12,98);b=k==='×11'||n?11:9;title=`${a} × ${b}`;add(`${a} × 10`,a*10);add(`${a*10} ${b===9?'−':'+'} ${a}`,a*b)}
 else if(k==='sq5'||k==='large'||loc===5){x=k==='large'?range(10,advanced?24:18):range(1,12);a=x*10+5;title=`${a}²`;add(`${x} × ${x+1}`,x*(x+1));add(`${x*(x+1)} × 100 + 25`,a*a)}
 else if(k==='near'){x=range(2,advanced?40:20)*10;a=x+1;title=`${a}²`;add(`${x}²`,x*x);add(`2 × ${x} + 1`,2*x+1);add(`${x*x} + ${2*x+1}`,a*a)}
 else if(k==='square'){x=range(2,advanced?12:8)*10;b=range(1,advanced?4:2);a=x-b;title=`${a}²`;add(`${x}²`,x*x);add(`2 × ${x} × ${b}`,2*x*b);add(`${b}²`,b*b);add(`${x*x} − ${2*x*b} + ${b*b}`,a*a)}
 else{a=['×125','×75'].includes(k)&&!advanced?range(2,11)*4:range(6,44);const ix=['×15','×125','×75','diffSq','37×3','77×13','×1½','×1¼','×2½','×¾',':1½',':15'].indexOf(k);const c=ix>=0?ix:n;switch(c){
 case 0:title=`${a} × 15`;add(`${a} × 10`,a*10);add(`${a} × 5`,a*5);add(`${a*10} + ${a*5}`,a*15);break;
 case 1:title=`${a} × 125`;add(`${a} × 100`,a*100);add(`${a*100} : 4`,a*25);add(`${a*100} + ${a*25}`,a*125);break;
 case 2:title=`${a} × 75`;add(`${a} × 100`,a*100);add(`${a*100} : 4`,a*25);add(`${a*25} × 3`,a*75);break;
 case 3:x=rng.pick([20,30,50,100].slice(0,2+Math.floor(t*2)));b=range(1,5);title=`${x+b} × ${x-b}`;add(`${x}²`,x*x);add(`${b}²`,b*b);add(`${x*x} − ${b*b}`,x*x-b*b);break;
 case 4:b=range(2,9);title=`37 × ${b*3}`;add('37 × 3',111);add(`111 × ${b}`,111*b);break;
 case 5:b=range(2,8);title=`77 × ${13*b}`;add('77 × 13',1001);add(`1001 × ${b}`,1001*b);break;
 case 6:if(!advanced)a*=2;title=`${a} × 1½`;add(`${a} : 2`,a/2);add(`${a} + ${a/2}`,a*1.5);break;
 case 7:if(!advanced)a*=4;title=`${a} × 1¼`;add(`${a} : 4`,a/4);add(`${a} + ${a/4}`,a*1.25);break;
 case 8:if(!advanced)a*=2;title=`${a} × 2½`;add(`${a} × 5`,a*5);add(`${a*5} : 2`,a*2.5);break;
 case 9:if(!advanced)a*=4;title=`${a} × ¾`;add(`${a} : 4`,a/4);add(`${a} − ${a/4}`,a*.75);break;
 case 10:a*=3;title=`${a} : 1½`;add(`${a} × 2`,a*2);add(`${a*2} : 3`,a/1.5);break;
 default:a*=15;title=`${a} : 15`;add(`${a} × 2`,a*2);add(`${a*2} : 30`,a/15);
 }}

 let [left,op,right]=title.split(' ');if(!op){b=a;op='²'}else{a=Number(left);b=({'1½':1.5,'1¼':1.25,'2½':2.5,'¾':.75})[right]??Number(right)}
 if(k==='×9'&&ctx.echo&&!ctx.easy&&rng.next()<(ctx.giant?.5:.35)){let d=rng.int(2,3);title+=' + '+d;arr=[{text:`${a} × 10 − ${a}`,answer:a*b},{text:`${a*b} + ${d}`,answer:a*b+d}];return describe({title,answer:a*b+d,steps:arr,source:'§ 20 · Эхо',note:'',trick:k,loc,type:'direct',target:target(k)+2,op,a,b,product:a*b+d,fact:title,twist:true})}
 const answer=op===':'?a/b:a*b;
 return describe({title,answer,steps:arr,source:'§ '+refs[Math.max(0,ids.indexOf(k))]+' · '+label(k),note,trick:k,loc:locOf(k),type:'direct',target:target(k),op,a,b,product:answer,fact:title});
}
function describe(e){e.explain=e.steps.map(s=>`${s.text} = ${fmt(s.answer)}`).join(' → ')+(e.note?' · '+e.note:'');return e}
function errors(e){const {a,b,answer:y,trick:k,steps:s}=e,r=[];
 const put=(v,why)=>{if(Number.isFinite(v)&&v>=0&&v!==y&&!r.some(p=>p.v===v))r.push({v,why})};
 if(e.labels||e.type==='estimate')return r;
 if(e.type==='inverse'){put(y+1,'Проверь соседнее число.');put(y-1,'Проверь соседнее число.');put(e.known,'Это уже известный множитель.');put(y*2,'Проверь обратным умножением.');return r}
 if(e.type==='chain'){put(e.product,'Учтена только часть цепочки.');put(y/2,'Проверь последний множитель.');put(y*2,'Проверь, сколько раз нужно удвоить число.');return r}
 if(['split','table','teens','twenties','round','chain'].includes(k)){put(s[0]?.answer,'Забыто второе произведение.');put(y+10,'При сложении появился лишний десяток.');if(s[1])put(s[1].answer,'Пропущено первое произведение.');put(a*(b-1),`Это ${a} × ${b-1}, а нужен множитель ${b}.`)}
 else if(k==='×25'){let base=Math.floor(a/4)*100;for(let i=0;i<4;i++)put(base+25*i,`Так было бы при остатке ${i}. У ${a} остаток ${a%4}.`);put(base+100,'Округление частного вверх дало лишнюю сотню.')}
 else if(k==='diffSq'){put(s[0].answer+s[1].answer,'Квадраты надо вычесть, а не сложить.');put(s[0].answer-Math.sqrt(s[1].answer),'Расстояние до центра тоже нужно возвести в квадрат.')}
 else if(['sq5','large'].includes(k)){put(y-25,'Пропущена последняя прибавка.');put(y-Math.floor(a/10)*100,'Умножь целую часть на следующее число, а не на себя.')}
 else if(['×9','×11'].includes(k)){put(a*(20-b),'Проверь знак поправки к десятке.');put(y+(b===9?1:-1),'Проверь единицы при поправке.')}
 else if(['×125','×75'].includes(k)){put(a*(k==='×125'?75:125),'Проверь, нужно ли добавить четверть сотни или вычесть её.');put(a*25,'Это только четверть от произведения на 100.')}
 else if(k==='×15'){put(a*5,'Не учтено произведение на 10.');put(a*20,'Вместо пяти добавлено десять таких чисел.')}
 else if(k==='×1½'||k==='×1¼'||k==='×¾'){put(2*a-y,'Проверь знак перед дробной частью.');put(a,'Дробная часть не учтена.')}
 if(s.length>1)put(s.at(-2).answer,'Это промежуточный результат. Остался ещё один шаг.');
 if(e.op===':'||['×4','×8','×5','×2½'].includes(k)){put(y*2,'Проверь число удвоений и делений пополам.');if(y%2===0||!Number.isInteger(y))put(y/2,'Результат вдвое меньше нужного.')}
 if(e.op==='×'){put(y+b,'Взята одна лишняя группа.');put(y-b,'Не хватает одной группы.')}return r
}
function hash(s){let h=2166136261;for(let c of s){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
function shuffle(a,r){for(let i=a.length-1;i>0;i--){let j=r.int(0,i);[a[i],a[j]]=[a[j],a[i]]}return a}
function choices(answer,key,mode,e){const rng=new RNG(hash(key+'|'+mode));if(e?.labels)return shuffle(e.labels.map((_,i)=>i),rng);if(e?.options)return shuffle([...e.options],rng);let n=mode==='pick9'?4:mode==='type9'?0:Data.modes[mode]?.choices||5;if(!n)return [];n=Math.max(2,n);const v=new Set([answer]);function put(x){if(Number.isFinite(x)&&x>=0&&v.size<n)v.add(x)}
 if(answer===0)[1,10,2,5,9].forEach(put);if(e)errors(e).forEach(p=>put(p.v));
 // At least one wrong option shares the last digit with the correct answer.
 if(Number.isInteger(answer)){const dig=Math.abs(answer)%10,sameDigit=x=>x!==answer&&Number.isInteger(x)&&Math.abs(x)%10===dig;
  if(![...v].some(sameDigit)){const cand=[answer+10,answer-10,answer+20,answer-20].find(x=>Number.isFinite(x)&&x>=0&&x!==answer&&!v.has(x));
   if(cand!=null){if(v.size>=n){const drop=[...v].find(x=>!sameDigit(x)&&x!==answer);if(drop!=null)v.delete(drop)}v.add(cand)}}}
 let d=Number.isInteger(answer)?1:.25;for(let i=1;v.size<n;i++){put(answer+i*d);put(answer-i*d)}return shuffle([...v],rng)}
function form(e,type,r){if(e.twist)return e;let {a,b,product:y,fact:f}=e;let mul=e.op==='×'&&Number.isInteger(b)&&Number.isInteger(a),step=(text,answer)=>({text,answer});const make=o=>describe({...e,type,bossOnly:['method','error'].includes(type),note:'',...o});
 if(type==='inverse'&&mul){let j=r.int(0,2),z=j===0?b:a,k=j===0?a:b;return make({title:[`${a} × ? = ${y}`,`? × ${b} = ${y}`,`${y} : ${b} = ?`][j],answer:z,known:k,steps:[step(`${y} : ${k}`,z)],note:`Проверка: ${f} = ${y}.`})}
 if(type==='estimate'&&y>=10){let d=y<50?5:y<200?10:y<1000?20:y<3000?50:100;let v=Math.round(y/d)*d;for(let j=0;j<5&&(v===y||Math.abs(y-v)*2===d);j++){d++;v=Math.round(y/d)*d}if(Math.abs(y-v)*2===d||v===y||v<d*2)return e;let pos=r.int(0,2);return make({title:`К какому числу ближе ${f}?`,answer:v,options:[v-pos*d,v+(1-pos)*d,v+(2-pos)*d],exact:e,steps:[step('Выбери ближайшее число',v)]})}
 if(type==='method'&&mul){let p=e.trick==='×25'?`${a} × 100 : 4`:e.trick==='×5'?`${a} × 10 : 2`:e.trick==='×9'?`${a} × 10 − ${a}`:e.trick==='×11'?`${a} × 10 + ${a}`:e.trick==='×125'?`${a} × 100 + ${a} × 25`:b>10?`${a} × ${b-b%10} + ${a} × ${b%10}`:`${a-a%10} × ${b} + ${a%10} × ${b}`;let specific=e.trick==='×25';return make({title:specific?`Как вычислить ${f} через четверть сотни?`:`Какое преобразование сохраняет ${f}?`,labels:[p,specific?`${a} × 5 × 5`:`${a} × ${b-1}`,specific?`${a} × 100 : 5`:`${a} × ${b+1}`],answer:0,note:specific?'Оба способа с ×5 ×5 и ×100 :4 верны, но четверть сотни — именно 100 : 4.':`${p} = ${y}.`,target:e.target+3})}
 if(type==='error'&&mul&&a>=11&&a%10){const x=a-a%10,t=a%10,j=r.int(0,2),u=x*b+(j===0?10:0),v=t*b+(j===1?t:0);return make({title:`Петя: ${f} = ${x} × ${b} + ${t} × ${b} = ${u} + ${v} = ${u+v+(j===2?10:0)}. Где ошибка?`,labels:['В умножении десятков','В умножении единиц','В сложении'].map((_,i)=>['В умножении десятков','В умножении единиц','В сложении'][(j+i)%3]),answer:0,steps:[step(`${x} × ${b}`,x*b),step(`${t} × ${b}`,t*b),step(`${x*b} + ${t*b}`,y)],note:`Проверь: ${x} × ${b} = ${x*b}, ${t} × ${b} = ${t*b}. Сумма равна ${y}.`,target:e.target+5})}return e}
return {generate,fmt,choices,errors,sets,ids,hash,shuffle,target,label,layers,locOf,form,describe};})();
