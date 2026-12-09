/* 职业覆盖审计：国家职业池 ↔ 本地职业表 ↔ 事件目录。低风险只读。 */
import { readdirSync, existsSync } from 'node:fs';
import { LOCAL_CAREERS } from '../dist/data/career/careerTables.js';
import { COUNTRY_CAREER_POOLS } from '../dist/data/career/careerPools.js';
import { CAREERS } from '../dist/data/career/careers.js';
import { getPack } from '../dist/data/packs/index.js';

const PACK = { '乌萨斯': 'ursus', '维多利亚': 'victoria', '谢拉格': 'kjerag' };
const DIR_OF = { 工人: 'worker', 农人: 'farmer', 矿工: 'miner', 文官: 'official', 商人: 'merchant', 军人: 'soldier', 学者: 'scholar', 学生: 'student', 议员: 'mp', 牧民: 'herder', 猎人: 'hunter', 修士: 'monk', 卫士: 'guard', 公司职员: 'clerk' };
const rows = [];
for (const [country, slug] of Object.entries(PACK)) {
  const pool = COUNTRY_CAREER_POOLS[country] || getPack(country)?.careerIds || [];
  const locals = LOCAL_CAREERS[country] || [];
  const dirRoot = 'src/data/packs/' + slug + '/events/careers';
  const dirs = existsSync(dirRoot) ? readdirSync(dirRoot).filter(n => {
    try { return !n.endsWith('.ts') && !n.endsWith('.mjs'); } catch { return false; }
  }) : [];
  for (const id of pool) {
    const local = locals.find(x => x.id === id);
    const dir = dirs.find(d => d === (DIR_OF[id] || id));
    if (!local) rows.push({ country, career: id, issue: '职业池有条目，但 LOCAL_CAREERS 无定义', dir: dir || '' });
    else if (!dir) rows.push({ country, career: id, issue: '有本地职业表，但没有 careers/<dir> 事件目录', dir: '' });
  }
  for (const local of locals) {
    if (!pool.includes(local.id)) rows.push({ country, career: local.id, issue: '本地职业不在国家池', dir: '' });
    if (!CAREERS[local.id]) rows.push({ country, career: local.id, issue: 'CAREERS 全局无定义', dir: '' });
  }
}
console.log(JSON.stringify({ checked: Object.keys(PACK).length, issues: rows }, null, 2));
if (rows.length) process.exit(1);
