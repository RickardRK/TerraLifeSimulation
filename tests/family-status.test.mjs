/* D5：跨国迁移默认暂挂家族名分，回原籍恢复。 */
import { createLife } from '../dist/engine/index.js';
const problems = [];
let s = createLife({ country: '谢拉格', seed: 'family-mig', birthYear: 1080 });
s.family = '布朗陶'; s.estate = '贵族'; s.familyStatus = 'retained'; s.place = '布朗陶领地'; s.year = 1090;
s.migrateTo('维多利亚', '伦蒂尼姆', 'town', 'test');
if (s.familyStatus !== 'suspended') problems.push('离国后家族名分未暂挂：' + s.familyStatus);
s.migrateTo('谢拉格', '布朗陶领地', 'wild', 'test');
if (s.familyStatus !== 'retained') problems.push('回国后家族名分未恢复：' + s.familyStatus);
s = createLife({ country: '谢拉格', seed: 'family-renounce', birthYear: 1080 });
s.family = '布朗陶'; s.estate = '贵族'; s.familyStatus = 'retained'; s.place = '布朗陶领地'; s.year = 1090;
s.renounceFamily('test');
s.migrateTo('维多利亚', '伦蒂尼姆', 'town', 'test');
if (s.familyStatus !== 'renounced') problems.push('放弃家族后被迁移改回：' + s.familyStatus);
s.migrateTo('谢拉格', '布朗陶领地', 'wild', 'test');
if (s.familyStatus !== 'renounced') problems.push('放弃家族后回国自动恢复');
if (problems.length) { console.log('✗ 家族状态'); for (const p of problems) console.log(' · ' + p); process.exit(1); }
console.log('✓ 家族状态通过：离国暂挂/回国恢复/放弃不恢复');
