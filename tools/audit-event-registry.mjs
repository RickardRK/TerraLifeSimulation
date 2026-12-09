/* 事件注册审计：源码里写了的 EventDef id 是否都进入 EVENTS / 是否有重复。 */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { EVENTS } from '../dist/data/events/index.js';

const ROOT = 'src/data';
const dirs = [join(ROOT, 'events'), join(ROOT, 'packs')];
const files = [];
function walk(dir) {
  if (!statSync(dir).isDirectory()) return;
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) {
      if (name !== 'campaigns') walk(p);
    } else if (name.endsWith('.ts')) files.push(p);
  }
}
for (const d of dirs) walk(d);

const source = new Map();
for (const file of files) {
  const text = readFileSync(file, 'utf8');
  if (!/EventDef/.test(text) && !/events\//.test(file)) continue;
  for (const m of text.matchAll(/\bid\s*:\s*['"]([^'"]+)['"]/g)) {
    const id = m[1];
    if (!source.has(id)) source.set(id, []);
    source.get(id).push(file);
  }
}
const registered = new Set(EVENTS.map(e => e.id));
const missing = [...source.keys()].filter(id => !registered.has(id)).sort();
const duplicate = [...source.entries()].filter(([, fs]) => fs.length > 1).map(([id, fs]) => ({ id, files: fs }));
const stray = EVENTS.filter(e => !source.has(e.id)).map(e => e.id).sort();
console.log(JSON.stringify({
  sourceIds: source.size,
  registered: registered.size,
  missing: missing.slice(0, 80),
  missingCount: missing.length,
  duplicate: duplicate.slice(0, 30),
  duplicateCount: duplicate.length,
  strayCount: stray.length,
  stray: stray.slice(0, 30)
}, null, 2));
if (missing.length || duplicate.length || stray.length) process.exit(1);
