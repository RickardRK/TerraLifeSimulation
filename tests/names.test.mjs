/* 乌萨斯/北地女名：姓氏应使用 -娃/-诺娃 等女性形式，不应直接套男性 -夫。 */
import { makeName, makeNameInfo, formatNameInfo, makeCustomNameInfo, inferNameInfo, createLife } from '../dist/engine/state.js';
import { placesAt } from '../dist/data/world/misc.js';
import { tagsOf } from '../dist/data/world/cityProfile.js';

const problems = [];
for (let i = 0; i < 500; i++) {
  const female = makeName(() => i / 500, 'north', '女');
  if (!/[娃娅]$/.test(female.split('·')[1] || '')) problems.push('女性姓氏不是女性形式：' + female);
  const male = makeName(() => i / 500, 'north', '男');
  if (/[娃娅]$/.test(male.split('·')[1] || '')) problems.push('男性姓氏用了女性形式：' + male);
}
if (problems.length) {
  console.log('✗ 人名回归：');
  for (const p of [...new Set(problems)].slice(0, 10)) console.log('  · ' + p);
  process.exit(1);
}
/* 卡西米尔：地理/城邦表 + 波兰/东欧名字池。 */
const kzPlaces = placesAt('卡西米尔', 1098);
for (const p of ['卡瓦莱利亚基', '茨沃涅克', '滴水村']) {
  if (!kzPlaces.includes(p)) problems.push('卡西米尔缺少地点：' + p);
}
if (!tagsOf('卡瓦莱利亚基').includes('trade') || !tagsOf('滴水村').includes('frontier')) {
  problems.push('卡西米尔地点标签没有接上 cityProfile');
}
const kzFemale = makeName(() => 0.15, 'kazimierz', '女');
const kzMale = makeName(() => 0.15, 'kazimierz', '男');
if (!kzFemale.includes('·') || !kzMale.includes('·')) problems.push('卡西米尔名字池没有生成姓名');
if (kzFemale === kzMale) problems.push('卡西米尔男女名字没有区分');
const kzFemaleSurname = kzFemale.split('·')[1] || '';
if (/(斯基|茨基|dzki)$/.test(kzFemaleSurname)) problems.push('卡西米尔女性使用了男性姓氏形式：' + kzFemale);

if (problems.length) {
  console.log('✗ 人名/地理回归：');
  for (const p of [...new Set(problems)].slice(0, 10)) console.log('  · ' + p);
  process.exit(1);
}
/* 结构化姓名：north 贵族三节、custom 单段、旧名兜底。 */
const structured = makeNameInfo(() => 0.15, 'north', '女', true);
if (structured.format !== 'patronymic' || !structured.patronymic || structured.style !== 'north') problems.push('north 贵族 nameInfo 结构错误');
if (formatNameInfo(structured) !== makeName(() => 0.15, 'north', '女', true)) problems.push('formatNameInfo 与 makeName 输出不一致');
const customInfo = makeCustomNameInfo('张三', 'north');
if (customInfo.format !== 'custom' || customInfo.given !== '张三' || customInfo.surname !== '') problems.push('custom nameInfo 结构错误');
const sampleNoble = makeName(() => 0.15, 'north', '女', true);
const inferred = inferNameInfo(sampleNoble, 'north');
if (inferred.format !== 'patronymic' || inferred.surname !== sampleNoble.split('·').pop()) problems.push('旧名兜底 nameInfo 错误');
const nobleLife = createLife({ country: '乌萨斯', seed: 'noble-11' });
if (!nobleLife.nameInfo) problems.push('createLife 没有写入 nameInfo');
else if (formatNameInfo(nobleLife.nameInfo) !== nobleLife.name) problems.push('createLife nameInfo 与展示名不一致');

/* 乌萨斯高阶人物：三节姓名（名·父称·姓）。 */
const nobleName = makeName(() => 0.15, 'north', '女', true);
const nobleParts = nobleName.split('·');
if (nobleParts.length !== 3) problems.push('乌萨斯贵族没有生成名·父称·姓：' + nobleName);
if (nobleParts.length === 3 && !/(夫娜|耶夫娜|洛夫娜|莫夫娜)$/.test(nobleParts[1])) problems.push('乌萨斯女性父称形式异常：' + nobleName);
if (makeName(() => 0.15, 'north', '女').split('·').length !== 2) problems.push('普通乌萨斯姓名不应强制三节');

if (problems.length) {
  console.log('✗ 人名/地理回归：');
  for (const p of [...new Set(problems)].slice(0, 10)) console.log('  · ' + p);
  process.exit(1);
}
console.log('✓ 人名/地理回归通过：北地姓氏形式 / 乌萨斯贵族父称 / 卡西米尔地点与波兰名字池');
