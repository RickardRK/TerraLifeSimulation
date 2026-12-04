/* 正文里的时间词与触发条件对不上？
   - 正文写「十二月」「一月二十日」→ 条件必须有对应 month
   - 正文写「1096 年」→ 条件的年份窗口必须包含它
   用法：node tools/audit-time-text.mjs */
import { EVENTS } from '../dist/data/events/index.js';

const CN = { 一: 1, 二: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9, 十: 10, 十一: 11, 十二: 12 };
const MONTH_RE = /(十二|十一|十|九|八|七|六|五|四|三|二|一)月/g;
const YEAR_RE = /(\d{4})\s*年/g;

const issues = [];
for (const e of EVENTS) {
  const cond = String(e.cond);
  const body = (typeof e.text === 'function' ? e.text.toString() : String(e.text));

  const months = new Set([...body.matchAll(MONTH_RE)].map(m => CN[m[1]]));
  /* 阿拉伯数字月份：12 月 23 日 */
  for (const m of body.matchAll(/(\d{1,2})\s*月/g)) {
    const v = Number(m[1]);
    if (v >= 1 && v <= 12) months.add(v);
  }
  const condMonth = (cond.match(/month\s*===\s*(\d+)/) || [])[1];
  const evMonth = e.month;

  /* 条件限定月份，但正文提到的月份里没有它 → 冲突 */
  if (condMonth && months.size && !months.has(Number(condMonth))) {
    issues.push(`${e.id}: 条件 month===${condMonth}，正文写的是 ${[...months].join('/')} 月`);
  }
  if (evMonth !== undefined && months.size && !months.has(evMonth)) {
    issues.push(`${e.id}: 事件 month=${evMonth}，正文写的是 ${[...months].join('/')} 月`);
  }

  /* 正文只点名了一个具体月份，条件就必须精确到那个月 */
  const exactM = (cond.match(/month\s*===\s*(\d+)/) || [])[1];
  const hasRange = /month\s*[<>]=?\s*\d+/.test(cond);
  if (!exactM && hasRange && months.size === 1) {
    const only = [...months][0];
    issues.push(`${e.id}: 正文只写「${only} 月」，条件用的是月份区间（应改 month===${only}）`);
  }

  /* 月份区间：正文提到的具体月份必须落在区间内 */
  const mGe = Number((cond.match(/month\s*>=\s*(\d+)/) || [])[1] || 0);
  const mLe = Number((cond.match(/month\s*<=\s*(\d+)/) || [])[1] || 0);
  if ((mGe || mLe) && months.size) {
    for (const m of months) {
      if ((mGe && m < mGe) || (mLe && m > mLe)) {
        issues.push(`${e.id}: 条件月份 ${mGe || 1}–${mLe || 12}，正文写的是 ${m} 月`);
      }
    }
  }

  /* 正文点名某年，条件的年份窗口必须包含 */
  const years = new Set([...body.matchAll(YEAR_RE)].map(m => Number(m[1])));
  const ge = (cond.match(/year\s*>=\s*(\d{4})/) || [])[1];
  const le = (cond.match(/year\s*<=\s*(\d{4})/) || [])[1];
  const eq = (cond.match(/year\s*===\s*(\d{4})/) || [])[1];
  for (const y of years) {
    if (eq && Number(eq) !== y) issues.push(`${e.id}: 条件 year===${eq}，正文写的是 ${y} 年`);
    if (ge && y < Number(ge)) issues.push(`${e.id}: 条件 year>=${ge}，正文写的是 ${y} 年`);
    if (le && y > Number(le)) issues.push(`${e.id}: 条件 year<=${le}，正文写的是 ${y} 年`);
  }
}

console.log(`检查 ${EVENTS.length} 个事件`);
if (!issues.length) console.log('✓ 正文时间词与触发条件一致');
else {
  console.log(`✗ ${issues.length} 条：`);
  issues.slice(0, 40).forEach(x => console.log('  ' + x));
}
