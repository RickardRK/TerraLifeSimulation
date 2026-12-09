/* 裸降流民统计：Phase 3 收口进度，只读。 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
let total = 0;
const rows = [];
for (const dir of ['src/data']) {
  const walk = (d) => {
    for (const f of readdirSync(d)) {
      const p = join(d, f);
      if (statSync(p).isDirectory()) { walk(p); continue; }
      if (!f.endsWith('.ts')) continue;
      const s = readFileSync(p, 'utf8');
      const n = (s.match(/setCareer\(['"]流民['"]/g) || []).length;
      if (n) { total += n; rows.push({ file: p.replace(/\\/g, '/'), count: n }); }
    }
  };
  walk(dir);
}
rows.sort((a,b)=>b.count-a.count);
console.log(JSON.stringify({ total, files: rows }, null, 2));
