/* 为一条回放生成「语料证据包」：只抽取与这局相关的剧情片段，供 LLM 审校。
   用法：node tools/lore-context.mjs tests/fixtures/victoria-audit-9.json [输出.md] */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { replayLife } from './replay-life.mjs';

const fixture = process.argv[2] || 'tests/fixtures/victoria-audit-9.json';
const outPath = process.argv[3] || 'docs/lore-dossier.md';
const data = JSON.parse(readFileSync(fixture, 'utf8'));
const s = replayLife(data);

const raw = JSON.parse(readFileSync('corpus/text_data.json', 'utf8'));
const zh = raw.zh_CN || raw;
const entries = Object.entries(zh);

const TERMS = [
  '爱布拉娜','拉芙希妮','韦草','苇草','深池','塔拉','纳斯尔纱','守灵人','还火','夏末节',
  '伦蒂尼姆','萨卡兹','王庭','特雷西斯','特蕾西娅','温德米尔','威灵顿','开斯特','高多汀',
  '坎伯兰','阿勒黛','维娜','亚历山德莉娜','铣痕','黛安','典范军','自救军','格拉斯哥帮',
  '整合运动','塔露拉','爱国者','乌萨斯','新乌萨斯','泽尔格勒','圣骏堡','卡托加','源石',
  '矿石病','罗德岛','谢拉格','耶拉冈德','银灰','临光','卡兹戴尔','军委会','深池'
];
const logText = s.log.map(e => e.text).join('\n');
const present = [...new Set(TERMS)].filter(t => logText.includes(t));

function clip(text, term) {
  const i = text.indexOf(term);
  if (i < 0) return text.slice(0, 260).replace(/\n+/g, ' ');
  return ('…' + text.slice(Math.max(0, i - 160), i + 260) + '…').replace(/\n+/g, ' ');
}

const dossier = [];
dossier.push('# 语料证据包：' + (s.name || '这一生'));
dossier.push('');
dossier.push('## 回放信息');
dossier.push('');
dossier.push('- seed: `' + s.seed + '`');
dossier.push('- 国家/出生年: ' + s.birthCountry + ' / ' + s.birthYear);
dossier.push('- 寿命: ' + s.age + ' 岁，终局: ' + s.careerName() + ' / ' + s.place);
dossier.push('- 战役: ' + ([...new Set(s.trace.filter(t => t.campaign).map(t => t.campaign))].join('、') || '无'));
dossier.push('');
dossier.push('## 事件链');
dossier.push('');
for (const t of s.trace) {
  dossier.push('- ' + t.year + '.' + t.month + ' [' + t.age + '岁] `' + t.eventId + '` → ' + (t.choice || '(无选择)') + '（' + t.career + ' / ' + t.place + '）');
}
dossier.push('');
dossier.push('## 相关语料片段');
dossier.push('');
dossier.push('> 只列与日志中出现的专名/事件相关的片段；引用键是 corpus/text_data.json 的键。');
dossier.push('');
for (const term of present) {
  const hits = entries.filter(([, v]) => v.includes(term)).slice(0, 2);
  if (!hits.length) continue;
  dossier.push('### ' + term);
  for (const [key, text] of hits) dossier.push('- `' + key + '`：' + clip(text, term));
  dossier.push('');
}
dossier.push('## 审校提示');
dossier.push('');
dossier.push('你是《明日方舟》剧情审校。只根据上面的事件链和语料片段判断：');
dossier.push('1. 本局是否与明确 canon 冲突；2. 是否有人物/组织 OOC；3. 是否有明显时代/地点/身份错误。');
dossier.push('每条给出：严重度（硬冲突/建议改/可保留）、年份与事件 id、判据（引用上面的语料键）、建议改法。');
dossier.push('不确定的标 uncertain，不要编造语料。不要改代码。');
writeFileSync(outPath, dossier.join('\n'), 'utf8');
console.log(JSON.stringify({ out: outPath, terms: present.length, trace: s.trace.length, chars: dossier.join('\n').length }));
