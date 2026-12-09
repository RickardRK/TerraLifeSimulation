/* 职业事件 no-op 审计：同一职业再次 setCareer 时，setCareer 只升不降，可能空操作。只读。 */
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const PACKS = { ursus: '乌萨斯', victoria: '维多利亚', kjerag: '谢拉格' };
const DIR_TO_CAREER = {
  worker: '工人', farmer: '农人', miner: '矿工', official: '文官', merchant: '商人', soldier: '军人',
  scholar: '学者', mp: '议员', herder: '牧民', hunter: '猎人', monk: '修士', guard: '卫士', clerk: '公司职员'
};
const rows = [];
for (const [slug, country] of Object.entries(PACKS)) {
  const root = join('src/data/packs', slug, 'events', 'careers');
  if (!existsSync(root)) continue;
  for (const dir of readdirSync(root)) {
    const career = DIR_TO_CAREER[dir];
    if (!career) continue;
    for (const f of readdirSync(join(root, dir)).filter(x => x.endsWith('.ts'))) {
      const src = readFileSync(join(root, dir, f), 'utf8');
      for (const m of src.matchAll(/setCareer\(['"]([^'"]+)['"]\s*,\s*(\d+)\)/g)) {
        if (m[1] === career) rows.push({ country, career, file: 'packs/' + slug + '/events/careers/' + dir + '/' + f, call: m[0] });
      }
    }
  }
}
console.log(JSON.stringify({ sameCareerSetCareer: rows }, null, 2));
