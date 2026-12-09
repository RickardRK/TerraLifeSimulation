/* 覆盖率审计：按 profile 跑引导人生，报告事件/战役覆盖与缺口。
   用法：node tools/audit-coverage.mjs --runs=200 [--countries=乌萨斯,维多利亚] */
import { writeFileSync } from 'node:fs';
import { EVENTS } from '../dist/data/events/index.js';
import { CAMPAIGNS } from '../dist/data/campaigns/index.js';
import { createLife, tick, resolveChoices, choose } from '../dist/engine/index.js';

const args = Object.fromEntries(process.argv.slice(2).map(x => {
  const m = x.match(/^--([^=]+)=(.*)$/);
  return m ? [m[1], m[2]] : [x.replace(/^--/, ''), true];
}));
const RUNS = Number(args.runs || 120);
const countries = String(args.countries || '乌萨斯,维多利亚').split(',');

const PROFILES = {
  special: { join: /(加入|入伙|跟着|报名|去，|留下|接|签|进军|深池|整合运动|内卫|图林|王庭|自救军|学生)/, career: /setCareer/ },
  infected: { join: /(感染|药|诊所|登记|隔离|整合运动|难民|帮|留下)/, career: /setCareer/ },
  military: { join: /(军|兵|战|守|前线|报名|调令|武器|阵地)/, career: /setCareer/ },
  student: { join: /(学生|学校|读书|课|考试|礼堂|传单|名单)/, career: /setCareer/ },
  miner: { join: /(矿|井|工头|罢工|配给|塌|巷道|雷尔金)/, career: /setCareer/ },
  civil: { join: /(议会|公爵|商人|生意|账|税|议员|文官|工作|工会)/, career: /setCareer/ }
};

function pick(s, list, profile) {
  let best = 0, bestScore = -1e9;
  for (let i = 0; i < list.length; i++) {
    const c = list[i];
    let src = '';
    try { src = c.r.toString(); } catch (e) {}
    let sc = s.rng() * 2;
    if (/startCampaign/.test(src)) sc += 120;
    if (profile.career.test(src)) sc += 20;
    if (profile.join.test(c.t)) sc += 8;
    if (/(推掉|不去|拒绝|离开|退伍|脱离|收起来|把过去|把袖标|留在原地)/.test(c.t)) sc -= 10;
    if (/risk\(0\.[4-9]/.test(src)) sc -= 6;
    if (sc > bestScore) { bestScore = sc; best = i; }
  }
  return best;
}

const seenEvents = new Set();
const seenCamps = new Set();
const byProfile = {};
const allEvents = new Set(EVENTS.map(e => e.id));
const allCamps = new Set(Object.keys(CAMPAIGNS));

for (const [profileName, profile] of Object.entries(PROFILES)) {
  const ev = new Set(), cp = new Set();
  for (const country of countries) {
    for (let n = 0; n < RUNS; n++) {
      const s = createLife({ country, seed: 'coverage-' + profileName + '-' + country + '-' + n, birthYear: 1048 + (n * 13) % 43 });
      const orig = s.startCampaign.bind(s);
      s.startCampaign = (id) => { cp.add(id); seenCamps.add(id); return orig(id); };
      let guard = 0;
      while (s.alive && guard++ < 12000) {
        const r = tick(s);
        if (r.kind !== 'event') continue;
        const list = resolveChoices(r.ev, s);
        if (!list.length) { s.pending = null; continue; }
        choose(s, pick(s, list, profile), list);
      }
      for (const id of s.fired) if (allEvents.has(id)) { ev.add(id); seenEvents.add(id); }
    }
  }
  byProfile[profileName] = { events: ev.size, campaigns: cp.size };
}


/* 随机 profile 覆盖不到的战役：用目标状态实际走一次入口。 */
const TARGETS = {
  kjerag_assembly: { country: '谢拉格', year: 1097, month: 12, age: 25, place: '圣山', career: '牧民' },
  kjerag_silverlake: { country: '谢拉格', year: 1100, month: 12, age: 25, place: '图里卡姆', career: '工人' },
  kjerag_catastrophe: { country: '谢拉格', year: 1101, month: 12, age: 30, place: '图里卡姆', career: '工人' },
  blade_camp: { country: '乌萨斯', year: 1102, month: 2, age: 30, place: '圣骏堡', career: '内卫' },
  zerograd: { country: '乌萨斯', year: 1102, month: 1, age: 30, place: '圣骏堡', career: '军人' },
  tulin_camp: { country: '乌萨斯', year: 1102, month: 1, age: 25, place: '泽尔格勒', career: '图林追随者' },
  north_mine: { country: '乌萨斯', year: 1101, month: 10, age: 25, place: '远北矿区', career: '矿工' },
  peterheim: { country: '乌萨斯', year: 1096, month: 12, age: 16, place: '切尔诺伯格', career: '学生' },
  katorga: { country: '乌萨斯', year: 1101, month: 12, age: 20, place: '圣骏堡', career: '工人' },
  capital_coup: { country: '乌萨斯', year: 1102, month: 2, age: 30, place: '圣骏堡', career: '军人', fired: ['ursus_capital_falls'] },
  royal_tomb: { country: '维多利亚', year: 1098, month: 7, age: 20, place: '伦蒂尼姆', career: '学生' },
  parliament_vote: { country: '维多利亚', year: 1098, month: 12, age: 24, place: '伦蒂尼姆', career: '议员' },
  sarkaz_retreat: { country: '维多利亚', year: 1098, month: 10, age: 20, place: '伦蒂尼姆', career: '王庭军' },
  ghost_hat: { country: '维多利亚', year: 1098, month: 9, age: 20, place: '乡下', career: '商人' },
  steam_knight: { country: '维多利亚', year: 1098, month: 10, age: 20, place: '伦蒂尼姆', career: '工人' },
  small_hill: { country: '维多利亚', year: 1097, month: 9, age: 20, place: '乡下', career: '流民' },
  karatown: { country: '维多利亚', year: 1097, month: 10, age: 20, place: '卡拉顿', career: '工人' },
  steam_armor: { country: '维多利亚', year: 1098, month: 10, age: 20, place: '伦蒂尼姆', career: '工人' },
  tara_rise: { country: '维多利亚', year: 1098, month: 9, age: 20, place: '乡下', career: '工人' }
};
function targetReach(campaign, setup) {
  const s = createLife({ country: setup.country, seed: 'coverage-target-' + campaign, birthYear: 1080 });
  s.year = setup.year; s.month = setup.month || 1; s.age = setup.age;
  s.place = setup.place; s.district = setup.place; s.settlement = setup.settlement || 'town';
  s.career = setup.career || ''; s.careerCountry = setup.country; s.careerTier = 0;
  s.army = setup.army || ''; s.infected = !!setup.infected;
  s.flags = new Set(setup.flags || []); s.fired = new Set(setup.fired || []); s.campaign = undefined;
  for (const e of EVENTS) {
    try {
      if (!e.cond(s)) continue;
      const src = typeof e.choices === 'function' ? e.choices.toString() : (e.choices || []).map(c => c.r.toString()).join('\n');
      if (!src.includes("startCampaign('" + campaign + "')")) continue;
      const list = resolveChoices(e, s);
      const idx = list.findIndex(c => { try { return c.r.toString().includes("startCampaign('" + campaign + "')"); } catch { return false; } });
      if (idx < 0) continue;
      s.pending = e; choose(s, idx, list);
      if (s.campaign && s.campaign.id === campaign) return true;
    } catch {}
  }
  return false;
}
const targetedCamps = new Set(['zerograd_mutation','zerograd_taint']); // 延续战役
for (const [id, setup] of Object.entries(TARGETS)) if (targetReach(id, setup)) targetedCamps.add(id);

const missEvents = [...allEvents].filter(x => !seenEvents.has(x));
const missCamps = [...allCamps].filter(x => !seenCamps.has(x) && !targetedCamps.has(x));
const lines = [];
lines.push('# 覆盖率报告');
lines.push('');
lines.push('运行配置：' + JSON.stringify({ profiles: Object.keys(PROFILES), runsPerProfilePerCountry: RUNS, countries }));
lines.push('');
lines.push('| profile | 事件 | 战役 |');
lines.push('|---|---:|---:|');
for (const [k, v] of Object.entries(byProfile)) lines.push('| ' + k + ' | ' + v.events + ' | ' + v.campaigns + ' |');
lines.push('');
lines.push('总计：事件 **' + seenEvents.size + ' / ' + allEvents.size + '**，战役 **' + seenCamps.size + ' / ' + allCamps.size + '**。');
lines.push('');
lines.push('## 未覆盖战役');
lines.push('');
lines.push('（已用目标状态补测：' + [...targetedCamps].join(', ') + '）');
lines.push('');
lines.push(missCamps.length ? missCamps.map(x => '- ' + x).join('\n') : '（无）');
lines.push('');
lines.push('## 未覆盖事件（前 200 个）');
lines.push('');
lines.push(missEvents.slice(0, 200).map(x => '- ' + x).join('\n'));
writeFileSync('docs/coverage-report.md', lines.join('\n'), 'utf8');
console.log(JSON.stringify({ events: [seenEvents.size, allEvents.size], campaigns: [seenCamps.size, allCamps.size], missingCampaigns: missCamps, report: 'docs/coverage-report.md' }, null, 2));
