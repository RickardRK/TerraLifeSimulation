/* 谢拉格三族 / 蔓珠院补量事件：数量、唯一 id、条件可构造。 */
import { EVENTS } from '../dist/data/events/index.js';
import { createLife } from '../dist/engine/index.js';

const ids = [
  'kjerag_silverash_rail_1092', 'kjerag_silverash_mine_1094',
  'kjerag_paleroche_hunt_1093', 'kjerag_paleroche_saint_1095',
  'kjerag_ratatos_ledger_1095', 'kjerag_ratatos_caravan_1099',
  'kjerag_mountain_tax_1092', 'kjerag_mountain_winter_1096',
  'kjerag_mazhu_novice_1094', 'kjerag_mazhu_debate_1096',
  'kjerag_mazhu_saint_1098', 'kjerag_three_families_1096',
  'kjerag_mazhu_open_1101', 'kjerag_mountain_after_1101'
];
const problems = [];
for (const id of ids) if (!EVENTS.some(e => e.id === id)) problems.push('缺少事件 ' + id);
if (new Set(ids).size !== ids.length) problems.push('测试 id 重复');
if (ids.length < 10 || ids.length > 15) problems.push('补量事件数量不在 10–15：' + ids.length);

/* 每个补量事件都要有一个可构造的触发状态，避免加了永远进不去的事件。 */
const cases = {
  kjerag_silverash_rail_1092: ['希瓦艾什', 1093, '谷地'],
  kjerag_silverash_mine_1094: ['希瓦艾什', 1094, '矿区'],
  kjerag_paleroche_hunt_1093: ['佩尔罗契', 1094, '圣山'],
  kjerag_paleroche_saint_1095: ['佩尔罗契', 1096, '蔓珠院'],
  kjerag_ratatos_ledger_1095: ['布朗陶', 1095, '布朗陶货栈'],
  kjerag_ratatos_caravan_1099: ['布朗陶', 1099, '图里卡姆'],
  kjerag_mountain_tax_1092: ['山民', 1092, '雪线猎村'],
  kjerag_mountain_winter_1096: ['山民', 1096, '山区'],
  kjerag_mazhu_novice_1094: ['山民', 1094, '蔓珠院'],
  kjerag_mazhu_debate_1096: ['希瓦艾什', 1096, '图里卡姆'],
  kjerag_mazhu_saint_1098: ['佩尔罗契', 1098, '蔓珠院'],
  kjerag_three_families_1096: ['希瓦艾什', 1096, '图里卡姆'],
  kjerag_mazhu_open_1101: ['希瓦艾什', 1102, '蔓珠院'],
  kjerag_mountain_after_1101: ['山民', 1102, '山区']
};
for (const id of ids) {
  const e = EVENTS.find(x => x.id === id);
  if (!e) continue;
  const [family, year, place] = cases[id];
  const s = createLife({ country: '谢拉格', seed: 'kjerag-family-test-' + id, birthYear: 1070 });
  s.family = family; s.year = year; s.month = 6; s.age = year - 1070; s.place = place; s.district = place;
  if (id === 'kjerag_mazhu_saint_1098') { s.career = '修士'; s.careerTier = 1; }
  try {
    if (!e.cond(s)) problems.push(id + ' 在目标状态不满足条件');
  } catch (err) { problems.push(id + ' 条件抛错：' + err.message); }
}
if (problems.length) {
  console.log('✗ 谢拉格三族/蔓珠院补量：');
  for (const p of problems) console.log('  · ' + p);
  process.exit(1);
}
console.log('✓ 谢拉格三族/蔓珠院补量通过：' + ids.length + ' 个事件');
