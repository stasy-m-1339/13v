"use strict";
const ME=MathEngine,fmt=ME.fmt;
// Pools aligned with location lesson texts in data.js (claimed §§).
const lands=[[1,2,3],[4,5,6],[7,8,9,10],[11,12,22],[20,21],[25,26,27,28],[13,14,15,16,17,18,19,23,24,29,30]];
const claimed=lands.map(g=>g.slice());
// One catalogue for the book, the lessons, the adaptive scheduler and combat.
const course=[null,
['Десятки и единицы','split','Разложи первое число на десятки и единицы. Умножь каждую часть и сложи произведения.'],
['Таблица от 11 до 19','table','В первом числе один десяток. К десяти группам прибавь столько же за каждую единицу.'],
['Последовательные множители','chain','Разбей множитель на произведение: группы можно объединять в любом порядке.'],
['Умножение на 11–19','teens','Представь второй множитель как 10 плюс единицы. Умножь обе части отдельно.'],
['Умножение на 21–29','twenties','Отдели 20 от единиц. Чтобы умножить на 20, удвой и припиши ноль.'],
['Ближайший десяток','round','Дополни второй множитель до десятка, затем вычти лишние группы.'],
['Умножение на 4','×4','Четыре — дважды по два. Удвой число два раза.'],
['Умножение на 8','×8','Восемь — три двойки в произведении. Удвой число три раза.'],
['Деление на 4',':4','Четверть — половина половины. Дважды раздели на два.'],
['Деление на 8',':8','Восьмая доля — половина четверти. Трижды раздели на два.'],
['Умножение на 5','×5','Пять — половина десяти. Умножь на десять и возьми половину.'],
['Умножение на 25','×25','Двадцать пять — четверть сотни. Умножь на сто и раздели на четыре.'],
['Умножение на 1½','×1½','Полтора — целое и половина. Прибавь к числу его половину.'],
['Умножение на 1¼','×1¼','Одна целая и четверть: прибавь к числу четверть этого же числа.'],
['Умножение на 2½','×2½','Два с половиной — половина пяти. Умножь на пять и раздели на два.'],
['Умножение на ¾','×¾','Три четверти получатся, если из целого вычесть одну четверть.'],
['Умножение на 15','×15','Пятнадцать — десять и пять. Прибавь к десятикратному числу его половину.'],
['Умножение на 125','×125','К сотне прибавь её четверть. Умножь на каждое слагаемое и сложи.'],
['Умножение на 75','×75','Семьдесят пять — три четверти сотни. Сначала найди четверть сотен.'],
['Умножение на 9','×9','В десяти группах на одну больше, чем нужно. Вычти одну группу.'],
['Умножение на 11','×11','К десяти группам прибавь ещё одну.'],
['Деление на 5',':5','Удвой делимое и делитель: частное не изменится, а делитель станет десяткой.'],
['Деление на 1½',':1½','Удвой обе части деления, чтобы вместо полутора делить на три.'],
['Деление на 15',':15','Удвой делимое и делитель. Делить на 30 можно по очереди на 3 и на 10.'],
['Квадрат двузначного числа на 5','sq5','Умножь число десятков на следующее число и припиши 25: (10n + 5)² = 100 × n × (n + 1) + 25.'],
['Квадраты на 5 за сотней','large','Тот же закон работает для любого числа десятков: (10n + 5)² = 100 × n × (n + 1) + 25.'],
['Соседние квадраты','near','Если к квадрату добавить ряд и столбец, они встретятся в новом уголке: (n + 1)² = n² + 2 × n + 1.'],
['Квадрат около круглого числа','square','Квадрат разности равен квадрату основы минус удвоенное произведение и плюс квадрат отступа.'],
['Разность квадратов','diffSq','Числа равноудалены от середины. При раскрытии скобок смешанные члены исчезают: (x + d) × (x − d) = x² − d².'],
['Удобные произведения','37×3','Собери удобную пару: 37 × 3 = 111 или 77 × 13 = 1001. Можно менять порядок группировки.']
].map((t,p)=>p?{p,name:t[0],key:t[1],why:t[2],i:lands.findIndex(g=>g.includes(p))}:null);
const paras=course.slice(1).map(x=>x.p);
function problem(p,level=1,form='direct',r=rng,expand=false,ctx={}){
 let {key:k,why}=course[p];if(p===30&&(level||expand)&&r.next()<.5)k='77×13';
 // Guided steps (math 0) keep tips/choices, but numbers scale like Ученик — not easy ranges.
 const attempt=expand?14:[8,8,13,16][Math.min(3,level)]||8;
 const advanced=level>1||!!ctx.advanced;
 const echo=!!ctx.echo||!!ctx.giant&&(k==='×9'||p===20);
 let i=ME.sets.findIndex(g=>g.includes(k)),n=i<0?0:ME.sets[i].indexOf(k);
 let e=ME.generate(Math.max(0,i),r,n,{trick:k,easy:false,advanced,attempt,echo,giant:!!ctx.giant,double:!!ctx.double,success:ctx.success});
 let a=e.a,b=e.b,op=e.op,t=r.int(2,level||expand?9:5)*10,f=r.pick([3,4,5]),d,expr;
 if(p===3){b=2*f;a=r.int(14,[36,72,140,220][Math.min(3,level)]);op='×'}
 if(p===5){b=r.int(21,29);a=e.a;op='×'}
 if(p===6){t=r.int(2,level?9:5)*10;b=t-r.int(1,3);a=r.int(12,level>1?79:49);op='×'}
 if(p===25){a=b=r.int(2,level||expand?12:8)*10+5;op='²'}
 if(p===26){a=b=r.int(10,expand?24:[12,15,20,28][Math.min(3,level)])*10+5;op='²'}
 if(p===27||p===28){t=r.int(2,level||expand?12:6)*10;a=b=t+(p===27?1:-r.int(1,level?4:2));op='²'}
 let y=op===':'?a/b:op==='²'?a*a:a*b;
 let fact=e.twist?e.fact:(op==='²'?a+'²':`${a} ${op} ${fmt(b)}`);
 if(p<3){t=a-a%10;d=a-t;expr=`(${t} + ${d}) × ${b} = ${t*b} + ${d*b}`}
 else if(p===3)expr=`${a} × (2 × ${f}) = ${a*2} × ${f}`;
 else if(p<=6||p===17||p===18||p===20||p===21){t=p===5?20:p===6?t:p===18?100:10;d=Math.abs(b-t);let s=b<t?'−':'+';expr=`${a} × (${t} ${s} ${d}) = ${a} × ${t} ${s} ${a} × ${d} = ${a*t} ${s} ${a*d}`}
 else if(p<=10){let count=b===4?2:3,z=a;expr=a+' '+op+' ('+Array(count).fill('2').join(' × ')+')';for(let j=count-1;j;j--){z=op===':'?z/2:z*2;expr+=' = '+z+(' '+op+' 2').repeat(j)}}
 else if([11,12,15].includes(p)){t=p===11?10:p===12?100:5;d=t/b;expr=`${a} × (${t} : ${d}) = ${a*t} : ${d}`}
 else if(p<=16){d=p===13?2:4;let s=p===16?'−':'+';expr=`${a} × (1 ${s} 1/${d}) = ${a} ${s} ${fmt(a/d)}`}
 else if(p===19)expr=`${a} × (100 : 4 × 3) = ${a*25} × 3`;
 else if(p<=24)expr=`(${a} × 2) : (${fmt(b)} × 2) = ${a*2} : ${b*2}`;
 else if(p<=26){t=(a-5)/10;expr=`(${t} × 10 + 5)² = (${t} × ${t+1}) × 100 + 25 = ${100*t*(t+1)} + 25`}
 else if(p<=28){d=Math.abs(a-t);let s=p===27?'+':'−';expr=`(${t} ${s} ${d})² = ${t}² ${s} 2 × ${t} × ${d} + ${d}² = ${t*t} ${s} ${2*t*d} + ${d*d}`}
 else if(p===29){t=(a+b)/2;d=a-t;expr=`(${t} + ${d}) × (${t} − ${d}) = ${t}² − ${d}² = ${t*t} − ${d*d}`}
 else {t=a===37?3:13;expr=`${a} × (${t} × ${b/t}) = ${a*t} × ${b/t}`}
 let title=e.twist?e.title:(fact+' = ?'),answer=e.twist?e.answer:y,step=e.twist?e.explain:expr,solution=e.twist?`${e.title} = ${fmt(e.answer)} · ${e.explain}`:(fact+' = '+expr+' = '+fmt(y));
 if(!e.twist){
  if(form==='inverse'&&op==='²'){title=`Какое положительное число в квадрате даёт ${fmt(y)}?`;answer=a;step=`${a} × ${a}`;solution=`${a}² = ${fmt(y)}. Ответ: ${a}`}
  else if(form==='inverse'&&op!=='²'){title=`? ${op} ${fmt(b)} = ${fmt(y)}`;answer=a;why='Обрати действие: вместо умножения используй деление и наоборот.';step=`${fmt(y)} ${op===':'?'×':':'} ${fmt(b)}`;solution=step+' = '+a}
  else if(form==='story'&&op==='×'&&Number.isInteger(b))title=`В зале ${a} рядов по ${b} звёзд. Сколько звёзд всего?`;
  else if(form==='reverse'&&op==='×')title=`${fmt(b)} × ${a} = ?`;
  else if(form==='support')title=String(expr).split(' = ').at(-1)+' = ?';
  else if(form==='estimate'){let est=ME.form({...e,a,b,product:y,fact,op,trick:k,target:ME.target(k)},'estimate',r);if(est.type==='estimate'){title=est.title;answer=est.answer;solution=`${fact} ≈ ${answer}`;why+=' Если единиц 5 и больше — округляй вверх.';e=est}}
  else if(form==='method'){let m=ME.form({...e,a,b,product:y,fact,op,trick:k,target:ME.target(k)},'method',r);if(m.type==='method'){title=m.title;answer=m.answer;why=m.note||why;step=m.explain;solution=m.note||solution;e=m}}
  else if(form==='error'){let er=ME.form({...e,a,b,product:y,fact,op,trick:k,target:ME.target(k)},'error',r);if(er.type==='error'){title=er.title;answer=er.answer;why=er.note||why;step=er.explain;solution=er.note||solution;e=er}else{title=`Исправь запись: ${fact} = ${fmt(y+r.pick([1,2,10]))}`}}
  else if(form!=='direct'){form='error';title=`Исправь запись: ${fact} = ${fmt(y+r.pick([1,2,10]))}`}
 }
 let key=title+r.next(),useEngine=form==='direct'&&!e.twist&&![3,5,6,25,26,27,28].includes(p);
 let choices=[];
 if(e.labels||e.options)choices=ME.choices(answer,key,'pick5',e);
 else if(level>1)choices=[];
 else choices=ME.choices(answer,key,level===0?'pick9':'pick5',useEngine?e:null);
 return {p,a,b,op,fact,title,why,step,solution,answer,choices,form,limit:Math.max(8,ME.target(k)||7)*2+(form==='direct'?0:5),trick:k,engine:e};
}
