"use strict";
/** Headless checks for math module P0–P2 (no browser). */
const fs=require("fs");
const vm=require("vm");
class Audio{constructor(){this.volume=1;this.loop=false}play(){return Promise.resolve()}pause(){}}
const document={addEventListener(){},body:{style:{},classList:{contains:()=>false}},hidden:false,querySelector:()=>null};
const ctx={console,Math,Date,Audio,document,window:{AudioContext:function(){},webkitAudioContext:function(){}},Game:{settings:{volume:.2,music:false,sfx:false}},Store:{get:(k,d)=>d??null,set(){}}};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(__dirname+"/data.js","utf8")+"\n"+fs.readFileSync(__dirname+"/math.js","utf8")+"\n"+fs.readFileSync(__dirname+"/curriculum.js","utf8"),ctx);
const fail=[];
const ok=(c,m)=>{if(!c)fail.push(m)};
vm.runInContext(`(()=>{
  const bad=[];
  ["chain","round","large","near","square","table"].forEach(k=>{if(!MathEngine.ids.includes(k))bad.push("ME.ids missing "+k)});
  lands.forEach((g,i)=>{g.forEach(p=>{if(!claimed[i].includes(p))bad.push("lands not in claimed");if(course[p].i!==i)bad.push("course.i")});claimed[i].forEach(p=>{if(!g.includes(p))bad.push("claimed not in lands")})});
  let echoes=0,seen=new Set(),minA=99,maxA=0,digitMiss=0,digitN=0;
  for(let n=0;n<60;n++){const q=problem(1,0,"direct",new RNG(3000+n));minA=Math.min(minA,q.a);maxA=Math.max(maxA,q.a);seen.add(q.fact)}
  for(let n=0;n<80;n++){const q=problem(20,2,"direct",new RNG(4000+n),false,{giant:true,echo:true});if(q.engine&&q.engine.twist)echoes++}
  for(let i=0;i<7;i++)for(let n=0;n<15;n++){const p=lands[i][n%lands[i].length];const q=problem(p,1,"direct",new RNG(5000+i*20+n),false,{giant:i===4});if(!Number.isFinite(q.answer)||!q.limit)bad.push("gen "+p)}
  for(let p of paras)for(let n=0;n<12;n++){
    const q=problem(p,0,"direct",new RNG(70000+p*50+n));
    if(!q.choices.length||!Number.isInteger(q.answer))continue;
    digitN++;
    const dig=Math.abs(q.answer)%10;
    if(!q.choices.some(c=>c!==q.answer&&Number.isInteger(c)&&Math.abs(c)%10===dig))digitMiss++;
  }
  globalThis.__report={bad,echoes,minA,maxA,unique:seen.size,ids:MathEngine.ids.length,digitN,digitMiss};
})()`,ctx);
const r=ctx.__report;
ok(r.bad.length===0,"pool/id errors: "+r.bad.join("; "));
ok(r.minA>=20,"math0 too easy min a="+r.minA);
ok(r.maxA>=45,"math0 range too narrow max a="+r.maxA);
ok(r.echoes>=15,"giant echo not firing echoes="+r.echoes);
ok(r.unique>=25,"anti-repeat weak unique="+r.unique);
ok(r.ids>=30,"ids count="+r.ids);
ok(r.digitN>0&&r.digitMiss===0,"last-digit distractor misses="+r.digitMiss+"/"+r.digitN);
if(fail.length){console.error("FAIL\n"+fail.join("\n"));process.exit(1)}
console.log("OK tests-math-v13",r);
