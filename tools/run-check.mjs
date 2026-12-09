/* 标准化 check 调度器：node tools/run-check.mjs [--list] [--filter=substr] */
import { readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';

const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
const steps = String(pkg.scripts.check || '').split('&&').map(s => s.trim()).filter(Boolean);
const args = process.argv.slice(2);
if (args.includes('--list')) {
  steps.forEach((s, i) => console.log(String(i + 1).padStart(3, '0'), s));
  process.exit(0);
}
const filterArg = args.find(a => a.startsWith('--filter='));
const filter = filterArg ? filterArg.slice('--filter='.length) : '';
const selected = filter ? steps.filter(s => s.includes(filter)) : steps;
if (!selected.length) {
  console.error('no check step matched filter:', filter);
  process.exit(2);
}
const started = Date.now();
for (let i = 0; i < selected.length; i++) {
  const step = selected[i];
  const t = Date.now();
  process.stdout.write('\n[' + (i + 1) + '/' + selected.length + '] ' + step + '\n');
  const r = spawnSync(step, { stdio: 'inherit', shell: true });
  const ms = Date.now() - t;
  if (r.status !== 0) {
    console.error('\n✗ step failed after ' + ms + 'ms: ' + step);
    process.exit(r.status || 1);
  }
  console.log('✓ ' + ms + 'ms');
}
console.log('\n✓ all ' + selected.length + ' steps passed in ' + (Date.now() - started) + 'ms');
