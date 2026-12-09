/* 职业可达性审计（phase 0）：报告 U/V 死职业；加 --strict 时非零退出。
   用法：node tools/audit-careers.mjs [--strict] [局数] */
import { CAREERS } from '../dist/data/career/careers.js';
import { COUNTRIES } from '../dist/data/core/countries.js';
import { COUNTRY_CAREER_POOLS } from '../dist/data/career/careerPools.js';
import { LOCAL_CAREERS } from '../dist/data/career/careerTables.js';
import { EVENTS } from '../dist/data/events/index.js';
import { createLife, tick, resolveChoices, choose } from '../dist/engine/index.js';
const strict=process.argv.includes('--strict');
const N=Number(process.argv.find(a=>/^\d+$/.test(a))||600);
const countries=['乌萨斯','维多利亚'];
const SPECIAL=/^(内卫|自救军|深池|王庭军|学生|整合运动|图林追随者|起义矿工|希尔达追随者|干员|游击队员)$/;
const problems=[];const fatal=[];
for(const country of countries){
 const declared=new Set([...(COUNTRY_CAREER_POOLS[country]||[]),...(LOCAL_CAREERS[country]||[]).map(x=>x.id)]);
 const setters=new Map();
 for(const e of EVENTS){
  const c=e.cond.toString();
  /* 国家条件有两种写法：country==='X' 和 ['X','Y'].includes(s.country)。 */
  const quoted=[...c.matchAll(/'([^']+)'/g)].map(m=>m[1]);
  const hasCountryEq=/country===/.test(c);
  const hasCountryArray=/\[[^\]]+\]\.includes\(s\.country\)/.test(c);
  if(hasCountryEq && !c.includes("country==='"+country+"'")) continue;
  if(hasCountryArray && !quoted.includes(country)) continue;
  const src=typeof e.choices==='function'?e.choices.toString():(e.choices||[]).map(x=>x.r.toString()).join('\n');
  for(const m of src.matchAll(/setCareer\('([^']+)'/g)){const id=m[1];if(!setters.has(id))setters.set(id,[]);setters.get(id).push(e.id);}
 }
 const observed=new Map();
 for(let i=0;i<N;i++){
  const s=createLife({country,seed:'career-audit-'+country+'-'+i});
  const orig=s.setCareer.bind(s);const assigned=new Set();
  s.setCareer=(k,t)=>{assigned.add(k);return orig(k,t);};
  let g=0;while(s.alive&&g++<1500){const r=tick(s);if(r.kind==='event'){const l=resolveChoices(r.ev,s);if(l.length)choose(s,Math.floor(s.rng()*l.length),l);else s.pending=null;}}
  for(const k of assigned)observed.set(k,(observed.get(k)||0)+1);
 }
 const deadDeclared=[...declared].filter(k=>!observed.has(k)).sort();
 if(deadDeclared.length){problems.push(country+' 声明但从未出现：'+deadDeclared.join('/'));fatal.push(country+' declared dead');}
 const eventOnly=[...setters.keys()].filter(k=>!declared.has(k)&&!observed.has(k)).sort();
 const deadish=eventOnly.filter(k=>!SPECIAL.test(k));
 const special=eventOnly.filter(k=>SPECIAL.test(k));
 if(deadish.length)problems.push(country+' 只有事件 setter、从未出现：'+deadish.join('/'));
 if(special.length) console.log(country+' 特殊职业（战役/隐藏条件，未在抽样中出现）：'+special.join('/'));
 const missingDef=deadDeclared.filter(k=>!CAREERS[k]);
 if(missingDef.length){problems.push(country+' 职业定义缺失：'+missingDef.join('/'));fatal.push(country+' missing career def');}
 console.log(country+'：声明 '+declared.size+'｜抽样出现 '+observed.size+'｜事件 setter '+setters.size);
}
if(problems.length){console.log(((strict&&fatal.length)?'✗':'⚠')+' 职业可达性审计');for(const p of problems)console.log(' · '+p);if(strict&&fatal.length)process.exit(1);}
else console.log('✓ 没有死职业');
