/* 生成乌萨斯/维多利亚事件矩阵：把 cond 里能静态看到的年份、地点、职业、番号、flag 列出来，供人工核对。 */
import fs from 'node:fs';
import { EVENTS } from '../dist/data/events/index.js';
import { createLife } from '../dist/engine/index.js';
function uniq(a){return [...new Set(a)];}
function p(cond,re,group=1){const out=[];for(const m of cond.matchAll(re))out.push(m[group]);return out;}
function placeOf(cond){
 const out=[];
 for(const m of cond.matchAll(/place\s*===\s*['"]([^'"]+)['"]/g))out.push(m[1]);
 for(const m of cond.matchAll(/atPlace\(\s*\[([^\]]+)\]/g))for(const q of m[1].matchAll(/['"]([^'"]+)['"]/g))out.push(q[1]);
 for(const m of cond.matchAll(/atPlace\(\s*\[([^\]]+)\]/g))for(const q of m[1].matchAll(/['"]([^'"]+)['"]/g))out.push(q[1]);
 return uniq(out);
}
function textOf(e,country){try{const s=createLife({country,seed:'matrix-'+e.id,birthYear:1080});s.year=1100;s.month=6;s.age=25;s.place=country==='乌萨斯'?'圣骏堡':'伦蒂尼姆';s.career='';return String(e.text(s)).replace(/\s+/g,' ').slice(0,120);}catch{return String(e.text).replace(/\s+/g,' ').slice(0,120);}}
function row(e,country){
 const cond=String(e.cond||'');
 const years=uniq([...p(cond,/year\s*===?\s*(\d{4})/g), ...Array.from(cond.matchAll(/inYears\(\s*(\d{4})\s*,\s*(\d{4})/g)).flatMap(m=>[m[1],m[2]])]);
 const months=uniq(p(cond,/month\s*===?\s*(\d+)/g));
 const places=placeOf(cond);
 const careers=uniq([...p(cond,/career\s*===\s*['"]([^'"]+)['"]/g), ...Array.from(cond.matchAll(/careerIn\(\s*\[([^\]]+)\]/g)).flatMap(m=>[...m[1].matchAll(/['"]([^'"]+)['"]/g)].map(q=>q[1]))]);
 const armies=uniq(p(cond,/army\s*===\s*['"]([^'"]+)['"]/g));
 const flags=uniq(p(cond,/has\(\s*['"]([^'"]+)['"]\s*\)/g));
 const roles=(e.roles||[]).join('/');
 const lifespan=e.lifecycle?JSON.stringify(e.lifecycle):'';
 const text=textOf(e,country);
 const suspects=[];
 if(e.must&&!e.month)suspects.push('must无月');
 if(!places.length&&!/atPlace|place/.test(cond)&&/切尔诺伯格|圣骏堡|泽尔格勒|伦蒂尼姆|小丘郡|纳斯尔纱|远北矿区/.test(text))suspects.push('正文有地点/cond无地点');
 if(!careers.length&&!roles&&!/career/.test(cond)&&/军人|矿工|学生|文官|议员|骑士|干员|修士|牧民|猎人/.test(text))suspects.push('正文有职业/cond无职业');
 return '| '+e.id+' | '+(e.must||'')+' | '+(e.month||'')+' | '+years.join('/')+' | '+months.join('/')+' | '+places.join('/')+' | '+careers.join('/')+' | '+armies.join('/')+' | '+roles+' | '+flags.join('/')+' | '+lifespan+' | '+(e.once?'是':'')+' | '+(suspects.join('；')||'')+' | '+text.replace(/\|/g,'/')+' |';
}
for(const [country,prefix] of [['乌萨斯','ursus'],['维多利亚','victoria']]){
 const rows=[];
 for(const e of EVENTS){const cond=String(e.cond||'');const hit=cond.includes("'"+country+"'")||e.id.startsWith(prefix+'_');if(hit)rows.push(e);}
 rows.sort((a,b)=>(a.must||9999)-(b.must||9999)||a.id.localeCompare(b.id));
 const head='# '+country+'事件矩阵\n\n> 自动生成，cond 的静态摘要；空白不代表没有隐藏条件，需回查源码。\n\n| id | must | month | cond年份 | cond月份 | 地点 | 职业 | 番号 | roles | flags | lifecycle | once | 可疑 | 正文摘要 |\n|---|---|---|---|---|---|---|---|---|---|---|---|---|---|\n';
 fs.writeFileSync('docs/countries/'+country+'-事件矩阵.md',head+rows.map(e=>row(e,country)).join('\n')+'\n','utf8');
 console.log(country,rows.length);
}
