/* 事件级目标状态：给 coverage-report 里缺失的乌萨斯/维多利亚事件各构造一个能通过 cond 的状态。
   不执行选项效果，只验证「入口条件可满足 + 选项能渲染」。 */
import { EVENTS } from '../dist/data/events/index.js';
import { createLife, resolveChoices } from '../dist/engine/index.js';

const problems = [];
function T(id, setup) {
  const s = createLife({ country: setup.country || '乌萨斯', seed: 'event-target-' + id, birthYear: 1080 });
  s.year = setup.year || 1098;
  s.month = setup.month || 6;
  s.age = setup.age || 22;
  s.place = setup.place || '乡下';
  s.district = s.place;
  s.settlement = setup.settlement || 'town';
  s.career = setup.career || '';
  s.careerCountry = s.country;
  s.careerTier = setup.tier || 0;
  s.army = setup.army || '';
  s.infected = !!setup.infected;
  s.race = setup.race ? { ...s.race, n: setup.race } : s.race;
  s.flags = new Set(setup.flags || []);
  s.fired = new Set(setup.fired || []);
  if (setup.fame !== undefined) s.stats.fame = setup.fame;
  const ev = EVENTS.find(e => e.id === id);
  if (!ev) { problems.push('缺少事件 ' + id); return; }
  let ok = false;
  try { ok = ev.cond(s); } catch (e) { ok = false; }
  if (!ok) { problems.push(id + ' cond 仍不满足'); return; }
  const list = resolveChoices(ev, s);
  if (!list.length) problems.push(id + ' 没有可渲染选项');
}

const TARGETS = {
  'reunion_to_victoria': { country:'乌萨斯', year:1098, career:'整合运动', flags:['reunion_second'] },
  'reunion_return': { country:'乌萨斯', year:1099, career:'整合运动', flags:['reunion_second'] },
  'reunion_rescue': { country:'乌萨斯', year:1098, career:'整合运动', flags:['reunion_second'] },
  'reunion_longmen': { country:'乌萨斯', year:1097, month:1, place:'切尔诺伯格', flags:['talulah'] },
  'reunion_patriot': { country:'乌萨斯', year:1097, month:2, place:'切尔诺伯格', flags:['talulah','longmen'] },
  'reunion_black_snake': { country:'乌萨斯', year:1097, month:3, place:'切尔诺伯格', flags:['talulah','relief'] },
  'reunion_merged_force': { country:'乌萨斯', year:1102, month:2, career:'整合运动', place:'泽尔格勒', flags:['reunion_merge'] },
  'reunion_what_you_saw': { country:'乌萨斯', year:1098, career:'整合运动', flags:['saw_patriot'] },
  'reunion_uka_farm': { country:'乌萨斯', year:1102, month:2, place:'乌卡边境', career:'整合运动' },
  'hilda_search': { country:'乌萨斯', year:1102, place:'乡下', flags:['followed_hilda'] },
  'miner_uprising': { country:'乌萨斯', year:1101, month:10, place:'远北矿区', career:'矿工' },
  'miner_last': { country:'乌萨斯', year:1101, career:'起义矿工', flags:['strike_strict'] },
  'miner_shaft': { country:'乌萨斯', place:'远北矿区', career:'起义矿工' },
  'miner_shift_change': { country:'乌萨斯', place:'远北矿区', career:'起义矿工' },
  'miner_flood': { country:'乌萨斯', place:'远北矿区', career:'起义矿工' },
  'miner_funeral': { country:'乌萨斯', place:'远北矿区', career:'起义矿工' },
  'miner_quota_old': { country:'乌萨斯', year:1096, place:'远北矿区', career:'矿工' },
  'miner_after_close': { country:'乌萨斯', year:1102, place:'远北矿区', career:'矿工' },
  'miner_aftermath': { country:'乌萨斯', year:1102, place:'远北矿区', flags:['strike_martyr'] },
  'miner_blacklist': { country:'乌萨斯', year:1102, place:'远北矿区', career:'矿工', flags:['strike'] },
  'miner_heard': { country:'乌萨斯', year:1102, place:'乡下', flags:['left_strike'] },
  'ursus_north_mine': { country:'乌萨斯', year:1101, month:10, place:'远北矿区', career:'矿工' },
  'soldier_zerograd': { country:'乌萨斯', year:1102, place:'泽尔格勒', career:'军人' },
  'army_zerograd_1102': { country:'乌萨斯', year:1102, month:1, place:'泽尔格勒', career:'军人' },
  'army_zamoles_1102': { country:'乌萨斯', year:1102, month:2, career:'军人' },
  'army_seventh_border': { country:'乌萨斯', year:1101, career:'军人', army:'第七集团军' },
  'ursus_saint_enters': { country:'乌萨斯', year:1102, month:2, place:'圣骏堡' },
  'new_ursus_settle': { country:'乌萨斯', year:1102, month:4, place:'圣骏堡', flags:['coup_rebel'] },
  'new_ursus_purge': { country:'乌萨斯', year:1102, month:4, place:'圣骏堡', flags:['coup_loyal'] },
  'zerograd_reckoning': { country:'乌萨斯', year:1102, place:'泽尔格勒', flags:['zerograd_warned'] },
  'katorga_wall_1101': { country:'乌萨斯', year:1101, place:'圣骏堡', career:'工人' },
  'ursus_katorga_wall': { country:'乌萨斯', year:1102, place:'圣骏堡' },
  'chain_ursus_bureau': { country:'乌萨斯', year:1098, career:'文官', tier:1, fame:25 },
  'ursus_peterheim': { country:'乌萨斯', year:1097, month:1, place:'切尔诺伯格', career:'学生', age:16 },
  'student_dance': { country:'乌萨斯', year:1101, place:'圣骏堡', career:'学生' },
  'chain_victoria_mp': { country:'维多利亚', year:1098, career:'议员', tier:1, fame:25, age:28 },
  'vic_parliament': { country:'维多利亚', year:1098, career:'议员', age:25 },
  'windermere_heiress': { country:'维多利亚', year:1099, place:'温德米尔', flags:['wd_help'] },
  'vic_small_hill': { country:'维多利亚', year:1097, month:9, place:'小丘郡' },
  'vic_sarkaz_retreat': { country:'维多利亚', year:1098, month:10, place:'伦蒂尼姆', race:'萨卡兹' },
  'vic_karatown': { country:'维多利亚', year:1097, month:10, place:'卡拉顿' },
  'vic_small_hill_siege': { country:'维多利亚', year:1097, month:9, place:'小丘郡', career:'军人' },
  'student_royal_tomb': { country:'维多利亚', year:1098, place:'伦蒂尼姆', career:'学生' },
  'vic_ghost_hat': { country:'维多利亚', year:1098, place:'乡下', career:'商人' },
  'student_steamknight': { country:'维多利亚', year:1098, place:'伦蒂尼姆', career:'工人' },
  'vic_parliament_vote': { country:'维多利亚', year:1098, place:'伦蒂尼姆', career:'议员', age:24 },
  'vic_selfsave_after_veterans': { country:'维多利亚', year:1099, month:1, place:'伦蒂尼姆', career:'自救军' },
  'court_forage': { country:'维多利亚', year:1098, career:'王庭军' },
  'court_kindred': { country:'维多利亚', year:1098, career:'王庭军' },
  'court_aftermath': { country:'维多利亚', year:1098, month:10, career:'王庭军', flags:['court_mercy'] },
  'court_withdraw': { country:'维多利亚', year:1098, month:10, place:'伦蒂尼姆', career:'王庭军' },
  'reunion_vic_split': { country:'维多利亚', year:1098, career:'整合运动' },
  'reunion_after_vic': { country:'维多利亚', year:1099, career:'整合运动' },
  'vic_after_mae': { country:'维多利亚', year:1098, place:'伦蒂尼姆' },
  'vic_after_medicine': { country:'维多利亚', year:1098, place:'伦蒂尼姆' },
  'vic_after_manhunt': { country:'维多利亚', year:1098, place:'伦蒂尼姆', career:'议员' },
  'vic_after_strike': { country:'维多利亚', year:1098, place:'伦蒂尼姆', career:'工人' },
  'vic_after_crown': { country:'维多利亚', year:1098, place:'伦蒂尼姆' },
  'student_after_school': { country:'维多利亚', year:1098, month:11, place:'伦蒂尼姆', career:'学生' },
  'student_after_entry': { country:'维多利亚', year:1098, place:'伦蒂尼姆', career:'学生' },
  'student_1099_entry': { country:'维多利亚', year:1099, place:'伦蒂尼姆', career:'学生' },
  'vic_kastrel_sherlock_1100': { country:'维多利亚', year:1100, month:12, place:'开斯特', career:'商人' }
};
for (const [id, setup] of Object.entries(TARGETS)) T(id, setup);
if (problems.length) {
  console.log('✗ 事件目标状态问题：');
  for (const p of problems) console.log('  · ' + p);
  process.exit(1);
}
console.log('✓ 事件目标状态通过：' + Object.keys(TARGETS).length + ' 个 U/V 缺失事件均可满足 cond 并渲染选项');
