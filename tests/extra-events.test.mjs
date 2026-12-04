/* 城市/移动城市天灾选项 + 毕业衔接 + 不幸惩罚事件。 */
import { EVENTS } from '../dist/data/events/index.js';
import { createLife, resolveChoices, choose } from '../dist/engine/index.js';

const problems = [];
const ev = id => EVENTS.find(e => e.id === id);
const textOf = (e, s) => typeof e.text === 'function' ? e.text(s) : e.text;

const cat = ev('catastrophe');
if (!cat) problems.push('缺少 catastrophe');
else {
  const base = createLife({ country: '乌萨斯', seed: 'cat-context', birthYear: 1050 });
  const mobile = { ...base, place: '某座移动城市', settlement: 'mobile', danger: () => 5 };
  const city = { ...base, place: '圣骏堡', settlement: 'town', danger: () => 5 };
  const rural = { ...base, place: '乡下', settlement: 'wild', danger: () => 5 };
  const mobileChoices = resolveChoices(cat, mobile);
  const cityChoices = resolveChoices(cat, city);
  if (!mobileChoices.some(c => c.t.includes('跟着城市转移'))) problems.push('移动城市天灾缺少跟着城市转移');
  if (mobileChoices.some(c => c.t.includes('往城外跑'))) problems.push('移动城市仍出现往城外跑');
  if (!cityChoices.some(c => c.t.includes('往城外跑'))) problems.push('固定城市天灾缺少往城外跑');
  if (/低鸣/.test(textOf(cat, city))) problems.push('固定城市仍用乡野天灾文案');
}

const grad = ev('scholar_graduation');
if (!grad) problems.push('缺少 scholar_graduation');
else {
  const s = createLife({ country: '乌萨斯', seed: 'grad-test', birthYear: 1060 });
  s.career = '学者'; s.careerCountry = '乌萨斯'; s.careerTier = 0; s.year = 1080; s.age = 20;
  if (!grad.cond(s)) problems.push('学者无法触发毕业事件');
  const list = resolveChoices(grad, s);
  if (!list.some(c => c.t.includes('商行'))) problems.push('毕业事件缺少去商行');
  const idx = list.findIndex(c => c.t.includes('商行'));
  s.pending = grad;
  choose(s, idx, list);
  if (s.career !== '商人') problems.push('毕业去商行后职业不是商人');
}

/* 不幸/好运事件改成自动播报：不应再有 choices，必须能直接结算。 */
for (const id of ['bad_work_accident','bad_rent','bad_debt','bad_theft','good_inheritance','good_contract','good_harvest','good_mentor']) {
  const e = ev(id);
  if (!e) { problems.push('缺少 ' + id); continue; }
  if (typeof e.auto !== 'function') problems.push(id + ' 没有 auto 效果');
  if (Array.isArray(e.choices) && e.choices.length) problems.push(id + ' 仍在弹选项');
  const s = createLife({ country: '乌萨斯', seed: 'auto-' + id, birthYear: 1060 });
  s.age = 25; s.year = 1085; s.place = '圣骏堡'; s.career = '工人'; s.estate = '平民';
  s.stats.wealth = 5; s.stats.vit = 30; s.stats.will = 30; s.stats.know = 50;
  if (e.auto) e.auto(s);
}

/* 自动事件适用性：军人/商人/学者都能摔，但文案要对得上；收成不归矿工。 */
{
  const acc = ev('bad_work_accident');
  for (const career of ['军人','商人','学者']) {
    const s = createLife({ country: '乌萨斯', seed: 'acc-' + career, birthYear: 1060 });
    s.age = 25; s.year = 1085; s.place = '圣骏堡'; s.career = career;
    if (!acc || !acc.cond(s)) problems.push('bad_work_accident 不适用于 ' + career);
  }
  const s = createLife({ country: '乌萨斯', seed: 'acc-text', birthYear: 1060 });
  s.age = 25; s.year = 1085; s.place = '圣骏堡'; s.career = '商人';
  if (acc && !/验货|木梯/.test(textOf(acc, s))) problems.push('商人事故文案仍是架子');
  const miner = createLife({ country: '乌萨斯', seed: 'harvest-miner', birthYear: 1060 });
  miner.age = 25; miner.year = 1085; miner.place = '远北矿区'; miner.career = '矿工';
  const harvest = ev('good_harvest');
  if (harvest && harvest.cond(miner)) problems.push('矿工仍能触发丰收事件');
}

if (problems.length) {
  console.log('✗ 事件丰富度回归：');
  for (const p of problems) console.log('  · ' + p);
  process.exit(1);
}
console.log('✓ 事件丰富度回归通过：移动城市天灾 / 固定城市天灾 / 毕业转职 / 四项不幸事件');
