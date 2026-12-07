/* UI 冒烟：极简 DOM 桩 + 手动驱动定时器，跑完一整条命 */
import { readFileSync } from 'node:fs';
import { startApp } from '../dist/ui/app.js';

const html = readFileSync(new URL('../release/index.html', import.meta.url), 'utf8');

function makeEl(id = '', cls = '') {
  const classes = new Set(cls.split(/\s+/).filter(Boolean));
  return {
    id, children: [], style: {}, dataset: {}, value: '', textContent: '',
    get innerHTML() { return this._html || ''; },
    set innerHTML(v) { this._html = v; if (v === '') this.children = []; },
    scrollTop: 0, scrollHeight: 0, onclick: null,
    classList: {
      add: c => classes.add(c),
      remove: c => classes.delete(c),
      toggle: (c, on) => { (on === undefined ? !classes.has(c) : on) ? classes.add(c) : classes.delete(c); },
      contains: c => classes.has(c)
    },
    appendChild(c) { this.children.push(c); return c; },
    addEventListener() {},
    querySelector() { return makeEl(); }
  };
}

/* 解析每个带 id 的标签，同时取 class */
const registry = new Map();
for (const tag of html.match(/<[a-z]+[^>]*\bid="[^"]+"[^>]*>/gi) || []) {
  const id = /id="([^"]+)"/.exec(tag)?.[1];
  const cls = /class="([^"]*)"/.exec(tag)?.[1] || '';
  if (id) registry.set(id, makeEl(id, cls));
}

const speedBtns = ['1', '2', '4', '8'].map(n => { const e = makeEl('', 'sp'); e.dataset.speed = n; return e; });

const document = {
  querySelector(sel) {
    if (sel.startsWith('#')) {
      const id = sel.slice(1);
      if (!registry.has(id)) registry.set(id, makeEl(id));
      return registry.get(id);
    }
    return makeEl();
  },
  querySelectorAll(sel) { return sel === '[data-speed]' ? speedBtns : []; },
  createElement() { return makeEl(); },
  addEventListener(type, fn) { if (type === 'keydown') keyHandler = fn; }
};

let tickFn = null;
const autosaveStore = new Map();
const window = {
  location: { search: '' },
  setInterval: (fn) => { tickFn = fn; return 1; },
  clearInterval: () => { tickFn = null; },
  setTimeout: () => 1,
  scrollTo() {},
  localStorage: {
    getItem: k => autosaveStore.has(k) ? autosaveStore.get(k) : null,
    setItem: (k, v) => { autosaveStore.set(k, String(v)); },
    removeItem: k => { autosaveStore.delete(k); }
  }
};
let keyHandler = null;

startApp(document, window);

function runOnce() {
  let steps = 0, picks = 0;
  while (tickFn && steps++ < 1200) {
    const panel = document.querySelector('#choice');
    const opts = document.querySelector('#choice-opts');
    if (!panel.classList.contains('hidden') && opts.children.length) {
      opts.children[0].onclick();
      picks++;
      if (!tickFn) break;
      continue;
    }
    tickFn();
  }
  return {
    steps, picks,
    log: document.querySelector('#log').children.length,
    ended: !document.querySelector('#end').classList.contains('hidden')
  };
}

/* 随机人生可能早夭：跑三次，取最好的一次 */
document.querySelector('#f-seed').value = 'ui-autosave-1';
document.querySelector('#btn-start').onclick();
document.querySelector('#btn-birth-confirm').onclick();
document.querySelector('#btn-career-route').onclick();
if (!document.querySelector('#career-body').innerHTML) { console.log('职业路线面板为空'); process.exit(1); }
document.querySelector('#btn-career-close').onclick();
if (!document.querySelector('#stats').innerHTML.includes('rel-mini-locked')) { console.log('人情网预览没有年龄锁'); process.exit(1); }
if (!document.querySelector('#btn-relations').disabled) { console.log('人情网按钮没有年龄锁'); process.exit(1); }

/* 自动存档：一次选择后应写入，且读取得到的 choices 非空。 */
let firstChoiceGuard = 0;
while (tickFn && firstChoiceGuard++ < 1600 && document.querySelector('#choice').classList.contains('hidden')) tickFn();
const firstOpts = document.querySelector('#choice-opts');
if (!document.querySelector('#choice').classList.contains('hidden') && firstOpts.children.length) firstOpts.children[0].onclick();
const autosaveRaw = autosaveStore.get('terra-autosave-v1');
if (!autosaveRaw || !JSON.parse(autosaveRaw).choices?.length) { console.log('自动存档没有写入选择'); process.exit(1); }

/* 地图遮罩打开时计时器不应推进；Esc 应关闭。 */
document.querySelector('#btn-map').onclick();
const logsBeforeOverlay = document.querySelector('#log').children.length;
for (let i = 0; i < 8 && tickFn; i++) tickFn();
if (document.querySelector('#log').children.length !== logsBeforeOverlay) { console.log('地图遮罩打开时仍在推进时间'); process.exit(1); }
if (!keyHandler) { console.log('键盘处理器没有注册'); process.exit(1); }
keyHandler({ code: 'Escape', key: 'Escape', target: { tagName: 'BODY', isContentEditable: false }, preventDefault() {} });
if (!document.querySelector('#map-overlay').classList.contains('hidden')) { console.log('Esc 没有关闭地图'); process.exit(1); }
const runs = [];
for (let i = 0; i < 3; i++) {
  runs.push(runOnce());
  if (i < 2) { document.querySelector('#btn-again').onclick(); document.querySelector('#btn-birth-confirm').onclick(); }
}
const best = runs.reduce((a, b) => (b.log > a.log ? b : a));
console.log('UI 三次：', runs.map(r => r.log + '条/' + (r.ended ? '结局' : '未完')).join('  '));
console.log('最好一次：步数', best.steps, '｜选择', best.picks, '｜日志', best.log, '条');

if (!runs.every(r => r.ended)) { console.log('有跑次没有走到结局'); process.exit(1); }
if (best.log < 10) { console.log('日志异常：没有一条像样的人生'); process.exit(1); }

/* 自动按钮：点一次进入全程自动，再点一次回手动；全程自动不应残留待选面板。 */
document.querySelector('#btn-again').onclick();
document.querySelector('#btn-birth-confirm').onclick();
const autoBtn = document.querySelector('#choice-auto');
autoBtn.onclick();
if (autoBtn.textContent !== '手动选择') { console.log('自动按钮没有切到手动选择态：' + autoBtn.textContent); process.exit(1); }
autoBtn.onclick();
if (autoBtn.textContent !== '全程自动') { console.log('自动按钮没有切回全程自动态：' + autoBtn.textContent); process.exit(1); }
autoBtn.onclick();
let autoSteps = 0, autoPicks = 0, autoStuck = false;
while (tickFn && autoSteps++ < 1600) {
  const panel = document.querySelector('#choice');
  const opts = document.querySelector('#choice-opts');
  if (!panel.classList.contains('hidden') && opts.children.length) { autoStuck = true; break; }
  tickFn();
}
if (autoStuck) { console.log('全程自动仍残留待选面板'); process.exit(1); }
if (!document.querySelector('#end').classList.contains('hidden')) autoPicks = autoSteps;
console.log('全程自动：', autoSteps, '步，进结局', !document.querySelector('#end').classList.contains('hidden'));

const dossierHtml = document.querySelector('#e-dossier').innerHTML;
if (!dossierHtml.includes('dossier-sheet') || !dossierHtml.includes('ARCHIVE STYLE')) { console.log('人生档案没有渲染'); process.exit(1); }
/* 回放导入：用已录制的维多利亚回放 JSON 复盘。 */
const replayData = JSON.parse(readFileSync(new URL('./fixtures/victoria-audit-9.json', import.meta.url), 'utf8'));
document.querySelector('#btn-home').onclick();
document.querySelector('#btn-import-open').onclick();
document.querySelector('#import-json').value = JSON.stringify(replayData);
document.querySelector('#btn-import-run').onclick();
const importOk = !document.querySelector('#end').classList.contains('hidden') || !document.querySelector('#game').classList.contains('hidden');
if (!importOk) { console.log('回放导入失败：' + document.querySelector('#import-msg').textContent); process.exit(1); }
if (!document.querySelector('#seedbox').textContent.includes(replayData.seed)) { console.log('回放导入后 seed 不一致'); process.exit(1); }
console.log('回放导入通过');

/* v2 回放 + 七套档案：强制 style 后各跑一局，确认每套都能渲染。 */
for (let si = 0; si < 7; si++) {
  window.location.search = '?style=' + si;
  document.querySelector('#btn-again').onclick();
  document.querySelector('#btn-birth-confirm').onclick();
  runOnce();
  const dossier = document.querySelector('#e-dossier').innerHTML;
  if (!dossier.includes('ARCHIVE STYLE // ' + (si + 1) + ' / 7')) {
    console.log('档案样式渲染失败：style=' + si);
    process.exit(1);
  }
}
window.location.search = '';
console.log('七套档案渲染通过');

/* 档案陈列柜：完成七局后应有记录和样式收集。 */
document.querySelector('#btn-home').onclick();
document.querySelector('#btn-archive-open').onclick();
if (document.querySelector('#archive').classList.contains('hidden')) { console.log('档案陈列柜没有打开'); process.exit(1); }
const archiveStats = document.querySelector('#archive-stats').innerHTML;
const archiveList = document.querySelector('#archive-list').innerHTML;
if (!archiveStats.includes('已归档') || !archiveStats.includes('/ 7') || !archiveList.includes('archive-record')) { console.log('档案陈列柜没有记录'); process.exit(1); }
document.querySelector('#btn-archive-close').onclick();
if (!document.querySelector('#archive').classList.contains('hidden')) { console.log('档案陈列柜没有关闭'); process.exit(1); }
console.log('档案陈列柜通过');
