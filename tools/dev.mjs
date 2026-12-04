/* 本地开发：首次 build，监听 src 下的 .ts 文件，改动后自动 build 并通知浏览器刷新。
   用法：npm run dev */
import { spawn, spawnSync } from 'node:child_process';
import { watch } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const NODE = process.execPath;

function build() {
  const r = spawnSync(NODE, [join(ROOT, 'build.mjs')], { cwd: ROOT, stdio: 'inherit' });
  return r.status === 0;
}

if (!build()) process.exit(1);

const server = spawn(NODE, [join(ROOT, 'serve.mjs')], {
  cwd: ROOT,
  stdio: 'inherit',
  env: { ...process.env, DEV: '1' }
});

let timer = null;
const onChange = () => {
  if (timer) clearTimeout(timer);
  timer = setTimeout(async () => {
    if (!build()) return;
    try {
      await fetch('http://localhost:' + (process.env.PORT || 5173) + '/__reload', { method: 'POST' });
    } catch (e) { /* server 尚未起来时忽略 */ }
  }, 180);
};

watch(join(ROOT, 'src'), { recursive: true }, onChange);
console.log('dev: watching src/ (Ctrl+C to stop)');

const stop = () => { try { server.kill(); } catch (e) {} process.exit(0); };
process.on('SIGINT', stop);
process.on('SIGTERM', stop);
