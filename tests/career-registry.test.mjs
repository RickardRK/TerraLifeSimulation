/* 职业池唯一来源：country careers / local table / pack careerIds 必须对齐。 */
import { CAREERS } from '../dist/data/career/careers.js';
import { COUNTRIES } from '../dist/data/core/countries.js';
import { COUNTRY_CAREER_POOLS } from '../dist/data/career/careerPools.js';
import { LOCAL_CAREERS } from '../dist/data/career/careerTables.js';
import { getPack } from '../dist/data/packs/index.js';
const problems=[];
for(const c of ['乌萨斯','维多利亚']){
 const pool=COUNTRY_CAREER_POOLS[c];
 if(!pool)problems.push(c+' 缺少职业池');
 if(JSON.stringify(pool)!==JSON.stringify(COUNTRIES[c].careers))problems.push(c+' country careers 未使用职业池');
 for(const id of pool||[])if(!CAREERS[id])problems.push(c+' 职业池含未知职业 '+id);
 for(const local of (LOCAL_CAREERS[c]||[]))if(!(pool||[]).includes(local.id))problems.push(c+' 本地职业不在国家池：'+local.id);
 const p=getPack(c);if(!p||!p.careerIds)problems.push(c+' pack 缺少 careerIds');else if(JSON.stringify([...p.careerIds])!==JSON.stringify(pool))problems.push(c+' pack careerIds 未对齐职业池');
}
if(COUNTRY_CAREER_POOLS['乌萨斯'].includes('工匠'))problems.push('乌萨斯工匠未合并');
if(COUNTRY_CAREER_POOLS['维多利亚'].includes('工匠'))problems.push('维多利亚工匠未合并');
/* 卡西米尔：4 个核心职业必须与 country / local 对齐。 */
const kzPool = COUNTRY_CAREER_POOLS['卡西米尔'] || [];
if (JSON.stringify(kzPool) !== JSON.stringify(COUNTRIES['卡西米尔'].careers)) problems.push('卡西米尔 country careers 未使用职业池');
for (const id of ['骑士','军人','公司职员','竞技经纪']) if (!kzPool.includes(id)) problems.push('卡西米尔职业池缺少 ' + id);
for (const local of (LOCAL_CAREERS['卡西米尔'] || [])) if (!kzPool.includes(local.id) && local.id !== '商人' && local.id !== '发言人') problems.push('卡西米尔本地职业不在国家池：' + local.id);
if ((LOCAL_CAREERS['卡西米尔'] || []).some(x => x.id === '商人') && kzPool.includes('商人')) problems.push('卡西米尔商人应只对外国高阶商人开放');
if ((LOCAL_CAREERS['卡西米尔'] || []).some(x => x.id === '发言人') && kzPool.includes('发言人')) problems.push('卡西米尔发言人应只由任命事件进入');
if(problems.length){console.log('✗ 职业池注册表');for(const p of problems)console.log(' · '+p);process.exit(1);}
console.log('✓ 职业池注册表通过：country / local / pack 三方对齐');
