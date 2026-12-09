/* 特殊职业一览：晋升链、入口事件、能触发的阵营事件、能进的战役。
   用法：node tools/dump-special.mjs → docs/特殊职业.md */
import { readFileSync, readdirSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { EVENTS } from '../dist/data/events/index.js';
import { CAREERS } from '../dist/data/career/careers.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SPECIAL = ['整合运动', '自救军', '深池', '学生', '内卫', '图林追随者', '起义矿工', '希尔达追随者'];

const lines = [];
lines.push('# 特殊职业一览');
lines.push('');
lines.push('> 自动生成：`node tools/dump-special.mjs`');
lines.push('');

const src = Object.fromEntries(SPECIAL.map(c => [c, { join: [], events: [], camps: new Set() }]));

const FACTION_EVENT = /^(reunion_|tulin_|tara_|deep_pool|hilda_|miner_|student_|blade_|vic_selfsave|vic_sarkaz|dead_mire|fire_return|tara_nasrsha)/;
const PERSONAL_OK = new Set(['body_breakdown','payday_feast','witness_death','med_cost','old_body','friend_death','infected_checkup','infected_jobless','infected_sweep']);

for (const e of EVENTS) {
  const cond = String(e.cond);
  const choiceSrc = Array.isArray(e.choices) ? e.choices.map(c => String(c.r)).join(' ') : String(e.choices);
  for (const c of SPECIAL) {
    /* 只认正面限定：career==='X' 或 ['X',…].includes(s.career) */
    const eqMentions = new RegExp("s\\.career\\s*===\\s*'" + c + "'").test(cond);
    const incRe = new RegExp("\\[[^\\]]*'" + c + "'[^\\]]*\\]\\s*\\.includes\\(s\\.career\\)");
    const incMatch = cond.match(incRe);
    const incMentions = !!incMatch && !cond.slice(Math.max(0, cond.indexOf(incMatch[0]) - 2), cond.indexOf(incMatch[0])).includes('!');
    const hm = cond.match(new RegExp("careerIn\\(\\s*\\[[^\\]]*'" + c + "'[^\\]]*\\]"));
    const helperMentions = !!hm && !cond.slice(Math.max(0, cond.indexOf(hm[0]) - 3), cond.indexOf(hm[0])).includes('!');
    const mentions = eqMentions || incMentions || helperMentions;
    const sets = choiceSrc.includes("setCareer('" + c + "'");
    if (sets) src[c].join.push(e.id);
    /* 实际能刷到的事件：阵营前缀或少数个人事件 */
    if (mentions && (FACTION_EVENT.test(e.id) || PERSONAL_OK.has(e.id))) src[c].events.push(e.id);
    for (const m of choiceSrc.matchAll(/startCampaign\('([^']+)'/g)) if (mentions || sets) src[c].camps.add(m[1]);
  }
}

for (const c of SPECIAL) {
  const info = CAREERS[c] || {};
  lines.push('## ' + c);
  lines.push('');
  lines.push('| 项 | 内容 |');
  lines.push('|---|---|');
  lines.push('| 档位 | ' + (info.stages || []).join(' → ') + ' |');
  lines.push('| 无级别 | ' + (info.flat ? '是（永不晋升）' : '否') + ' |');
  lines.push('| 晋升年限 | ' + (info.flat ? '—' : ['4 年', '8 年', '12 年'].join(' / ')) + '（特殊职业按 4×档位 年） |');
  lines.push('| 入伙事件 | ' + (src[c].join.map(x => '`' + x + '`').join('、') || '—') + ' |');
  lines.push('| 阵营事件 | ' + (src[c].events.map(x => '`' + x + '`').join('、') || '—') + ' |');
  lines.push('| 能进的战役 | ' + ([...src[c].camps].map(x => '`' + x + '`').join('、') || '—') + ' |');
  lines.push('');
}

mkdirSync(join(ROOT, 'docs'), { recursive: true });
writeFileSync(join(ROOT, 'docs', '特殊职业.md'), lines.join('\n'), 'utf8');
console.log('已生成 docs/特殊职业.md');
for (const c of SPECIAL) {
  console.log(c, '｜入伙', src[c].join.length, '｜事件', src[c].events.length, '｜战役', [...src[c].camps].join(',') || '无');
}
