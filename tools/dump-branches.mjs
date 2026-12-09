/* 导出「战役视角分支 + 特殊职业链路」的可读清单，方便人工挑不合理之处。
   用法：node tools/dump-branches.mjs  → 生成 docs/分支链路.md */
import { readFileSync, readdirSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
import { CAMPAIGNS } from '../dist/data/campaigns/index.js';
import { CAREERS } from '../dist/data/career/careers.js';
import { perspectiveOf } from '../dist/data/career/perspective.js';
import { EVENTS } from '../dist/data/events/index.js';
import { STAGE_EXTRAS } from '../dist/data/world/stageExtras.js';

const SPECIAL = ['整合运动', '自救军', '深池', '学生', '内卫', '图林追随者', '起义矿工'];
const PERSP_CN = { combat: '战斗', labor: '体力', mind: '文职', trade: '行商', margin: '边缘' };

/* 从源码里收集「被读取过的 flag」：s.has('x') / s.flag('x') 不算读取 */
const allSrc = readdirSync(join(ROOT, 'src'), { recursive: true })
  .filter(f => String(f).endsWith('.ts'))
  .map(f => readFileSync(join(ROOT, 'src', String(f)), 'utf8')).join('\n');
const READ_FLAGS = new Set([...allSrc.matchAll(/s\.has\('([^']+)'\)/g)].map(m => m[1]));
const fx = (fn) => {
  const src = String(fn);
  const flags = [...src.matchAll(/flag\('([^']+)'/g)].map(m => m[1]);
  const stats = [...src.matchAll(/add\(\{([^}]*)\}/g)].map(m => m[1].trim());
  return { flags, stats };
};

/* ── 1) 从源码里把「事件 → 战役」的接线找出来 ── */
const evDir = join(ROOT, 'src/data/events');
const sources = readdirSync(evDir, { recursive: true }).filter(f => String(f).endsWith('.ts'))
  .map(f => ({ file: f, text: readFileSync(join(evDir, f), 'utf8') }));

const links = []; // { event, careers:[], starts:[], text }
for (const { file, text } of sources) {
  const idx = [...text.matchAll(/id:\s*'([^']+)'/g)];
  for (let i = 0; i < idx.length; i++) {
    const id = idx[i][1];
    const start = idx[i].index;
    const end = i + 1 < idx.length ? idx[i + 1].index : text.length;
    const block = text.slice(start, end);
    const cond = (block.match(/cond:\s*s =>([\s\S]*?),?\n\s*(text|choices):/) || [])[1] || '';
    /* 只认「正面限定」：career==='X' 或 ['X',…].includes(s.career)；排除 ![…] 这种互斥写法 */
    const careers = SPECIAL.filter(c => {
      const q = "'" + c + "'";
      const eq = new RegExp("s\\.career\\s*===\\s*" + q).test(cond);
      let inc = false;
      const m = cond.match(new RegExp("\\[[^\\]]*" + q + "[^\\]]*\\]\\s*\\.includes\\(s\\.career\\)"));
      if (m) {
        const at = cond.indexOf(m[0]);
        const before = cond.slice(Math.max(0, at - 3), at);
        inc = !before.includes('!');
      }
      const hm = cond.match(new RegExp("careerIn\\(\\s*\\[[^\\]]*" + q + "[^\\]]*\\]"));
      let helper = false;
      if (hm) { const at = cond.indexOf(hm[0]); helper = !cond.slice(Math.max(0, at - 3), at).includes('!'); }
      return eq || inc || helper;
    });
    /* 通过 setCareer('X') 入伙的事件也算该职业的入口 */
    const joined = [...block.matchAll(/setCareer\('([^']+)'/g)].map(m => m[1]).filter(x => SPECIAL.includes(x));
    for (const j of joined) if (!careers.includes(j)) careers.push(j);
    const starts = [...block.matchAll(/startCampaign\('([^']+)'\)/g)].map(m => m[1]);
    if (careers.length || starts.length) {
      links.push({ event: id, file, careers, starts: [...new Set(starts)] });
    }
  }
}

/* ── 2) 生成 markdown ── */
const out = [];
out.push('# 分支链路总览');
out.push('');
out.push('> 自动生成：`node tools/dump-branches.mjs`。用于人工检查「选项与该职业是否相符」。');
out.push('');

out.push('## 一、特殊职业链路');
out.push('');
out.push('| 职业 | 入口事件（按职业限定） | 能进哪些战役 |');
out.push('|---|---|---|');
for (const c of SPECIAL) {
  const mine = links.filter(l => l.careers.includes(c));
  const evs = mine.map(l => '`' + l.event + '`').join('、') || '（没有只限该职业的事件）';
  const camps = [...new Set(mine.flatMap(l => l.starts))].map(x => '`' + x + '`').join('、') || '—';
  out.push(`| ${c} | ${evs} | ${camps} |`);
}
out.push('');

out.push('## 二、战役 × 阶段 × 视角');
out.push('');
for (const [id, c] of Object.entries(CAMPAIGNS)) {
  out.push(`### ${c.name}（\`${id}\`，${c.year}.${c.month}，${c.stages.length} 段）`);
  out.push('');
  c.stages.forEach((st, i) => {
    const text = (st.text || '').replace(/\n/g, ' ');
    out.push(`**第 ${i + 1} 段**：${text}`);
    out.push('');
    out.push('| 视角 | 选项 | 效果审计 |');
    out.push('|---|---|---|');
    const groups = st.choicesBy
      ? Object.entries(st.choicesBy).map(([k, v]) => [PERSP_CN[k] || k, v])
      : [];
    const defCareer = Object.keys(CAREERS).find(k => !groups.some(([g]) => g === PERSP_CN[perspectiveOf(k)]));
    groups.forEach(([k, v]) => out.push(`| ${k} | ${v.map(x => x.t).join(' / ')} | ${v.map(x => fx(x.r).flags.length ? 'flag:' + fx(x.r).flags.join(',') : '无flag').join('；')} |`));
    out.push(`| 默认 | ${st.choices.map(x => x.t).join(' / ')} | ${st.choices.map(x => fx(x.r).flags.length ? 'flag:' + fx(x.r).flags.join(',') : '无flag').join('；')} |`);
    out.push('');
    const ex = STAGE_EXTRAS[id] && (STAGE_EXTRAS[id][i + 1] || STAGE_EXTRAS[id][i]);
    if (ex) {
      for (const [k, v] of Object.entries(ex)) {
        const f = fx(v.r);
        const dead = f.flags.filter(x => !READ_FLAGS.has(x));
        const tag = [f.flags.length ? 'flag:' + f.flags.join(',') : '无flag',
                     f.stats.length ? '数值:' + f.stats.join(' / ') : '无数值',
                     dead.length ? '⚠死flag:' + dead.join(',') : ''].filter(Boolean).join('；');
        out.push(`| ${PERSP_CN[k] || k}（追加） | ${v.t} | ${tag} |`);
      }
      out.push('');
    }
    if (!st.choicesBy && !ex) { out.push('> ⚠ 这一段没有按视角分支。'); out.push(''); }
  });
}

out.push('## 三、缺口统计');
out.push('');
const totalStages = Object.values(CAMPAIGNS).reduce((a, c) => a + c.stages.length, 0);
const withBy = Object.values(CAMPAIGNS).reduce((a, c) => a + c.stages.filter(s => s.choicesBy).length, 0);
const withEx = Object.entries(CAMPAIGNS).reduce((a, [id, c]) => a + c.stages.filter((_, i) => STAGE_EXTRAS[id] && (STAGE_EXTRAS[id][i + 1] || STAGE_EXTRAS[id][i])).length, 0);
out.push(`- 战役 ${Object.keys(CAMPAIGNS).length} 场，阶段 ${totalStages} 段`);
out.push(`- 整段替换选项的：${withBy} 段`);
out.push(`- 追加视角选项的：${withEx} 段`);
out.push(`- 合计覆盖 ${withBy + withEx} / ${totalStages} 段（${((withBy + withEx) / totalStages * 100).toFixed(0)}%）`);
out.push('');

mkdirSync(join(ROOT, 'docs'), { recursive: true });
writeFileSync(join(ROOT, 'docs/分支链路.md'), out.join('\n'), 'utf8');
console.log('已生成 docs/分支链路.md');
console.log(`战役 ${Object.keys(CAMPAIGNS).length} 场｜阶段 ${totalStages} 段｜有视角分支 ${withBy} 段｜接线 ${links.length} 条`);
