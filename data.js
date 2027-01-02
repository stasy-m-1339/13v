"use strict";
const Data={units:{
  "sword": {
    "name": "Мечники",
    "icon": 0
  },
  "archer": {
    "name": "Лучники",
    "icon": 1
  },
  "healer": {
    "name": "Лекари",
    "icon": 2
  },
  "mage": {
    "name": "Маги",
    "icon": 3
  },
  "goblin": {
    "name": "Гоблин-плут",
    "icon": 4
  },
  "gobarch": {
    "name": "Гоблин-писец",
    "icon": 5
  },
  "orc": {
    "name": "Орк-щитоносец",
    "icon": 6
  },
  "priest": {
    "name": "Тёмная жрица",
    "icon": 7
  },
  "chief": {
    "name": "Тёмный рыцарь",
    "icon": 8,
    "boss": true
  },
  "dragon": {
    "name": "Дракон",
    "icon": 9,
    "boss": true
  }
},locations:[
  {
    "name": "Зелёные Луга",
    "icon": 10,
    "topic": "Сначала десятки, затем единицы",
    "source": "§ 1",
    "lesson": "Умножь десятки, затем единицы и сложи результаты. 34 × 7 = 30 × 7 + 4 × 7 = 210 + 28 = 238."
  },
  {
    "name": "Древняя Библиотека",
    "icon": 11,
    "topic": "Удобные множители",
    "source": "§§ 2–6",
    "lesson": "Разбивай множитель на удобные части. 17 × 8 = 80 + 56 = 136. 29 × 12 = 290 + 58 = 348. Для 25–29 отдели двадцатку: 32 × 27 = 640 + 224 = 864."
  },
  {
    "name": "Дремучий Лес",
    "icon": 12,
    "topic": "Удвоение и деление пополам",
    "source": "§§ 7–10",
    "lesson": "Умножение на 4 — два удвоения; на 8 — три. Деление на 4 — два деления пополам; на 8 — три. 464 : 8 = 232 : 2 : 2 = 58."
  },
  {
    "name": "Серебряное Озеро",
    "icon": 13,
    "topic": "Пятёрки и четверти сотни",
    "source": "§§ 11–12, 22",
    "lesson": "На 5: умножь на 10 и раздели на 2. На 25: целую часть от деления на 4 умножь на 100; за остатки 1, 2, 3 добавь 25, 50, 75. При остатке 0 ничего не прибавляй. 73 × 25 = 18 × 100 + 25 = 1825. Деление на 5: удвой число и раздели на 10."
  },
  {
    "name": "Горные Вершины",
    "icon": 14,
    "topic": "Рядом с десяткой",
    "source": "§§ 20–21",
    "lesson": "На 9: n × 10 − n. На 11: n × 10 + n. 62 × 9 = 620 − 62 = 558. 87 × 11 = 870 + 87 = 957. В бою следи за эхом: иногда к произведению на 9 прибавляют маленькую добавку."
  },
  {
    "name": "Долина Магии",
    "icon": 15,
    "topic": "Квадраты и соседние формулы",
    "source": "§§ 25–28",
    "lesson": "Для числа x5 умножь число десятков x на x + 1, затем умножь на 100 и прибавь 25. 85² = 8 × 9 × 100 + 25 = 7225. Соседний квадрат: (n + 1)² = n² + 2n + 1. Квадрат около круглого: (a − b)² = a² − 2ab + b²."
  },
  {
    "name": "Цитадель Хаоса",
    "icon": 16,
    "topic": "Все секреты Магистра",
    "source": "§§ 13–19, 23–24, 29–30",
    "lesson": "1½, 1¼, 2½, ¾; 15 = 10 + 5; 125 = 100 + 25; 75 = 100 × 3/4; деление на 1½ и 15. (a + b)(a − b) = a² − b². Запомни: 37 × 3 = 111 и 7 × 11 × 13 = 1001. Перед боем перечитай расширенные приёмы в Дневнике."
  }
],modes:{pick5:{choices:5}}};
const RNG = class {constructor(seed=Date.now()){this.s=seed>>>0||1} next(){let t=this.s+=0x6D2B79F5;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return ((t^t>>>14)>>>0)/4294967296} int(a,b){return a+Math.floor(this.next()*(b-a+1))} pick(a){return a[this.int(0,a.length-1)]}};
Data.guardians={};
[
['goblin_chief','Гоблин-вождь','goblin','Ученик','Гоблины воруют числа у крестьян. «Числа — это язык мира, — говорит Магистр Арифметикус. — Верни их».','Вождь поигрывает украденной единицей. Сначала разложение, потом таблица.','«Ладно, ладно! Забирай свои числа!»','Остатки гоблинов засели в лагере.','Луга свободны. «Ты умеешь раскладывать числа. Это первый шаг».','sword'],
['goblin_scribe','Гоблин-писец','gobarch','Похищенные знания','От книг уцелели обрывки. «Знания не горят. Они ждут, пока их восстановят».','Писец держит последнюю страницу. Ошибка сожжёт таблицу на следующий бой здесь.','«Страница… моя…» — шепчет писец и рассыпается пеплом.','Гоблины пытаются понять, что они сожгли.','Страница восстановлена. «Теперь ты видишь множитель насквозь».','archer','unravel'],
['forest_spirit','Лесной дух-двойник','orc','Двойники','«Осторожно, — шепчет Принцесса Логика. — Духи удваивают всё. Они не злые, просто не умеют иначе».','Дух вырастает из тумана. Числа и силы обеих сторон удвоены.','«Ты… видишь… дважды…» — дух растворяется в листве.','Лес полон двойников. Кто из них настоящий?','«Щит отражает зло, как ты отражаешь ошибки», — говорит Принцесса.','healer','mirror'],
['water_man','Водяной','priest','Пятая часть','«Он не жадный, он любит точность. Дай ему ровно пятую часть».','Водяной поднимает весы. Каждый третий вопрос — пятая часть. Ошибка стоит ещё 1 MR.','«Точность… Ты… точен».','Озеро вышло из берегов. Верни пятую долю.','Вода отступает. Теперь ты умеешь снимать щиты.','mage','fifth'],
['giant','Великан','chief','Эхо Девятки','«Эхо здесь повторяет всё, — говорит Принцесса. — Даже ошибки».','Великан хлопает в ладоши. Следи за прибавкой к произведению! Ошибка: −3 с в Штурме.','«…девять…» — гудит великан.','Великаны не уйдут, пока эхо не смолкнет.','«Время теперь на твоей стороне», — говорит Принцесса.',null,'hourglass'],
['rogue_mage','Магистр-отступник','priest','Квадратный ритуал','Магистры спорят о квадратах. «Спор — это тоже математика. Просто громкая».','Отступник чертит квадрат. Впиши ответ без вариантов.','«Ты… видишь… квадрат…»','Убеди спорящих магистров. За ними ждёт Тёмный рыцарь.','Магистр кивает: «Ты понял ритуал».',null,'square'],
['chaos_lord','Лорд Хаоса','dragon','Лорд Хаоса','«Ты думаешь, что научился? Покажи!» Три проверки: точность, скорость и перенос.','Лорд поднимается с трона. «Начнём». Одолей его отражение.','«Это… ещё… не всё…» — Лорд улыбается.','Финал. Всё, чему ты научился, — здесь.','Кристалл Равновесия восстановлен. Принцесса Логика свободна.',null,'crystal']
].forEach(([guardian,name,base,theme,story,guardianIntro,guardianDefeat,siegeIntro,siegeVictory,troop,prize],i)=>{
 const l=Data.locations[i];Data.guardians[guardian]={name,base,troop,prize};Object.assign(l,{theme,story,guardian,guardianIntro,guardianDefeat,siegeIntro,siegeVictory,objective:i===6?'siege':i===5?'boss':'clear',lesson:{intro:story,steps:l.lesson.split(/(?<=\.) /),outro:'Проверь себя: пять примеров, затем встреча с хранителем.'}})
});
Data.perks=[null,null,
 [['blade','Мастер клинка','Мечники: +1 к урону'],['patience','Терпение','+2 с в режимах со временем']],
 [['breath','Второе дыхание','Раз за бой восстанови 20% здоровья группы'],['pupil','Ученик','+2 MR за чистое решение']],
 [['tactics','Тактик','Всем отрядам +1 к движению'],['endure','Стойкость','Входящий урон −1']],
 [['art','Артефактор','Эффект Щита и Часов +50%'],['master','Магистр','Два заклинания за раунд вместо одного']],
 [['heart','Сердце льва','Здоровье каждого бойца +2'],['notes','Летописец','Чистое решение даёт ещё 🪙 1']],
 [['range','Зоркий глаз','Дальность лучников +1'],['recall','Повторение','Ещё 2 MR за чистый ответ по слабой теме']],
 [['spark','Искра','Урон магов +2'],['rhythm','Ритм','Чистый ответ с таймером: ещё 2 MR']],
 [['march','Поход','Движение всех отрядов +1'],['scholar','Исследователь','Чистый ответ: +1 опыт']],
 [['legend','Легенда','Урон отрядов +2'],['sage','Мудрец','Чистый ответ: ещё 3 MR']]];

const defaults={
  "units": {
    "sword": {
      "count": 8,
      "baseHP": 10,
      "damageMin": 3,
      "damageMax": 5,
      "movePoints": 3,
      "initiative": 6,
      "attackRange": 1,
      "canCounter": true
    },
    "archer": {
      "count": 6,
      "baseHP": 8,
      "damageMin": 2,
      "damageMax": 4,
      "movePoints": 2,
      "initiative": 7,
      "attackRange": 3,
      "canCounter": false
    },
    "healer": {
      "count": 5,
      "baseHP": 7,
      "damageMin": 0,
      "damageMax": 0,
      "movePoints": 2,
      "initiative": 5,
      "attackRange": 2,
      "canCounter": false,
      "healPerCreature": 2
    },
    "mage": {
      "count": 4,
      "baseHP": 6,
      "damageMin": 6,
      "damageMax": 8,
      "movePoints": 2,
      "initiative": 4,
      "attackRange": 2,
      "canCounter": false
    },
    "goblin": {
      "count": 10,
      "baseHP": 5,
      "damageMin": 1,
      "damageMax": 2,
      "movePoints": 4,
      "initiative": 8,
      "attackRange": 1,
      "canCounter": true
    },
    "gobarch": {
      "count": 8,
      "baseHP": 5,
      "damageMin": 1,
      "damageMax": 2,
      "movePoints": 4,
      "initiative": 8,
      "attackRange": 3,
      "canCounter": false
    },
    "orc": {
      "count": 6,
      "baseHP": 12,
      "damageMin": 2,
      "damageMax": 3,
      "movePoints": 2,
      "initiative": 4,
      "attackRange": 1,
      "canCounter": true
    },
    "priest": {
      "count": 5,
      "baseHP": 8,
      "damageMin": 2,
      "damageMax": 3,
      "movePoints": 2,
      "initiative": 5,
      "attackRange": 3,
      "canCounter": false
    },
    "chief": {
      "count": 1,
      "baseHP": 120,
      "damageMin": 6,
      "damageMax": 10,
      "movePoints": 2,
      "initiative": 4,
      "attackRange": 1,
      "canCounter": true
    },
    "dragon": {
      "count": 1,
      "baseHP": 150,
      "damageMin": 15,
      "damageMax": 25,
      "movePoints": 3,
      "initiative": 3,
      "attackRange": 2,
      "canCounter": true
    }
  },
  "army": [
    [
      "goblin",
      "goblin"
    ],
    [
      "goblin",
      "goblin",
      "gobarch"
    ],
    [
      "orc",
      "orc",
      "goblin"
    ],
    [
      "orc",
      "orc",
      "priest"
    ],
    [
      "priest",
      "priest",
      "orc"
    ],
    [
      "orc",
      "priest",
      "priest",
      "chief"
    ],
    [
      "dragon",
      "priest",
      "priest",
      "orc",
      "orc"
    ]
  ],
  "hire": {
    "sword": 12,
    "archer": 15,
    "healer": 18,
    "mage": 24
  },
  "reward": 24,
  "prices": [
    8,
    15,
    8,
    10,
    12,
    12,
    10,
    18,
    25
  ],
  "scales": [
    72,
    100,
    125
  ]
};
const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),icon=i=>i===5?'ui/duel-goblin-scribe.webp':`assets/icon-${i}.png`;
const coin13='🪙',goldUI=(n,plus=false)=>coin13+' '+(plus&&+n>=0?'+':'')+n,goldText=s=>esc(String(s).replace(/([+]?\d+)\s*зол\.?/g,coin13+' $1'));
const Store={get(k,d){try{return JSON.parse(localStorage.getItem('counter-'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('counter-'+k,JSON.stringify(v))}catch{toast('Браузер запретил сохранение. Разрешите локальное хранилище.')}}};
function positionToast(){const el=$('#toast'),field=$('.tactical-viewport');el.classList.toggle('combat-toast',!!field);if(field){const rect=field.getBoundingClientRect();el.style.top=(rect.top+12)+'px';el.style.left=(rect.left+rect.width/2)+'px';el.style.maxWidth=Math.max(200,rect.width-32)+'px'}else{el.style.top='';el.style.left='';el.style.maxWidth=''}}
function toast(s){positionToast();$('#toast').textContent=s;$('#toast').classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>$('#toast').classList.remove('show'),3500)}
const Sound={menu:new Audio('assets/menu.mp3'),battle:new Audio('assets/battle.mp3'),ctx:null,current:null,unlocked:false,play(which){if(this.current!==which){Object.values({a:this.menu,b:this.battle}).forEach(a=>a.pause());this.current=which}let a=this[which];a.loop=true;a.volume=Game.settings.volume;if(Game.settings.music&&this.unlocked)a.play().catch(()=>{})},update(){for(let a of [this.menu,this.battle]){a.volume=Game.settings.volume;if(!Game.settings.music)a.pause()}if(Game.settings.music&&this.current)this.play(this.current)},effect(kind){if(!Game.settings.sfx||!this.unlocked)return;try{this.ctx??=new (window.AudioContext||window.webkitAudioContext)();this.ctx.resume().catch(()=>{});let c=this.ctx,now=c.currentTime,notes=kind==='win'?[440,554,659,880]:kind==='lose'?[330,260,196]:kind==='bad'?[155,110]:kind==='arrow'?[1100,620]:kind==='magic'?[430,860,1290]:kind==='hit'?[180,85]:[550,825];notes.forEach((f,i)=>{let o=c.createOscillator(),g=c.createGain();o.type=kind==='hit'?'triangle':'sine';o.frequency.setValueAtTime(f,now+i*.09);g.gain.setValueAtTime(.035,now+i*.09);g.gain.exponentialRampToValueAtTime(.0001,now+i*.09+.18);o.connect(g);g.connect(c.destination);o.start(now+i*.09);o.stop(now+i*.09+.2)})}catch{}}};
document.addEventListener('pointerdown',()=>{Sound.unlocked=true;Sound.update()},{once:true});

const L=Data.locations,U=Data.units,keys=Object.keys(U),allies=keys.slice(0,4),boss=i=>Data.guardians[L[i].guardian];
const copy=o=>JSON.parse(JSON.stringify(o)),clamp=(n,a,b)=>Math.max(a,Math.min(b,n)),sum=a=>a.reduce((s,n)=>s+n,0),rng=new RNG(),unique=(a,v)=>{if(!a.includes(v))a.push(v)};
