/* 把 Kengxxiao 剧情数据并入 corpus/text_data.json（先备份）。
   用法：node tools/update-corpus.mjs [--dry]
   数据目录：corpus/ArknightsGameData-master/zh_CN/gamedata/story/ */
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync, copyFileSync } from 'node:fs';
import { join, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const STORY = join(ROOT, 'corpus/ArknightsGameData-master/zh_CN/gamedata/story');
const OUT = join(ROOT, 'corpus/text_data.json');

if (!existsSync(STORY)) {
  console.error('找不到剧情数据目录:', STORY);
  process.exit(1);
}

const walk = (d, out = []) => {
  for (const n of readdirSync(d)) {
    const p = join(d, n);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (n.endsWith('.txt')) out.push(p);
  }
  return out;
};

/* 去掉剧本标记： [Dialog] [Background(...)] <color=...> 之类 */
function clean(s) {
  return s
    .replace(/\[[^\]]*\]/g, ' ')          // [Dialog] 等
    .replace(/<[^>]*>/g, ' ')             // <color=#...>
    .replace(/\\n/g, '\n')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

const files = walk(STORY);
const fresh = {};
for (const f of files) {
  const key = relative(STORY, f).replace(/\.txt$/, '').replace(/\\/g, '/');
  const body = clean(readFileSync(f, 'utf8'));
  if (body.length >= 20) fresh[key] = body;
}

const old = existsSync(OUT) ? JSON.parse(readFileSync(OUT, 'utf8')) : { zh_CN: {} };
const before = Object.keys(old.zh_CN || {}).length;
const merged = { ...(old.zh_CN || {}), ...fresh };
const changed = Object.keys(merged).length;

if (!process.argv.includes('--dry')) {
  copyFileSync(OUT, OUT + '.bak');
  writeFileSync(OUT, JSON.stringify({ ...old, zh_CN: merged }), 'utf8');
}

const z = Object.entries(fresh).filter(([, v]) => v.includes('泽尔格勒')).map(([k]) => k);
console.log(`剧情文件 ${files.length}｜新增/覆盖 ${Object.keys(fresh).length} 条｜旧 ${before} → 新 ${changed}`);
console.log(`含「泽尔格勒」的新条目 ${z.length} 条：${z.slice(0, 8).join(', ')}`);
