/* 单文件版冒烟：从 泰拉一生.html 抽出内联脚本，在 DOM 桩里跑完整一生 */
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const html = readFileSync(new URL('../泰拉一生.html', import.meta.url), 'utf8');
const script = /<script>\n([\s\S]*?)\n<\/script>/.exec(html)[1];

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
  addEventListener() {}
};

let tickFn = null;
const ctx = {
  document,
  window: null,
  navigator: { clipboard: { writeText: async () => {} } },
  URLSearchParams,
  Math, Date, Set, Map, JSON, console, parseInt, parseFloat, Number, String, Array, Object, isNaN,
  setTimeout: () => 1,
  setInterval: (fn) => { tickFn = fn; return 1; },
  clearInterval: () => { tickFn = null; }
};
ctx.window = {
  location: { search: '' },
  setInterval: ctx.setInterval,
  clearInterval: ctx.clearInterval,
  setTimeout: ctx.setTimeout,
  scrollTo() {}
};
vm.createContext(ctx);
vm.runInContext(script, ctx, { timeout: 20000 });

function runOnce() {
  document.querySelector('#btn-start').onclick();
  document.querySelector('#btn-birth-confirm').onclick();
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

/* 随机人生可能早夭，跑三次，至少要有一条像样的 */
const runs = [];
for (let i = 0; i < 5; i++) {
  runs.push(runOnce());
  if (i < 4) document.querySelector('#btn-home').onclick();
}
const best = runs.reduce((a, b) => (b.log > a.log ? b : a));
console.log('单文件版 5 次：', runs.map(r => r.log + '条/' + (r.ended ? '结局' : '未完')).join('  '));
console.log('最好一次：步数', best.steps, '｜选择', best.picks, '｜日志', best.log, '条');

const endedCount = runs.filter(r => r.ended).length;
if (endedCount < 3) { console.log('走到结局的跑次太少：' + endedCount + '/5'); process.exit(1); }
if (best.log < 10) { console.log('日志异常：没有一条像样的人生'); process.exit(1); }
