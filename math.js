"use strict";
const MathEngine=(()=>{
const sets=[['split'],['teens','twenties'],['×4',':4','×8',':8'],['×5','×25',':5'],['×9','×11'],['sq5'],['×15','×125','×75','diffSq','37×3','77×13','×1½','×1¼','×2½','×¾',':1½',':15']];
const ids=[...sets.flat(),'table'], names=['Десятки и единицы','×11–19','×25–29','×4',':4','×8',':8','×5','×25',':5','×9','×11','Квадрат …5','×15','×125','×75','Разность квадратов','37 × 3n','77 × 13n','×1½','×1¼','×2½','×¾',':1½',':15','11–19 × 2–9'];
const secs=[4,6,7,3,3,4,4,2,5,3,3,3,4,5,7,6,6,4,5,4,5,4,5,5,5,4];
const refs=['1','4–6','4–6','7–8','9–10','7–8','9–10','11','12','22','20','21','25–26','17','18','19','29','30 · опора 111','30 · опора 1001','13','14','15','16','23','24','2'];
const label=k=>names[ids.indexOf(k)], target=k=>secs[ids.indexOf(k)], layers=['С Магистром','Медитация','Штурм'];
const fmt=v=>String(v).replaceAll(/(\d)\.(\d)/g,'$1,$2');
function generate(loc,rng=new RNG(),variant,ctx={}){
 const n=variant??rng.int(0,sets[loc].length-1),k=ctx.trick||sets[loc][n],m=ctx.m||{attempts:0},advanced=!!ctx.advanced;
 const t=ctx.easy?0:Math.min(1,((ctx.attempt??8)*.55+(ctx.success||0)*.8+Math.min(4,Math.floor(m.attempts/4)))/8);
 function range(lo,hi){const d=hi-lo;return rng.int(lo+Math.floor(d*t*.42*(advanced&&t===1&&rng.next()<.35?0:1)),lo+Math.min(d,Math.ceil(d*(.14+.86*t))))}
 let a,b,x,arr=[],title,note='';const add=(text,answer)=>arr.push({text:fmt(text),answer});
 if(k==='split'||k==='table'){
 a=k==='table'?range(11,19):range(12,89);if(a%10===0)a++;b=range(2,9);title=`${a} × ${b}`;x=Math.floor(a/10)*10;add(`${x} × ${b}`,x*b);add(`${a%10} × ${b}`,a%10*b);add(`${x*b} + ${a%10*b}`,a*b)}
 else if(loc===1){a=range(12,59);b=n?range(25,29):range(11,19);x=n?20:10;title=`${a} × ${b}`;add(`${a} × ${x}`,a*x);add(`${a} × ${b%10}`,a*(b%10));add(`${a*x} + ${a*(b%10)}`,a*b)}
 else if(loc===2){b=n<2?4:8;const divide=n%2===1;a=(divide?range(2,65)*b:range(12,230))*(ctx.double?2:1);title=`${a} ${divide?':':'×'} ${b}`;x=a;for(let i=0;i<(b===4?2:3);i++){let y=divide?x/2:x*2;add(`${x} ${divide?':':'×'} 2`,y);x=y}}
 else if(loc===3){if(n===0){a=advanced?range(12,99):range(6,49)*2;title=`${a} × 5`;add(`${a} × 10`,a*10);add(`${a*10} : 2`,a*5)}else if(n===1){a=advanced?range(12,99):range(1,15)*4;title=`${a} × 25`;x=Math.floor(a/4);const rem=a%4;add(`Целая часть ${a} : 4 (остаток ${rem})`,x);add(`${x} × 100`,x*100);if(rem)add(`${x*100} + ${rem*25}`,a*25);note=rem?`Остаток ${rem} даёт прибавку ${rem} × 25 = ${rem*25}.`:'Остаток равен 0. К сотням ничего не прибавляем.'}else{a=range(3,60)*5;title=`${a} : 5`;add(`${a} × 2`,a*2);add(`${a*2} : 10`,a/5)}}
 else if(loc===4){a=range(12,98);b=n?11:9;title=`${a} × ${b}`;add(`${a} × 10`,a*10);add(`${a*10} ${b===9?'−':'+'} ${a}`,a*b)}
 else if(loc===5){x=range(1,12);a=x*10+5;title=`${a}²`;add(`${x} × ${x+1}`,x*(x+1));add(`${x*(x+1)} × 100 + 25`,a*a)}
 else{a=['×125','×75'].includes(k)&&!advanced?range(2,11)*4:range(6,44);switch(n){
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
 if(k==='×9'&&ctx.echo&&!ctx.easy&&rng.next()<(ctx.giant?.5:.2)){let d=rng.int(2,3);title+=' + '+d;arr=[{text:`${a} × 10 − ${a}`,answer:a*b},{text:`${a*b} + ${d}`,answer:a*b+d}];return describe({title,answer:a*b+d,steps:arr,source:'§ 20 · Эхо',note:'',trick:k,loc,type:'direct',target:target(k)+2,op,a,b,product:a*b+d,fact:title,twist:true})}
 const answer=op===':'?a/b:a*b;
 return describe({title,answer,steps:arr,source:'§ '+refs[ids.indexOf(k)]+' · '+label(k),note,trick:k,loc,type:'direct',target:target(k),op,a,b,product:answer,fact:title});
}
function describe(e){e.explain=e.steps.map(s=>`${s.text} = ${fmt(s.answer)}`).join(' → ')+(e.note?' · '+e.note:'');return e}
function errors(e){const {a,b,answer:y,trick:k,steps:s}=e,r=[];
 const put=(v,why)=>{if(Number.isFinite(v)&&v>=0&&v!==y&&!r.some(p=>p.v===v))r.push({v,why})};
 if(e.labels||e.type==='estimate')return r;
 if(e.type==='inverse'){put(y+1,'Проверь соседнее число.');put(y-1,'Проверь соседнее число.');put(e.known,'Это уже известный множитель.');put(y*2,'Проверь обратным умножением.');return r}
 if(e.type==='chain'){put(e.product,'Учтена только часть цепочки.');put(y/2,'Проверь последний множитель.');put(y*2,'Проверь, сколько раз нужно удвоить число.');return r}
 if(['split','table','teens','twenties'].includes(k)){put(s[0].answer,'Забыто второе произведение: '+s[1].text+'.');put(y+10,'При сложении появился лишний десяток.');put(y+(['split','table'].includes(k)?a%10:b%10),'Во втором произведении выбран соседний множитель.');put(a*(b-1),`Это ${a} × ${b-1}, а нужен множитель ${b}.`);put(s[1].answer,'Пропущено первое произведение.')}
 else if(k==='×25'){let base=Math.floor(a/4)*100;for(let i=0;i<4;i++)put(base+25*i,`Так было бы при остатке ${i}. У ${a} остаток ${a%4}.`);put(base+100,'Округление частного вверх дало лишнюю сотню.')}
 else if(k==='diffSq'){put(s[0].answer+s[1].answer,'Квадраты надо вычесть, а не сложить.');put(s[0].answer-Math.sqrt(s[1].answer),'Расстояние до центра тоже нужно возвести в квадрат.')}
 else if(k==='sq5'){put(y-(k==='sq5'?25:.25),'Пропущена последняя прибавка.');put(y-(k==='sq5'?Math.floor(a/10)*100:Math.floor(a)),'Умножь целую часть на следующее число, а не на себя.')}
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
function choices(answer,key,mode,e){const rng=new RNG(hash(key+'|'+mode));if(e?.labels)return shuffle(e.labels.map((_,i)=>i),rng);if(e?.options)return shuffle([...e.options],rng);let n=mode==='pick9'?4:mode==='type9'?0:Data.modes[mode].choices;if(!n)return [];n=Math.max(2,n);const v=new Set([answer]);function put(x){if(Number.isFinite(x)&&x>=0&&v.size<n)v.add(x)}
 if(answer===0)[1,10,2,5,9].forEach(put);if(e)errors(e).forEach(p=>put(p.v));let d=Number.isInteger(answer)?1:.25;for(let i=1;v.size<n;i++){put(answer+i*d);put(answer-i*d)}return shuffle([...v],rng)}
return {generate,fmt,choices,errors,sets,ids,hash,shuffle,target};})();
