/* 文本核查：把我们写的事件/战役正文，逐词拿去剧情语料里对照。
   语料：corpus/text_data.json（ArknightsSearch 导出，zh_CN）
   用法：node tools/audit-text.mjs [--top N] */
import { readFileSync, existsSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join, dirname } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const FILE = join(ROOT, 'corpus', 'text_data.json');
if (!existsSync(FILE)) {
  console.log('缺少 corpus/text_data.json，先运行 tools/fetch-corpus.ps1');
  process.exit(0);
}
const raw = readFileSync(FILE, 'utf8');
const corpus = JSON.parse(raw.charCodeAt(0) === 0xFEFF ? raw.slice(1) : raw).zh_CN;
const corpusAll = Object.values(corpus).join('\n');

const { EVENTS } = await import('../dist/data/events/index.js');
const { CAMPAIGNS } = await import('../dist/data/campaigns/index.js');

/* 收集我们的正文 */
const corpusOurs = [];
for (const e of EVENTS) {
  if (typeof e.text === 'function') continue;
  corpusOurs.push({ id: e.id, text: String(e.text) });
  if (Array.isArray(e.choices)) for (const c of e.choices) {
    const r = c.r.toString();
    const m = r.match(/return\s+['"]([^'"]{4,})['"]/);
    if (m) corpusOurs.push({ id: e.id + '#' + c.t, text: m[1] });
  }
}
for (const [id, c] of Object.entries(CAMPAIGNS)) {
  for (const st of c.stages) {
    corpusOurs.push({ id: 'camp:' + id, text: st.text });
    for (const ch of st.choices) {
      const m = ch.r.toString().match(/return\s+['"]([^'"]{4,})['"]/);
      if (m) corpusOurs.push({ id: 'camp:' + id + '#' + ch.t, text: m[1] });
    }
  }
}

/* 出现在我们正文里、却不在语料里的 3–6 字词（疑似自造专名） */
const STOP = /^(你们|我们|他们|一个|这个|那个|什么|自己|已经|现在|时候|地方|事情|东西|可能|应该|没有|就是|还是|这么|那么|一样|一直|之后|之前|以后|以前|因为|所以|但是|如果|虽然|然后|起来|出来|下来|进来|回来|过去|过来|上去|下去|一边|一边|放在|站在|坐在|躺在|看着|听着|说着|想着|走到|跑到|回到|来到|拿到|送到|带到|等到|得到|觉得|记得|认得|知道|明白|清楚|声音|地方|街上|家里|手里|身上|心里|眼里|门口|桌上|墙上|地上|路上|窗外|门外|屋里|房里|楼下|楼上|街上|镇上|城里|村里)$/;
const seen = new Map();
for (const { id, text } of corpusOurs) {
  for (const m of text.matchAll(/[\u4e00-\u9fa5]{2,6}/g)) {
    const w = m[0];
    if (w.length < 2 || STOP.test(w)) continue;
    if (corpusAll.includes(w)) continue;
    if (!seen.has(w)) seen.set(w, new Set());
    seen.get(w).add(id);
  }
}
const suspects = [...seen.entries()]
  .filter(([w]) => w.length >= 2)
  .sort((a, b) => b[0].length - a[0].length || b[1].size - a[1].size)
  .slice(0, 80);

console.log('=== 疑似自造词（不在剧情语料中） ===');
for (const [w, ids] of suspects) console.log(`${w.padEnd(6)} ${[...ids].slice(0, 3).join(' / ')}`);

/* 专名核对清单 */
const MUST = [
  '伦蒂尼姆','小丘郡','开斯特','高多汀','温德米尔','威灵顿','卡文迪许','坎伯兰','斯塔福德',
  '深池','自救军','费斯特','洛洛','塔拉','廷盖','萨卡兹','特雷西斯','碎片大厦',
  '卡托加','伊戈尔','索尼娅','伯塔尼','安娜','真理','烈夏','圣愚','叶莉莎','沃尔金娜','特辖局',
  '泽尔格勒','纳杰日达','图林','米拉娜','雷尔金','塔露拉','石墙','燃料工厂','怪病','瑭雅'
];
let ok = 0;
const missing = [];
for (const n of MUST) {
  if (corpusAll.includes(n)) ok++;
  else missing.push(n);
}
console.log(`\n=== 专名核对：${ok}/${MUST.length} 命中 ===`);
if (missing.length) console.log('未命中：' + missing.join('、'));

/* 报告 */
const lines = [];
lines.push('# 文本核查报告', '');
lines.push(`- 事件 ${EVENTS.length} 条，战役 ${Object.keys(CAMPAIGNS).length} 场`);
lines.push(`- 专名核对：${ok}/${MUST.length} 命中`);
if (missing.length) lines.push(`- 未命中：${missing.join('、')}`);
lines.push('', '## 疑似自造词（不在剧情语料中）', '');
for (const [w, ids] of suspects) lines.push(`- \`${w}\` — ${[...ids].slice(0, 3).join(' / ')}`);
writeFileSync(join(ROOT, 'audit-report.md'), lines.join('\n'), 'utf8');
console.log('\n报告写入 audit-report.md');
