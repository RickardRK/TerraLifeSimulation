/* 聚落类型交叉核对：条件里点名的地点，实际 settlementOf 是哪类；
   如果事件写了 settlement 限制却把那些地点全部排除，就报出来。
   用法：node tools/audit-settlement.mjs */
import { EVENTS } from '../dist/data/events/index.js';
import { settlementOf } from '../dist/engine/state.js';
import { MOBILE_PLACES, URSUS_DISTRICTS, DISTRICTS_DAILY } from '../dist/data/world/misc.js';
import { VICTORIA_PLACES } from '../dist/data/world/victoria.js';

/* 只把「确实是地名」的字符串当地点，避免把国家名、职业名误判成 town */
const KNOWN = new Set([
  ...MOBILE_PLACES, ...Object.keys(URSUS_DISTRICTS || {}), ...Object.keys(DISTRICTS_DAILY || {}),
  ...(VICTORIA_PLACES || []), '乡下', '苔原', '远北矿区', '新城', '无名小镇', '无名村庄'
]);

const dummy = { place: '', country: '乌萨斯' };
const settleOf = (p) => {
  dummy.place = p;
  try { return settlementOf(dummy); } catch { return '?'; }
};

const QUOTED = /'([^']{2,12})'/g;
const issues = [];
for (const e of EVENTS) {
  if (!e.settlement || !e.settlement.length) continue;
  const cond = String(e.cond);
  const places = new Set();
  for (const m of cond.matchAll(QUOTED)) {
    const v = m[1];
    /* 只把看起来像地名的取出来：settlementOf 能识别的 */
    if (!KNOWN.has(v)) continue;
    const st = settleOf(v);
    if (st && st !== '?') places.add(v + ':' + st);
  }
  if (!places.size) continue;
  const types = new Set([...places].map(x => x.split(':')[1]));
  const allowed = new Set(e.settlement);
  const allBlocked = [...types].every(t => !allowed.has(t));
  if (allBlocked) {
    issues.push(`${e.id}: 条件地点 ${[...places].join('、')}，但 settlement 只允许 ${e.settlement.join('/')}`);
  }
}

console.log(`检查 ${EVENTS.length} 个事件`);
if (!issues.length) console.log('✓ 没有发现 settlement 与地点冲突');
else {
  console.log(`✗ ${issues.length} 条：`);
  issues.forEach(x => console.log('  ' + x));
}
