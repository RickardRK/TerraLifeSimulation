/* 生成剧情摘要：只抓场景头、关键行、出场角色，便于人工扫读。
   用法：node tools/story-digest.mjs */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(readFileSync(join(ROOT, 'corpus/text_data.json'), 'utf8')).zh_CN;

const CHAPTERS = [
  ['9 风暴瞭望', /^obt\/main\/level_main_09-/],
  ['10 破碎日冕', /^obt\/main\/level_main_10-/],
  ['12 惊霆无声', /^obt\/main\/level_main_12-/],
  ['13 恶兆湍流', /^obt\/main\/level_main_13-/],
  ['14 慈悲灯塔', /^obt\/main\/level_main_14-/],
  ['16 反常光谱', /^obt\/main\/level_main_16-/],
  ['17 相变临界', /^obt\/main\/level_main_17-/],
];

const KEY = /泽尔格勒|塔露拉|九|希尔达|撤离|炮击|集团军|整合运动|自救军|王庭|罗德岛|感染者|矿工/;
const DATE = /\d{4}\s*年\s*\d{1,2}\s*月\s*\d{1,2}\s*日|\d{1,2}:\d{2}/;

const out = ['# 剧情摘要：维多利亚与泽尔格勒', '', '> 自动生成：`node tools/story-digest.mjs`。只摘场景头与关键行，正文请看原文件。', ''];

for (const [name, re] of CHAPTERS) {
  const keys = Object.keys(data).filter(k => re.test(k)).sort();
  out.push(`## ${name}`, '');
  if (!keys.length) { out.push('（语料中没有这一章）', ''); continue; }
  out.push(`共 ${keys.length} 个剧情文件。`, '');
  for (const k of keys) {
    const body = data[k];
    const lines = body.split('\n').map(x => x.trim()).filter(Boolean);
    /* 场景头：含日期/时刻的行，或短的「地点」行 */
    const scenes = lines.filter(l => DATE.test(l) || (l.length <= 24 && /[，、]/.test(l) && /(区|城|林|楼|街|港|营地|广场|会议)/.test(l))).slice(0, 6);
    const keys2 = lines.filter(l => KEY.test(l) && l.length >= 12).slice(0, 8);
    out.push(`### ${k.replace(/^obt\/main\//, '')}（${lines.length} 行）`);
    if (scenes.length) { out.push('', '场景：'); scenes.forEach(s => out.push('- ' + s.slice(0, 60))); }
    if (keys2.length) { out.push('', '关键行：'); keys2.forEach(s => out.push('- ' + s.slice(0, 80))); }
    out.push('');
  }
}

mkdirSync(join(ROOT, 'docs'), { recursive: true });
writeFileSync(join(ROOT, 'docs/剧情摘要-维多利亚与泽尔格勒.md'), out.join('\n'), 'utf8');
console.log('已生成 docs/剧情摘要-维多利亚与泽尔格勒.md，行数', out.length);
