/* Phase B：私人跨国迁移的职业判定。 */
import { createLife } from '../dist/engine/index.js';
import { careerChainActive } from '../dist/data/career/careerChains.js';

const problems = [];
function mk(career, country = '乌萨斯') {
  const s = createLife({ country, seed: 'mig-' + country + career, birthYear: 1080 });
  s.career = career; s.careerTier = 2; s.careerCountry = country;
  s.year = 1100; s.age = 20; s.place = country === '乌萨斯' ? '圣骏堡' : '伦蒂尼姆';
  return s;
}
let s = mk('学者'); s.migrateTo('维多利亚', '伦蒂尼姆', 'town', 'test');
if (s.career !== '流民') problems.push('学者私迁未降为流民：' + s.career);
s = mk('工人'); s.migrateTo('维多利亚', '伦蒂尼姆', 'town', 'test');
if (s.career !== '工人' || s.careerCountry !== '维多利亚') problems.push('工人迁 V 未保留/更新 careerCountry');
s = mk('工人'); s.migrateTo('谢拉格', '图里卡姆', 'town', 'test');
if (s.career !== '工人' || s.careerCountry !== '谢拉格') problems.push('工人迁 K 未保留/更新 careerCountry');
s = mk('工人'); s.migrateTo('莱塔尼亚', '未知城', 'town', 'test');
if (s.career !== '流民') problems.push('目标国无工人表仍保留职业');
s = mk('整合运动'); s.migrateTo('维多利亚', '伦蒂尼姆', 'town', 'test');
if (s.career !== '流民') problems.push('特殊职业私人迁移未降级');
s = mk('整合运动'); s.migrateTo('维多利亚', '伦蒂尼姆', 'town', 'test', 'career');
if (s.career !== '整合运动') problems.push('职业迁移被误降级');
s = mk('工人');
s.migrateTo('维多利亚', '伦蒂尼姆', 'town', 'test');
s.fired.add('ursus_worker_t1');
if (careerChainActive(s)) problems.push('跨国后仍误读目标国职业链');
if (problems.length) { console.log('✗ 私人迁移职业判定'); for (const p of problems) console.log(' · ' + p); process.exit(1); }
console.log('✓ 私人迁移职业判定通过：体面降流民/可携带保留/特殊需职业迁移');
