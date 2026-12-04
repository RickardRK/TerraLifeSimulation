/* 条件写法审计：事件 cond 只允许用 cond.ts 的柯里化 helper，避免同一语义多种写法。 */
import fs from 'node:fs';
import path from 'node:path';
const root = 'src/data/events';
function walk(d,a=[]){for(const f of fs.readdirSync(d)){const p=path.join(d,f);if(fs.statSync(p).isDirectory())walk(p,a);else if(f.endsWith('.ts'))a.push(p);}return a;}
const RULES=[
  { id:'array-career', re:/\[[^\]]+\]\.includes\(s\.career\)/g, hint:'改用 careerIn([...])(s)' },
  { id:'array-place', re:/\[[^\]]+\]\.includes\(s\.place\)/g, hint:'改用 atPlace([...])(s)' },
  { id:'year-range', re:/s\.year\s*>=\s*\d{4}\s*&&\s*s\.year\s*<=\s*\d{4}/g, hint:'改用 inYears(a,b)(s)' },
  { id:'career-chain', re:/s\.career\s*===\s*['"][^'"]+['"]\s*\|\|\s*s\.career\s*===\s*['"]/g, hint:'改用 careerIn([...])(s)' },
  { id:'bare-atPlace', re:/atPlace\(\[[^\]]+\]\)(?!\s*\()/g, hint:'atPlace 必须柯里化：atPlace([...])(s)' }
];
const hits=[];
for(const p of walk(root)){
  const t=fs.readFileSync(p,'utf8');
  for(const r of RULES)for(const m of t.matchAll(r.re)){
    const line=t.slice(0,m.index).split('\n').length;
    hits.push({file:p.replace(/\\/g,'/'),line,rule:r.id,hint:r.hint,text:m[0].slice(0,80)});
  }
}
if(hits.length){
  console.log('✗ 条件写法不统一：'+hits.length+' 处');
  for(const h of hits.slice(0,30))console.log('  · '+h.file+':'+h.line+' ['+h.rule+'] '+h.text+' → '+h.hint);
  process.exit(1);
}
console.log('✓ 条件写法统一：地点 atPlace / 年份 inYears / 职业 careerIn');
