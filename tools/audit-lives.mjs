/* UI 冒烟：极简 DOM 桩 + 手动驱动定时器，跑完一整条命 */
import { readFileSync } from 'node:fs';
import { startApp } from '../dist/ui/app.js';

const html = readFileSync(new URL('../release/index.html', import.meta.url), 'utf8');
import { writeFileSync } from 'node:fs';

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
  location: { search: '' },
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


const seeds = ['audit-vic-11','audit-ursus-12','audit-kjerag-13','audit-tara-14','audit-reunion-15','audit-sami-16','audit-leithan-17','audit-columbia-18','audit-iberia-19','audit-sargon-20'];
let auditRng = 123456789;
function rand(){ auditRng = (auditRng * 1664525 + 1013904223) >>> 0; return auditRng / 4294967296; }
const outDir = 'docs/dossier-previews';
const css = readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
const summary = [];
function drive(){
  let steps=0, picks=0;
  while (tickFn && steps++<1800) {
    const panel=document.querySelector('#choice'), opts=document.querySelector('#choice-opts');
    if(!panel.classList.contains('hidden') && opts.children.length){ const idx = Math.floor(rand() * opts.children.length); opts.children[idx].onclick(); picks++; if(!tickFn) break; continue; }
    tickFn();
  }
  return {steps,picks,ended:!document.querySelector('#end').classList.contains('hidden')};
}
for(let i=0;i<seeds.length;i++){
  if(i>0) document.querySelector('#btn-home').onclick();
  document.querySelector('#f-seed').value=seeds[i];
  document.querySelector('#btn-start').onclick();
  document.querySelector('#btn-birth-confirm').onclick();
  document.querySelector('#btn-career-route').onclick();
  document.querySelector('#btn-career-close').onclick();
  const driveRes=drive();
  const dossier=document.querySelector('#e-dossier').innerHTML;
  const style=dossier.includes('class="doc1"')?'01':dossier.includes('class="pkg2"')?'02':'?';
  const main=(dossier.match(/doc1-stamp-main|pkg2-faction-main/g)||[]).length;
  const subs=(dossier.match(/doc1-stamp-sub|pkg2-faction-sub/g)||[]).length;
  let text=dossier.replace(/<style[\s\S]*?<\/style>/g,' ').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
  const flags=(/data-flags="([^"]*)"/.exec(dossier)||[])[1]||'';
  const stamps=[...dossier.matchAll(/data-stamp="([^"]*)"/g)].map(m=>m[1]);
  const rec={index:i+1,seed:seeds[i],style,main,subs,flags,stamps,ended:driveRes.ended,steps:driveRes.steps,text:text.slice(0,900)};
  summary.push(rec);
  writeFileSync(outDir+'/audit-'+String(i+1).padStart(2,'0')+'.html','<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><style>'+css+'body{background:#06080a;padding:34px 24px;min-height:100vh}.dossier-slot{margin:0 auto;max-width:920px}</style></head><body><div class="dossier-slot">'+dossier+'</div></body></html>');
  console.log('RUN',i+1,seeds[i],style,'main',main,'subs',subs,'flags',flags,'stamps',stamps.join('|'),'ended',driveRes.ended);
}
writeFileSync(outDir+'/audit-summary.json',JSON.stringify(summary,null,2));
console.log('SUMMARY',JSON.stringify(summary.map(x=>({i:x.index,seed:x.seed,style:x.style,main:x.main,subs:x.subs,ended:x.ended}))));
