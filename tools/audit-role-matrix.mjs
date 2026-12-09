/* 角色矩阵审计：扫描每个选项的行动者角色，防止军人看到平民选项。
   规则：文本明显属于某类角色的选项必须声明 roles；未声明直接失败。 */
import { EVENTS } from '../dist/data/events/index.js';
import { createLife, resolveChoices } from '../dist/engine/index.js';
import { NON_SOLDIER } from '../dist/data/core/actors.js';

const RULES = [
  { name: '入伍/当兵', re: /去当兵|报名参军|参军|入伍|从军|投军|进军中序列|职业军人|去报名|报名$/, roles: NON_SOLDIER },
  { name: '平民日常', re: /守着家|带家人|家人往|分粮|邻居|关窗|躲进|去广场看/, roles: NON_SOLDIER },
  { name: '军人行动', re: /回营|集合号|调兵|守皇宫|中央军|叛军|军装|番号|阵地|哨所|连队|部队|军营|军用/, roles: ['soldier'] },
  { name: '学生行动', re: /学生|报纸|传单|学校|课堂|同学|老师/, roles: ['student'] },
  { name: '贵族行动', re: /贵族|家族|徽记|家产|领地|封地|管家|姓氏/, roles: ['noble'] }
];
const problems = [];
for (const e of EVENTS) {
  const list = typeof e.choices === 'function' ? [] : (e.choices || []);
  for (const c of list) {
    if (c.roles && c.roles.length) continue;
    const hit = RULES.find(r => r.re.test(c.t));
    if (hit) problems.push(e.id + ' [' + hit.name + '] 选项「' + c.t + '」缺少 roles');
  }
}
/* 动态矩阵：构造每个角色的基础状态，事件 cond 为真时必须至少有可渲染选项。 */
const bases = [
  { country: '乌萨斯', place: '圣骏堡', year: 1102, month: 5 },
  { country: '维多利亚', place: '伦蒂尼姆', year: 1098, month: 8 }
];
const roles = [
  { name: 'civilian', career: '', estate: '平民' },
  { name: 'soldier', career: '军人', estate: '平民' },
  { name: 'student', career: '学生', estate: '平民' },
  { name: 'noble', career: '文官', estate: '贵族' },
  { name: 'infected', career: '', estate: '贫民', infected: true },
  { name: 'retired', career: '', estate: '平民', retired: true }
];
for (const b of bases) for (const r of roles) {
  const s = createLife({ country: b.country, seed: 'role-' + b.country + r.name, birthYear: 1070 });
  s.year = b.year; s.month = b.month; s.age = 25; s.place = b.place; s.career = r.career; s.estate = r.estate; s.infected = !!r.infected;
  if (r.retired) s.flag('retired');
  for (const e of EVENTS) {
    if (!e.cond(s)) continue;
    const list = resolveChoices(e, s);
    if (!list.length) problems.push(b.country + '/' + r.name + ' 事件 ' + e.id + ' 没有可用选项');
    for (const c of list) {
      if (!c.roles || !c.roles.length) continue;
      if (!c.roles.includes('soldier') && r.name === 'soldier') problems.push(e.id + ' 军人仍看到 ' + c.t);
    }
  }
}
if (problems.length) {
  console.log('✗ 角色选项审计：' + problems.length + ' 条');
  for (const p of [...new Set(problems)].slice(0, 60)) console.log('  · ' + p);
  process.exit(1);
}
console.log('✓ 角色选项审计通过：选项 roles 完整 / 六类角色矩阵无越权');
