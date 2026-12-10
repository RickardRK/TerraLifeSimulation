// 打一个「双击就能玩」的单文件版本：泰拉一生.html
// 浏览器用 file:// 打开时不允许加载 ES module，所以这里把 dist 里的模块拼成一个经典脚本。
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(fileURLToPath(import.meta.url));
const DIST = join(ROOT, 'dist');

const ORDER = [
  'util.js',
  'data/core/features.js', 'data/core/races.js', 'data/career/careerPools.js', 'data/world/victoria.js', 'data/core/countries.js', 'data/world/ursus.js', 'data/world/kjerag.js', 'data/world/kazimierz.js', 'data/packs/types.js', 'data/packs/kjerag/index.js', 'data/packs/ursus/index.js', 'data/packs/victoria/index.js', 'data/packs/kazimierz/index.js', 'data/packs/index.js', 'data/career/careerTypes.js', 'data/career/careers.js', 'data/placeGroups.js', 'data/career/careerTables.js', '__CAMPAIGN_MODULES__', 'data/campaigns/index.js', 'data/core/cond.js', 'data/world/cityProfile.js', 'data/career/perspective.js', 'data/world/stageExtras.js', 'data/world/names.js', 'data/world/misc.js', 'data/world/migrationEvent.js', 'data/core/timeline.js', 'data/core/actors.js', 'data/core/achievements.js', 'data/core/armies.js', 'data/world/mapIcons.js', 'data/world/map.js', 'data/world/portraits.js', 'data/world/factionLogos.js'
];

/* 战役已按国家拆成目录：先注入各战役定义，再注入 campaigns/index。 */
const campaignModules = [];
for (const c of ['ursus', 'victoria', 'kjerag']) {
  const d = join(DIST, 'data', 'packs', c, 'campaigns');
  if (!existsSync(d)) continue;
  for (const f of readdirSync(d).filter(x => x.endsWith('.js') && x !== 'index.js').sort((a, b) => a === 'shared.js' ? -1 : b === 'shared.js' ? 1 : a.localeCompare(b))) campaignModules.push(`data/packs/${c}/campaigns/${f}`);
  campaignModules.push(`data/packs/${c}/campaigns/index.js`);
}
const ORDER_FINAL = ORDER.flatMap(x => x === '__CAMPAIGN_MODULES__' ? campaignModules : [x]);

const eventDir = join(DIST, 'data', 'events');
import { readdirSync } from 'node:fs';
import { existsSync } from 'node:fs';

/* 事件来源：
   1. data/events 下的平铺事件（generic/multi/其他国家）
   2. data/events/<国家>/（仍留在旧目录的国家事件）
   3. data/packs/<slug>/events/（乌萨斯、维多利亚、谢拉格）
   顺序必须保持旧 bundle 的 EVENTS 顺序，避免单文件回放漂移。 */
const eventSources = [];
const flatEvents = readdirSync(eventDir)
  .filter(f => f.endsWith('.js') && f !== 'index.js' && f !== '乌萨斯.js')
  .sort((a, b) => (a === 'generic.js' ? -1 : b === 'generic.js' ? 1 : a === 'multi.js' ? -1 : b === 'multi.js' ? 1 : a.localeCompare(b)));
for (const f of flatEvents) eventSources.push({ file: join(eventDir, f), key: f, part: false });

const eventDirs = readdirSync(eventDir, { withFileTypes: true })
  .filter(d => d.isDirectory()).map(d => d.name).sort();
for (const d of eventDirs) {
  const files = readdirSync(join(eventDir, d)).filter(f => f.endsWith('.js')).sort();
  for (const f of files.filter(x => x !== 'index.js')) eventSources.push({ file: join(eventDir, d, f), key: d + '/' + f, part: true });
  if (files.includes('index.js')) eventSources.push({ file: join(eventDir, d, 'index.js'), key: d + '/index.js', part: false });
}

const packRoot = join(DIST, 'data', 'packs');
if (existsSync(packRoot)) {
  /* packs/<国家>/events 允许再分子目录（如 careers/clerk/tier1.js）。
     子目录里的定义必须先于本层 index.js 注入，否则 index 的 import 找不到符号。 */
  const collectEventDir = (dir, keyPrefix, isRoot = false) => {
    const entries = readdirSync(dir, { withFileTypes: true });
    const files = entries.filter(e => e.isFile() && e.name.endsWith('.js')).map(e => e.name).sort();
    for (const f of files.filter(x => x !== 'index.js')) {
      eventSources.push({ file: join(dir, f), key: keyPrefix + f, part: true });
    }
    const dirs = entries.filter(e => e.isDirectory()).map(e => e.name).sort();
    for (const sub of dirs) collectEventDir(join(dir, sub), keyPrefix + sub + '/', false);
    if (files.includes('index.js')) {
      eventSources.push({ file: join(dir, 'index.js'), key: keyPrefix + 'index.js', part: !isRoot });
    }
  };
  for (const d of readdirSync(packRoot, { withFileTypes: true }).filter(x => x.isDirectory()).map(x => x.name).sort()) {
    const evDir = join(packRoot, d, 'events');
    if (!existsSync(evDir)) continue;
    collectEventDir(evDir, d + '/events/', true);
  }
}

const eventFiles = eventSources;
const TAIL = [
  'data/meta/eventMeta.js',
  'data/events/index.js',
  'data/career/careerChains.js',
  'i18n/index.js',
  'engine/rng.js', 'engine/state.js', 'engine/events.js', 'engine/achievements.js', 'engine/tick.js', 'engine/ending.js',
  'ui/map.js', 'ui/app.js', 'main.js'
];

function strip(code, isEventModule) {
  let out = code
    // 去掉 import（含多行写法）
    .replace(/^import[\s\S]*?from\s+['"][^'"]+['"];?[ \t]*$/gm, '')
    .replace(/^import\s+['"][^'"]+['"];?[ \t]*$/gm, '')
    // 去掉 export 前缀
    .replace(/^export\s+(const|function|class|let|var)\s/gm, '$1 ')
    .replace(/^export\s*\{[^}]*\};?$/gm, '')
    .replace(/^export\s*\{[^}]*\}\s*from\s*['"][^'"]+['"];?[ \t]*$/gm, '');
  if (isEventModule) {
    // 每个事件模块都导出 EVENTS，拼在一起会重名
    out = out.replace(/const EVENTS\s*[:=]/, 'const __EVENTS_' + (eventModuleSeq++));
  }
  return out;
}

let eventModuleSeq = 0;
let parts = ['(function () {', '"use strict";'];
const evNames = [];
for (const f of ORDER_FINAL) parts.push(strip(readFileSync(join(DIST, f), 'utf8'), false));

eventFiles.forEach((f, i) => {
  const name = 'EV' + i;
  const isPart = f.part;
  if (!isPart) evNames.push(name);
  let code = readFileSync(f.file, 'utf8');
  code = code
    .replace(/^import[\s\S]*?from\s+['"][^'"]+['"];?[ \t]*$/gm, '')
    .replace(/^import\s+['"][^'"]+['"];?[ \t]*$/gm, '');
  code = code.replace(/^export\s+const\s+EVENTS\s*=\s*/m, 'const ' + name + ' = ');
  if (f.part) code = code.replace(/^export\s+/gm, '');
  code = code.replace(/^export\s+/gm, '');
  parts.push(code);
});

/* 事件汇总 */
parts.push('const EVENTS = [' + evNames.map(n => '...' + n).join(', ') + '];');

/* 其余模块（去掉对 index.js 的再导出） */
for (const f of TAIL) {
  if (f === 'data/events/index.js') continue;
  parts.push(strip(readFileSync(join(DIST, f), 'utf8'), false));
}

parts.push('})();');

const css = readFileSync(join(ROOT, 'styles.css'), 'utf8');
const shell = readFileSync(join(ROOT, 'index.html'), 'utf8');

/* 构建戳：用户截图/反馈时能确认是不是旧页面。 */
const BUILD = process.env.BUILD_STAMP || 'dev';
const BUILD_HASH = createHash('sha256').update(parts.join('\n')).digest('hex').slice(0, 8);
const BUILD_LABEL = BUILD + ' · ' + BUILD_HASH;

/* 注意：替换串里有 $ 字符，必须用函数形式，否则 $$ 会被当成转义 */
const html = shell
  .replace(/__BUILD__/g, () => BUILD_LABEL)
  .replace('<link rel="stylesheet" href="./styles.css" />', () => '<style>\n' + css + '\n</style>')
  .replace('<script type="module" src="./dist/main.js"></script>',
    () => '<script>\n' + parts.join('\n\n') + '\n</script>');

writeFileSync(join(ROOT, '泰拉一生.html'), html, 'utf8');
console.log('bundle → 泰拉一生.html（单文件，双击可玩）');


/* 打完包顺手刷新文档，避免 docs 与代码脱节 */
import { execFileSync } from 'node:child_process';
import { dirname as _dirname } from 'node:path';
import { fileURLToPath as _fileURLToPath } from 'node:url';
const DOCS_ROOT = _dirname(_fileURLToPath(import.meta.url));
for (const tool of ['tools/dump-special.mjs', 'tools/dump-branches.mjs', 'tools/dump-events.mjs']) {
  try { execFileSync(process.execPath, [tool], { stdio: 'inherit', cwd: DOCS_ROOT }); }
  catch (e) { console.warn('文档生成失败:', tool, e.message); }
}
