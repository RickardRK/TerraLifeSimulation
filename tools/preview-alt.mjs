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
  addEventListener() {}
};

let tickFn = null;
const window = {
  location: { search: '?style=' + (process.env.STYLE_INDEX || '3') },
  setInterval: (fn) => { tickFn = fn; return 1; },
  clearInterval: () => { tickFn = null; },
  setTimeout: () => 1,
  scrollTo() {}
};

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


import { writeFileSync, readFileSync as readCss } from 'node:fs';
function drive(){let steps=0;while(tickFn&&steps++<1600){const panel=document.querySelector('#choice');const opts=document.querySelector('#choice-opts');if(!panel.classList.contains('hidden')&&opts.children.length){opts.children[0].onclick();if(!tickFn)break;continue;}tickFn();}return !document.querySelector('#end').classList.contains('hidden');}
document.querySelector('#f-seed').value=process.env.SEED || 'style3-preview-1';document.querySelector('#btn-start').onclick();document.querySelector('#btn-birth-confirm').onclick();document.querySelector('#btn-career-route').onclick();document.querySelector('#btn-career-close').onclick();drive();
const dossierHtml=document.querySelector('#e-dossier').innerHTML;const css=readCss('./styles.css','utf8');writeFileSync(process.env.OUT || 'docs/dossier-previews/style-4.html','<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><style>'+css+'body{background:#06080a;padding:34px 24px;min-height:100vh}.dossier-slot{margin:0 auto;max-width:920px}</style></head><body><div class="dossier-slot">'+dossierHtml+'</div></body></html>');console.log('ok');
