/* 覆盖审计：39 个战役都必须有定义、阶段和至少一个事件入口。 */
import { EVENTS } from '../dist/data/events/index.js';
import { CAMPAIGNS } from '../dist/data/campaigns/index.js';
import { createLife } from '../dist/engine/index.js';

const starts = new Map();
for (const e of EVENTS) {
  let src = '';
  try {
    src = typeof e.choices === 'function'
      ? e.choices.toString()
      : (e.choices || []).map(c => { try { return c.r.toString(); } catch (err) { return ''; } }).join('\n');
  } catch (err) { src = ''; }
  for (const m of src.matchAll(/startCampaign\('([^']+)'\)/g)) {
    if (!starts.has(m[1])) starts.set(m[1], []);
    starts.get(m[1]).push(e.id);
  }
}

/* 随机 trace 覆盖不到的战役：用目标状态实际走一遍入口。 */
import { resolveChoices, choose } from '../dist/engine/index.js';
function choiceSrc(c) { try { return c.r.toString(); } catch (e) { return ''; } }
function evSrc(e) {
  try {
    return typeof e.choices === 'function'
      ? e.choices.toString()
      : (e.choices || []).map(choiceSrc).join('\n');
  } catch (e) { return ''; }
}
function target(campaign, setup) {
  const s = createLife({ country: setup.country, seed: 'target-' + campaign, birthYear: 1080 });
  s.year = setup.year; s.month = setup.month || 1; s.age = setup.age;
  s.place = setup.place; s.district = setup.place; s.settlement = setup.settlement || 'town';
  s.career = setup.career || ''; s.careerCountry = setup.country; s.careerTier = setup.tier || 0;
  s.army = setup.army || '';
  s.infected = !!setup.infected;
  s.race = setup.race ? { ...s.race, n: setup.race } : s.race;
  s.flags = new Set(setup.flags || []);
  s.fired = new Set(setup.fired || []);
  s.campaign = undefined;
  const evs = EVENTS.filter(e => {
    try { return e.cond(s) && evSrc(e).includes("startCampaign('" + campaign + "')"); } catch (err) { return false; }
  });
  for (const ev of evs) {
    const list = resolveChoices(ev, s);
    const idx = list.findIndex(c => choiceSrc(c).includes("startCampaign('" + campaign + "')"));
    if (idx < 0) continue;
    s.pending = ev;
    choose(s, idx, list);
    if (s.campaign && s.campaign.id === campaign) return true;
  }
  problems.push(campaign + ' 没有目标状态能实际进入');
  return false;
}

const TARGETS = {
  zerograd: { country: '乌萨斯', year: 1102, month: 1, age: 30, place: '圣骏堡', career: '军人' },
  north_mine: { country: '乌萨斯', year: 1101, month: 10, age: 25, place: '远北矿区', career: '矿工' },
  peterheim: { country: '乌萨斯', year: 1096, month: 12, age: 16, place: '切尔诺伯格', career: '学生' },
  katorga_wall: { country: '乌萨斯', year: 1101, month: 12, age: 20, place: '圣骏堡', career: '工人' },
  uka_farm: { country: '乌萨斯', year: 1102, month: 2, age: 25, place: '乌卡边境', career: '整合运动' },
  small_hill: { country: '维多利亚', year: 1097, month: 9, age: 20, place: '乡下', career: '流民' },
  royal_tomb: { country: '维多利亚', year: 1098, month: 7, age: 20, place: '伦蒂尼姆', career: '学生' },
  ghost_hat: { country: '维多利亚', year: 1098, month: 9, age: 20, place: '乡下', career: '商人' },
  steam_knight: { country: '维多利亚', year: 1098, month: 10, age: 20, place: '伦蒂尼姆', career: '工人' },
  parliament_vote: { country: '维多利亚', year: 1098, month: 12, age: 24, place: '伦蒂尼姆', career: '议员' },
  karatown: { country: '维多利亚', year: 1097, month: 10, age: 20, place: '卡拉顿', career: '工人' },
  sarkaz_retreat: { country: '维多利亚', year: 1098, month: 10, age: 20, place: '伦蒂尼姆', career: '王庭军' },
  chernobog: { country: '乌萨斯', year: 1096, month: 12, age: 20, place: '切尔诺伯格', career: '整合运动', flags: ['reunion'] },
  capital_coup: { country: '乌萨斯', year: 1102, month: 3, age: 30, place: '圣骏堡', career: '军人', fired: ['ursus_capital_falls'] }
};
let targetHits = 0;
for (const [id, setup] of Object.entries(TARGETS)) if (target(id, setup)) targetHits++;

const problems = [];
for (const [id, c] of Object.entries(CAMPAIGNS)) {
  if (!c.stages || !c.stages.length) problems.push(id + ' 没有阶段');
  if (id === 'zerograd_mutation') continue; // 由 zerograd_taint 结束时启动
  if (!starts.has(id)) problems.push(id + ' 没有任何事件入口 startCampaign');
  const s = createLife({ country: '乌萨斯', seed: 'campaign-wire-' + id, birthYear: 1080 });
  s.year = c.year; s.month = c.month || 1; s.age = s.year - 1080;
  s.campaign = undefined;
  s.flags.clear();
  s.startCampaign(id);
  if (!s.campaign || s.campaign.id !== id) problems.push(id + ' 定义无法启动');
}
if (problems.length) {
  console.log('✗ 战役覆盖问题：');
  for (const p of problems) console.log('  · ' + p);
  process.exit(1);
}
console.log('✓ 战役覆盖通过：' + Object.keys(CAMPAIGNS).length + ' / ' + Object.keys(CAMPAIGNS).length + ' 场有定义、阶段与入口；' + targetHits + '/' + Object.keys(TARGETS).length + ' 个随机缺口用目标状态实际进入');
