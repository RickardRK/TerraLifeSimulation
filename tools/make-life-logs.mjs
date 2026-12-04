/* 生成审阅用人生日志：覆盖乌萨斯/维多利亚的职业、战役、视角与事件。
   这是定向接续样本，不是从出生自然跑；meta.notes 会标注。 */
import fs from 'node:fs';
import { createLife, tick, resolveChoices, choose, makeEnding } from '../dist/engine/index.js';
import { CAMPAIGNS } from '../dist/data/campaigns/index.js';

const SCENARIOS = [
  ['ursus-noble-1101','乌萨斯',1101,1,30,'圣骏堡','文官','贵族','',[],false],
  ['ursus-student-1101','乌萨斯',1101,1,20,'圣骏堡','学生','平民','',[],false],
  ['ursus-worker-1101','乌萨斯',1101,1,25,'圣骏堡','工人','平民','',[],false],
  ['ursus-miner-1097','乌萨斯',1097,6,24,'远北矿区','矿工','贫民','',[],false],
  ['ursus-soldier-7-1101','乌萨斯',1101,1,25,'圣骏堡','军人','平民','第七集团军',[],false],
  ['ursus-soldier-1-1101','乌萨斯',1101,1,25,'圣骏堡','军人','平民','第一集团军',[],false],
  ['ursus-soldier-4-1101','乌萨斯',1101,6,25,'圣骏堡','军人','平民','第四集团军',[],false],
  ['ursus-infected-1101','乌萨斯',1101,1,24,'圣骏堡','流民','贫民','',[],true],
  ['ursus-merchant-1098','乌萨斯',1098,1,28,'圣骏堡','商人','平民','',[],false],
  ['ursus-scholar-1097','乌萨斯',1097,1,26,'圣骏堡','学者','平民','',[],false],
  ['ursus-reunion-1099','乌萨斯',1099,1,25,'乌卡边境','整合运动','贫民','',['reunion','talulah'],false],
  ['ursus-tulin-1102','乌萨斯',1102,1,22,'泽尔格勒','图林追随者','贫民','',['tulin'],false],
  ['ursus-miner-strike-1101','乌萨斯',1101,1,26,'远北矿区','起义矿工','贫民','',['strike'],false],
  ['vic-noble-1098','维多利亚',1098,1,28,'伦蒂尼姆','文官','贵族','',[],false],
  ['vic-student-1098','维多利亚',1098,1,20,'伦蒂尼姆','学生','平民','',[],false],
  ['vic-worker-1097','维多利亚',1097,1,23,'小丘郡','工人','平民','',[],false],
  ['vic-soldier-1097','维多利亚',1097,7,25,'伦蒂尼姆','军人','平民','',[],false],
  ['vic-merchant-1098','维多利亚',1098,1,30,'伦蒂尼姆','商人','平民','',[],false],
  ['vic-infected-1098','维多利亚',1098,1,24,'伦蒂尼姆','流民','贫民','',[],true],
  ['vic-scholar-1098','维多利亚',1098,1,26,'伦蒂尼姆','学者','平民','',[],false],
  ['vic-deep-1098','维多利亚',1098,1,24,'小丘郡','深池','贫民','',[],false],
  ['vic-selfsave-1098','维多利亚',1098,1,24,'伦蒂尼姆','自救军','贫民','',[],false],
  ['vic-tara-1098','维多利亚',1098,1,26,'小丘郡','流民','平民','',[],false],
  ['ursus-border-1101','乌萨斯',1101,10,31,'乡下','矿工','贫民','',[],false]
];

const SAFE = (c) => {
  const src = (()=>{try{return c.r.toString();}catch(e){return '';}})();
  let sc = Math.random() * 2;
  if (/startCampaign/.test(src)) sc += 30;
  if (/setCareer/.test(src)) sc += 10;
  if (/s\.die\(/.test(src)) sc -= 40;
  if (/risk\(0\.[4-9]/.test(src)) sc -= 12;
  if (/risk\(0\.[1-3]/.test(src)) sc -= 2;
  if (/离开|逃走|躲|回家|留下/.test(c.t)) sc -= 1;
  return sc;
};

const outDir = 'docs/review-logs-2';
fs.mkdirSync(outDir, { recursive: true });
const manifest = [];
const events = new Set(), campaigns = new Set(), careers = new Set();
for (const [name,country,startYear,startMonth,age,place,career,estate,army,flags,infected] of SCENARIOS) {
  const s = createLife({ country, seed: 'review2-' + name, birthYear: startYear - age });
  s.year = startYear; s.month = startMonth; s.age = startYear - (startYear - age);
  s.place = place; s.district = place;
  s.estate = estate;
  if (career) { s.setCareer(career, 0); s.careerSince = startYear; }
  if (army) s.army = army;
  for (const f of flags) s.flag(f);
  if (infected) s.infected = true;
  s.careerCountry = country;
  s.stats.vit = Math.max(s.stats.vit, 45);
  s.stats.will = Math.max(s.stats.will, 45);
  const picks = [];
  let guard = 0;
  while (s.alive && s.year <= 1104 && guard++ < 12000) {
    const r = tick(s);
    if (r.kind !== 'event') continue;
    const list = resolveChoices(r.ev, s);
    if (!list.length) { s.pending = null; continue; }
    let idx = 0, best = -1e9;
    for (let i=0;i<list.length;i++) { const sc2=SAFE(list[i]); if (sc2>best){best=sc2;idx=i;} }
    picks.push({ id:r.ev.id, choice:list[idx].t, offered:list.map(c=>c.t) });
    choose(s, idx, list);
  }
  if (s.alive) s.die('审阅样本结束');
  const ending = makeEnding(s);
  for (const tr of s.trace) { events.add(tr.eventId); if (tr.campaign) campaigns.add(tr.campaign); careers.add(tr.career || '无业'); }
  const payload = {
    meta: { name, seed:s.seed, country, birthYear:s.birthYear, startYear, startMonth, age, career, army, estate, place, infected, notes:'定向接续样本：状态在 startYear 被预置，出生到接续点之间没有个人事件。' },
    final: { alive:s.alive, career:s.career, army:s.army, estate:s.estate, place:s.place, infection:s.infection, ending:ending.title, year:s.year, month:s.month },
    picks, trace:s.trace, log:s.log
  };
  fs.writeFileSync(outDir + '/' + name + '.json', JSON.stringify(payload, null, 2));
  manifest.push({ file:name+'.json', meta:payload.meta, final:payload.final, picks:picks.length, log:s.log.length });
}
const allCampaigns = Object.keys(CAMPAIGNS);
const missing = allCampaigns.filter(c => !campaigns.has(c));
fs.writeFileSync(outDir + '/manifest.json', JSON.stringify({ lives:manifest, coverage:{ careers:[...careers].sort(), campaigns:[...campaigns].sort(), missingCampaigns:missing, events:events.size } }, null, 2));
console.log(JSON.stringify({ lives:manifest.length, careers:[...careers].sort(), campaigns:[...campaigns].sort(), missingCampaigns:missing, events:events.size }, null, 2));
