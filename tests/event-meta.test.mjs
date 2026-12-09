/* eventMeta 必须覆盖全部事件，且和 cond 的当前语义一致；陈旧时重跑 tools/gen-event-meta.mjs。 */
import { EVENTS } from '../dist/data/events/index.js';
import { EVENT_META } from '../dist/data/meta/eventMeta.js';
import { COUNTRIES } from '../dist/data/core/countries.js';
const names=Object.keys(COUNTRIES);const problems=[];
for(const e of EVENTS){
  const m=EVENT_META[e.id];
  if(!m){problems.push('缺少元数据 '+e.id);continue;}
  const c=e.cond.toString();
  const named=names.filter(n=>c.includes("'"+n+"'"));
  const negated=named.some(n=>c.includes("s.country!=='"+n+"'")||c.includes('s.country!=="'+n+'"'));
  const want=(named.length&&!negated)?named:[];
  if(JSON.stringify(m.countries)!==JSON.stringify(want))problems.push('国家分桶陈旧 '+e.id);
  const src=typeof e.choices==='function'?e.choices.toString():(e.choices||[]).map(x=>{try{return typeof x.r==='function'?x.r.toString():''}catch{return ''}}).join('\n');
  const starts=/startCampaign\b/.test(src);
  if(!!m.startsCampaign!==starts)problems.push('战役入口陈旧 '+e.id);
  const late=e.lateOnly===true || (/1103/.test(c)&&!/1102/.test(c));
  if(!!m.lateOnly!==late)problems.push('1103 判断陈旧 '+e.id);
}
if(problems.length){console.log('✗ 事件元数据回归');for(const p of problems.slice(0,20))console.log(' · '+p);process.exit(1);}
console.log('✓ 事件元数据回归通过：'+EVENTS.length+' 条');
