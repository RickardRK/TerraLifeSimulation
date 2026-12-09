/* D26：无学校国家（谢拉格）出国留学最小闭环。
   覆盖：16–18 岁入口 / travel.kind=study 状态 / 三年期满 tick 收回 + flag /
   留学期间 host 学生事件 / 归国回乡 vs 去山外（migrateTo mode='career'）。 */
import { EVENTS } from '../dist/data/events/index.js';
import { CAREERS } from '../dist/data/career/careers.js';
import { localCareer } from '../dist/data/career/careerTables.js';
import { createLife, resolveChoices, choose, tick } from '../dist/engine/index.js';

const problems = [];
const note = m => problems.push(m);
const byId = id => EVENTS.find(e => e.id === id);
const entry = byId('study_abroad_entry');
const lecture = byId('study_abroad_lecture');
const campus = byId('study_abroad_campus');
const homecoming = byId('study_abroad_homecoming');
for (const [id, e] of [['study_abroad_entry', entry], ['study_abroad_lecture', lecture], ['study_abroad_campus', campus], ['study_abroad_homecoming', homecoming]]) {
  if (!e) note('缺少事件 ' + id);
}

/* 可出国的人：谢拉格 16–18 岁、有家族名分、家里出得起学费。 */
function eligible(seed, birthYear = 1080) {
  const s = createLife({ country: '谢拉格', seed, birthYear });
  s.age = 17; s.year = 1097; s.month = 3;
  s.place = '图里卡姆'; s.district = '图里卡姆'; s.settlement = 'town';
  s.stats.wealth = 10; s.stats.know = 45;
  s.family = '希瓦艾什'; s.estate = '贵族'; s.familyStatus = 'retained';
  return s;
}

/* 1) 入口条件：谢拉格 16–18 岁，窗口 1090–1100。 */
if (entry) {
  const s = eligible('study-entry');
  if (!entry.cond(s)) note('合格谢拉格少年不能触发留学入口');
  s.age = 15; s.year = 1096;
  if (entry.cond(s)) note('15 岁仍能触发留学入口');
  s.age = 19; s.year = 1100;
  if (entry.cond(s)) note('19 岁仍能触发留学入口');
  s.age = 17; s.year = 1101;
  if (entry.cond(s)) note('1101 年仍能触发留学入口（窗口到 1100）');
  s.year = 1089;
  if (entry.cond(s)) note('1089 年仍能触发留学入口');
  const u = createLife({ country: '乌萨斯', seed: 'study-wrong-country', birthYear: 1080 });
  u.age = 17; u.year = 1097; u.place = '圣骏堡'; u.stats.wealth = 10;
  if (entry.cond(u)) note('乌萨斯少年也能触发谢拉格留学入口');
  const stu = eligible('study-already-student');
  stu.career = '学生';
  if (entry.cond(stu)) note('已经是学生仍能重复入学');
  const trav = eligible('study-in-travel');
  trav.travel = { kind: 'tourism', hostCountry: '维多利亚', hostPlace: '伦蒂尼姆', homeCountry: '谢拉格', homePlace: '图里卡姆', startedYear: 1097, untilYear: 1098 };
  if (entry.cond(trav)) note('旅行期间仍能触发留学入口');
}

/* 2) 入口选项：两国学费有门槛，穷人家可以选择不去。 */
if (entry) {
  const s = eligible('study-choices');
  const list = resolveChoices(entry, s);
  const ursus = list.find(c => c.t.includes('去乌萨斯'));
  const vic = list.find(c => c.t.includes('去维多利亚'));
  const stay = list.find(c => c.t.includes('留下'));
  if (!ursus || !vic || !stay) note('入口缺少乌萨斯/维多利亚/留下选项');
  if (!ursus || !vic || !ursus.req(s) || !vic.req(s)) note('学费够时两国选项仍不可选');
  s.stats.wealth = 0;
  if (ursus && ursus.req(s)) note('财富 0 仍能去乌萨斯');
  if (vic && vic.req(s)) note('财富 0 仍能去维多利亚');
  const stayS = eligible('study-stay');
  stayS.stats.wealth = 0;
  const stayList = resolveChoices(entry, stayS);
  const stayIdx = stayList.findIndex(c => c.t.includes('留下'));
  stayS.pending = entry;
  choose(stayS, stayIdx, stayList);
  if (stayS.travel) note('选择留下却进入了留学状态');
}

/* 3) 去乌萨斯：travel.kind=study / home / untilYear=+3 / 家族名分暂挂 / 临时学生。 */
function goAbroad(seed, host) {
  const s = eligible(seed);
  const list = resolveChoices(entry, s);
  const idx = list.findIndex(c => c.t.includes(host));
  if (idx < 0) { note(seed + ' 找不到' + host + '选项'); return null; }
  s.pending = entry;
  choose(s, idx, list);
  return s;
}
const u = goAbroad('study-go-u', '乌萨斯');
if (u) {
  const t = u.travel;
  if (!t) note('去乌萨斯后没有 travel');
  else {
    if (t.kind !== 'study') note('travel.kind 不是 study：' + t.kind);
    if (t.hostCountry !== '乌萨斯') note('hostCountry 不对：' + t.hostCountry);
    if (t.hostPlace !== '圣骏堡') note('hostPlace 不对：' + t.hostPlace);
    if (t.homeCountry !== '谢拉格') note('homeCountry 不对：' + t.homeCountry);
    if (t.homePlace !== '图里卡姆') note('homePlace 没有记下出生地：' + t.homePlace);
    if (t.startedYear !== 1097) note('startedYear 不对：' + t.startedYear);
    if (t.untilYear !== 1097 + 3) note('untilYear 不是 +3：' + t.untilYear);
  }
  if (u.country !== '乌萨斯' || u.place !== '圣骏堡') note('留学期间国家/地点不是 host：' + u.country + '/' + u.place);
  if (u.career !== '学生') note('留学期间临时身份不是学生：' + u.career);
  if (u.careerCountry !== '乌萨斯') note('临时学籍没有记 host：' + u.careerCountry);
  if (u.familyStatus !== 'suspended') note('出国后家族名分没有暂挂：' + u.familyStatus);
  if (!u.has('study_abroad_ursus')) note('缺少 study_abroad_ursus 标记');
  if (u.stats.wealth !== 5) note('学费没有扣：' + u.stats.wealth);
  if (!localCareer('乌萨斯', '学生')) note('乌萨斯没有学生本地表');
}

/* 4) 留学期间的 host 学生/学院事件：只在 study travel 内触发。 */
if (u && lecture && campus) {
  if (!lecture.cond(u)) note('留学第一年触发不了 host 讲座事件');
  if (campus.cond(u)) note('留学第一年就触发第二年校园事件');
  u.year = 1098;
  if (!campus.cond(u)) note('留学第二年起触发不了 host 校园事件');
  u.travel.kind = 'tourism';
  if (lecture.cond(u) || campus.cond(u)) note('普通旅行也能触发 host 学生事件');
  u.travel.kind = 'study';
  const before = u.stats.know;
  const list = resolveChoices(lecture, u);
  u.pending = lecture;
  choose(u, 0, list);
  if (u.stats.know <= before) note('host 讲座事件没有给学识');
  const campusList = resolveChoices(campus, u);
  u.pending = campus;
  choose(u, 0, campusList);
}

/* 5) 三年内不收回；到期由 tick 收回本籍并设 flag，同时给出归国事件。 */
if (u) {
  u.year = 1099; u.age = 19; u.month = 6;
  const early = tick(u);
  /* 这一月可能被别的日常事件占住；先清掉，才能验证「未满三年」时 travel 还在。 */
  if (early.kind === 'event') {
    const earlyList = resolveChoices(early.ev, u);
    if (earlyList.length) choose(u, 0, earlyList); else u.pending = null;
  }
  if (!u.travel) note('未满三年就被 tick 收回');
  if (u.has('study_abroad_returned')) note('未满三年就设了 study_abroad_returned');
  u.year = 1100; u.age = 20; u.month = 6;
  const r = tick(u);
  if (u.travel) note('三年到期 tick 没有收回 travel');
  if (u.country !== '谢拉格' || u.place !== '图里卡姆') note('归国后没有回到 homeCountry/homePlace：' + u.country + '/' + u.place);
  if (u.familyStatus !== 'retained') note('归国后家族名分没有恢复：' + u.familyStatus);
  if (!u.has('study_abroad_returned')) note('tick 没有设置 study_abroad_returned');
  if (!u.has('foreign_education')) note('tick 没有设置 foreign_education');
  if (r.kind !== 'event' || r.ev.id !== 'study_abroad_homecoming') note('三年到期没有立即给出归国事件：' + r.kind + '/' + (r.ev && r.ev.id));
}
if (u && homecoming) {
  if (!homecoming.cond(u)) note('归国事件条件不成立');
  const list = resolveChoices(homecoming, u);
  const idx = list.findIndex(c => c.t.includes('回乡'));
  if (idx < 0) note('归国事件缺少回乡选项');
  u.pending = homecoming;
  choose(u, idx, list);
  if (u.country !== '谢拉格' || u.place !== '图里卡姆') note('回乡后不在谢拉格出生地');
  if (u.career === '学生') note('回乡后学生身份没有结束');
  if (!u.has('study_abroad_settled')) note('回乡没有结清归国事件（study_abroad_settled）');
  if (!u.fired.has('study_abroad_homecoming')) note('归国事件不是由 tick 抽出的一次性事件');
}

/* 6) 去维多利亚 → 去山外：migrateTo mode='career'，转 host 现有「学者」。 */
const v = goAbroad('study-go-v', '维多利亚');
if (v && homecoming) {
  if (v.country !== '维多利亚' || v.place !== '伦蒂尼姆') note('留学维多利亚地点不对：' + v.country + '/' + v.place);
  if (v.familyStatus !== 'suspended') note('留学维多利亚家族名分没有暂挂');
  v.stats.know = 55;
  v.year = 1100; v.age = 20; v.month = 6;
  const r = tick(v);
  if (r.kind !== 'event' || r.ev.id !== 'study_abroad_homecoming') note('维多利亚归国事件没有触发：' + r.kind + '/' + (r.ev && r.ev.id));
  const list = resolveChoices(homecoming, v);
  const idx = list.findIndex(c => c.t.includes('去山外'));
  if (idx < 0) note('归国事件缺少去山外选项');
  else if (list[idx].req && !list[idx].req(v)) note('学识 55 仍不能去山外');
  v.pending = homecoming;
  choose(v, idx, list);
  if (v.country !== '维多利亚' || v.place !== '伦蒂尼姆') note('去山外没有迁回 host：' + v.country + '/' + v.place);
  if (v.career !== '学者') note('去山外没有转成 host 现有「学者」：' + v.career);
  if (v.careerCountry !== '维多利亚') note('去山外后 careerCountry 不对：' + v.careerCountry);
  if (v.familyStatus !== 'suspended') note('留在 host 后家族名分应继续保持暂挂：' + v.familyStatus);
  if (!v.has('study_abroad_settled')) note('去山外没有结清归国事件');
  if (!v.countryHistory.includes('维多利亚')) note('去山外没有记入 countryHistory');
  if (!v.transitions.some(t => t.kind === 'country' && t.to === '维多利亚')) note('去山外没有记录跨国迁移');
  if (!localCareer('维多利亚', '学者')) note('维多利亚没有学者本地表（不该新增职业）');
}

/* 7) D25 的学者讲学同样挂 travel.kind='study'，不能被 D26 误认成留学归国。 */
{
  const scholar = createLife({ country: '乌萨斯', seed: 'study-d25-scholar', birthYear: 1070 });
  scholar.age = 30; scholar.year = 1100; scholar.month = 3;
  scholar.place = '圣骏堡'; scholar.career = '学者'; scholar.careerTier = 3; scholar.stats.know = 60;
  scholar.enterTravel('维多利亚', '伦蒂尼姆', 'study', 1101);
  if (lecture && lecture.cond(scholar)) note('D25 学者讲学也触发了 D26 host 学生事件');
  if (campus && campus.cond(scholar)) note('D25 学者讲学也触发了 D26 host 校园事件');
  scholar.year = 1101; scholar.month = 4; scholar.age = 31;
  tick(scholar);
  if (scholar.has('study_abroad_returned')) note('D25 学者讲学被当成 D26 留学归国（study_abroad_returned）');
  if (scholar.has('foreign_education')) note('D25 学者讲学被记成留学（foreign_education）');
  if (scholar.log.some(e => (e.text || '').includes('三年学满'))) note('D25 学者讲学用了 D26 的三年学满文案');
}

/* 8) 不新增职业：事件里 setCareer 的职业必须都在现有职业表里。 */
for (const e of [entry, homecoming].filter(Boolean)) {
  const src = (e.choices || []).map(c => String(c.r)).join('\n');
  for (const m of src.matchAll(/setCareer\(\s*'([^']+)'/g)) {
    if (!CAREERS[m[1]]) note(e.id + ' 授予了不存在的职业 ' + m[1]);
  }
}
for (const job of ['学生', '学者']) {
  if (!CAREERS[job]) note('缺少现有职业 ' + job);
}

if (problems.length) {
  console.log('✗ D26 出国留学闭环：');
  for (const p of [...new Set(problems)]) console.log(' · ' + p);
  process.exit(1);
}
console.log('✓ D26 出国留学闭环通过：16–18 岁入口 / travel.kind=study / 三年 tick 收回 + flag / host 学生事件 / 回乡与去山外');
