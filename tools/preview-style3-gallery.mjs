import { readFileSync, writeFileSync } from 'node:fs';
import { startApp } from '../dist/ui/app.js';
const html = readFileSync(new URL('../release/index.html', import.meta.url), 'utf8');
const css = readFileSync('./styles.css', 'utf8');
function makeEl(id = '', cls = '') {
  const classes = new Set(cls.split(/\s+/).filter(Boolean));
  return { id, children: [], style: {}, dataset: {}, value: '', textContent: '',
    get innerHTML() { return this._html || ''; }, set innerHTML(v) { this._html = v; if (v === '') this.children = []; },
    scrollTop: 0, scrollHeight: 0, onclick: null,
    classList: { add: c => classes.add(c), remove: c => classes.delete(c), toggle: (c, on) => { (on === undefined ? !classes.has(c) : on) ? classes.add(c) : classes.delete(c); }, contains: c => classes.has(c) },
    appendChild(c) { this.children.push(c); return c; }, addEventListener() {}, querySelector() { return makeEl(); } };
}
function renderSeed(seed) {
  const registry = new Map();
  for (const tag of html.match(/<[a-z]+[^>]*\bid="[^"]+"[^>]*>/gi) || []) {
    const id = /id="([^"]+)"/.exec(tag)?.[1];
    const cls = /class="([^"]*)"/.exec(tag)?.[1] || '';
    if (id) registry.set(id, makeEl(id, cls));
  }
  const document = {
    querySelector(sel) { if (sel.startsWith('#')) { const id = sel.slice(1); if (!registry.has(id)) registry.set(id, makeEl(id)); return registry.get(id); } return makeEl(); },
    querySelectorAll() { return []; }, createElement() { return makeEl(); }, addEventListener() {}
  };
  let tickFn = null;
  const window = { location: { search: '?style=2' }, setInterval: (fn) => { tickFn = fn; return 1; }, clearInterval: () => { tickFn = null; }, setTimeout: () => 1, scrollTo() {} };
  startApp(document, window);
  document.querySelector('#f-seed').value = seed;
  document.querySelector('#btn-start').onclick();
  document.querySelector('#btn-birth-confirm').onclick();
  document.querySelector('#btn-career-route').onclick();
  document.querySelector('#btn-career-close').onclick();
  let steps = 0;
  while (tickFn && steps++ < 1600) {
    const panel = document.querySelector('#choice');
    const opts = document.querySelector('#choice-opts');
    if (!panel.classList.contains('hidden') && opts.children.length) { opts.children[0].onclick(); if (!tickFn) break; continue; }
    tickFn();
  }
  return document.querySelector('#e-dossier').innerHTML;
}
const seeds = ['style3-a','style3-b','style3-c','style3-d'];
const cards = seeds.map((seed, i) => {
  const d = renderSeed(seed);
  return '<div class="gallery-card"><div class="gallery-label">样本 ' + (i+1) + ' // ' + seed + '</div><div class="dossier-slot">' + d + '</div></div>';
}).join('');
const out = '<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><base href="file:///G:/dsh文本工作区/TerraLifeSimulation/docs/dossier-previews/">' +
  '<style>' + css + 'body{background:#05080b;padding:26px 18px;margin:0}.gallery{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:22px;max-width:1320px;margin:0 auto}.gallery-card{border:1px solid #1f343f;background:rgba(8,18,24,.6);padding:12px;overflow:hidden}.gallery-label{font:10px/1.4 Consolas,monospace;color:#8fb5c5;letter-spacing:.12em;margin-bottom:8px}.dossier-slot{zoom:.75;transform-origin:top left;height:780px}</style></head><body><div class="gallery">' + cards + '</div></body></html>';
writeFileSync('docs/dossier-previews/style-3-gallery.html', out);
console.log('gallery ok', seeds.length);
