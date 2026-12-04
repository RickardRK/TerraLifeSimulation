/* 自动跑一批人生，检查日志级别的窗口/日期/重复问题。
   这些规则来自玩家实际截图；比只测单条事件更接近真实游玩。 */
import { createLife, tick, resolveChoices, choose } from '../dist/engine/index.js';

const problems = [];
const monthNum = { 一:1, 二:2, 三:3, 四:4, 五:5, 六:6, 七:7, 八:8, 九:9, 十:10, 十一:11, 十二:12 };

function checkLife(s) {
  const worlds = [];
  const allTexts = [];
  for (const e of s.log) {
    const text = String(e.text || '');
    allTexts.push(text);
    if (text.startsWith('你出生前那几年：')) {
      const core = text.replace('你出生前那几年：', '');
      if (allTexts.slice(0, -1).some(t => t.includes(core) || t.endsWith(core))) problems.push('出生前世界线与正式世界线重复：' + core.slice(0, 35));
    }
    if (e.kind === 'world' || e.kind === 'worldSelf') {
      if (worlds.includes(text)) problems.push('世界线重复写入：' + text.slice(0, 45));
      worlds.push(text);
      const stripped = text.replace(/^\d+ 年：/, '');
      const m = stripped.match(/^(一|二|三|四|五|六|七|八|九|十|十一|十二)月/);
      if (m && e.month !== monthNum[m[1]]) {
        problems.push(`世界线月份错位：${e.year}.${e.month} 的「${stripped.slice(0, 35)}」应为 ${monthNum[m[1]]} 月`);
      }
    }
    /* 这两条是玩家截图过的窗口 bug，直接兜底 */
    if (text.includes('有几条路摆在面前') && (e.year > 1099 || e.age > 23)) {
      problems.push(`青年择城事件出现在 ${e.year}.${e.month} / ${e.age} 岁`);
    }
    if (text.includes('深池散了') && !(e.year === 1098 && e.month === 12)) {
      problems.push(`深池余波事件出现在 ${e.year}.${e.month}，应只在 1098.12`);
    }
  }
  /* 日志标签必须按年月递增 */
  let lastKey = -1;
  for (const e of s.log) {
    const key = e.year * 12 + (e.month || 1);
    if (key < lastKey) {
      problems.push('日志时间倒序：' + e.year + '-' + e.month + ' / ' + e.text.slice(0, 20));
      break;
    }
    lastKey = key;
  }

}

for (let i = 0; i < 240; i++) {
  const country = i % 2 === 0 ? '维多利亚' : '乌萨斯';
  const s = createLife({ country, seed: 'log-inv-' + i, birthYear: 1050 + (i * 7) % 40 });
  let guard = 0;
  while (s.alive && guard++ < 6000) {
    const r = tick(s);
    if (r.kind === 'event') {
      const list = resolveChoices(r.ev, s);
      if (!list.length) { s.pending = null; continue; }
      choose(s, Math.floor(s.rng() * list.length), list);
    }
  }
  checkLife(s);
}

if (problems.length) {
  console.log('✗ 日志不变量问题：');
  for (const p of [...new Set(problems)].slice(0, 40)) console.log('  · ' + p);
  process.exit(1);
}
console.log('✓ 日志不变量通过：240 局｜世界线日期/重复、择城窗口、深池余波窗口');
