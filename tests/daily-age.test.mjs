/* 幼儿不读城市标签日常：1 岁不能出现港口账房/征兵类句子。 */
import { createLife, dailyLine } from '../dist/engine/index.js';
import { TAG_DAILY } from '../dist/data/world/misc.js';
const trade = TAG_DAILY.trade;
const s = createLife({ country: '乌萨斯', seed: 'baby-trade', birthYear: 1084 });
s.age = 1; s.year = 1085; s.month = 1; s.place = '无名小镇'; s.flag('tag_trade');
const problems = [];
for (let i = 0; i < 400; i++) { const line = dailyLine(s); if (trade.includes(line)) { problems.push('1 岁出现城市标签日常：' + line); break; } }
const adult = createLife({ country: '乌萨斯', seed: 'adult-trade', birthYear: 1060 }); adult.age = 30; adult.year = 1090; adult.place = '布列斯克'; adult.flag('tag_trade');
let hit = false; for (let i = 0; i < 400; i++) if (trade.includes(dailyLine(adult))) { hit = true; break; }
if (!hit) problems.push('成年贸易城镇反而抽不到贸易日常');
if (problems.length) { console.log('✗ 日常分类回归'); for (const p of problems) console.log(' · ' + p); process.exit(1); }
console.log('✓ 日常分类回归通过：幼儿不读城市标签，成年贸易城镇能读到');
