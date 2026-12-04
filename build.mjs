// 构建：把 src/**/*.ts 用 Node 内置的 stripTypeScriptTypes 去掉类型，输出到 dist/
// 因为没有 tsc 也没有网络，这是离线可用的方案。类型只做书写约束，不做编译期检查。
import { readFileSync, writeFileSync, mkdirSync, readdirSync, statSync, copyFileSync, rmSync } from 'node:fs';
import { join, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { stripTypeScriptTypes } from 'node:module';

const ROOT = dirname(fileURLToPath(import.meta.url));
const SRC = join(ROOT, 'src');
const DIST = join(ROOT, 'dist');
rmSync(DIST, { recursive: true, force: true });

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (name.endsWith('.ts')) out.push(p);
  }
  return out;
}

function rewriteImports(code) {
  return code.replace(/(from\s+['"])(\.{1,2}\/[^'"]+?)(['"])/g, (m, a, spec, c) => {
    return spec.endsWith('.js') ? m : a + spec + '.js' + c;
  });
}

const files = walk(SRC);
let count = 0;
for (const file of files) {
  const rel = relative(SRC, file).replace(/\.ts$/, '.js');
  const outPath = join(DIST, rel);
  const code = readFileSync(file, 'utf8');
  let js;
  try {
    js = stripTypeScriptTypes(code, { mode: 'strip' });
  } catch (err) {
    console.error('strip failed:', rel, err.message);
    process.exit(1);
  }
  js = rewriteImports(js);
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, js, 'utf8');
  count++;
}

for (const f of ['index.html', 'styles.css']) {
  try { copyFileSync(join(ROOT, f), join(DIST, f)); } catch (err) { /* 可选文件 */ }
}
/* dist 里的外壳要指向同目录的 main.js */
try {
  const shell = readFileSync(join(DIST, 'index.html'), 'utf8').replace('./dist/main.js', './main.js');
  writeFileSync(join(DIST, 'index.html'), shell, 'utf8');
} catch (err) { /* 没有外壳就跳过 */ }

console.log(`built ${count} modules → dist/`);
