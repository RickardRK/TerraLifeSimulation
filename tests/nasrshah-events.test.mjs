/* 纳斯尔纱是塔拉首府，不应刷维多利亚全国政治/伦蒂尼姆事件。 */
import { createLife } from '../dist/engine/index.js';
import { EVENTS } from '../dist/data/events/index.js';
import { VICTORIA_PACK } from '../dist/data/packs/victoria/index.js';

const s = createLife({ country: '维多利亚', seed: 'nasrshah-filter', birthYear: 1070 });
s.place = '纳斯尔纱';
const problems = [];
const allowed = (id) => {
  const e = EVENTS.find(x => x.id === id);
  if (!e) { problems.push('缺少事件 ' + id); return null; }
  return VICTORIA_PACK.eventAllowed ? VICTORIA_PACK.eventAllowed(e, s) : true;
};
if (allowed('vic_duke_levy') !== false) problems.push('纳斯尔纱仍会刷公爵征召');
if (allowed('tara_after') !== true) problems.push('纳斯尔纱屏蔽了塔拉本地事件');
if (allowed('bandit') !== true) problems.push('纳斯尔纱屏蔽了通用事件');

if (problems.length) {
  console.log('✗ 纳斯尔纱事件过滤：');
  for (const p of problems) console.log('  · ' + p);
  process.exit(1);
}
console.log('✓ 纳斯尔纱事件过滤通过：屏蔽全国政治，保留塔拉/通用');
