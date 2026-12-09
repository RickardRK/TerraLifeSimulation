/* Flag dependency graph: scans events/campaigns for set/read and writes JSON + Markdown.
   Usage: node tools/gen-flag-graph.mjs
   Static scan of dist runtime function sources; dynamic flag prefixes are skipped. */
import { mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { EVENTS } from '../dist/data/events/index.js';
import { CAMPAIGNS } from '../dist/data/campaigns/index.js';
import { EVENT_META } from '../dist/data/meta/eventMeta.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'docs', 'event-graph');
mkdirSync(OUT, { recursive: true });
const FENCE = String.fromCharCode(96).repeat(3);
const setRe = /\.(?:flag|flags\.add)\(\s*'([^']+)'\s*\)/g;
const readRe = /\.(?:has|flags\.has)\(\s*'([^']+)'\s*\)/g;
const dynRe = /\.(?:flag|flags\.add|has|flags\.has)\(\s*'([^']+)'\s*\+/g;
const dynamicPrefixes = new Set();
const nodes = new Map();
const eventIdSet = new Set(EVENTS.map(e => e.id));

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const f = join(dir, name);
    if (statSync(f).isDirectory()) walk(f, out); else if (name.endsWith('.js')) out.push(f);
  }
  return out;
}
function srcFlags(src, re) {
  collectDynamic(src);
  return [...new Set([...src.matchAll(re)].map(m => m[1]))];
}
function collectDynamic(src) {
  for (const m of src.matchAll(dynRe)) dynamicPrefixes.add(m[1]);
}
function isDynamic(flag) {
  for (const p of dynamicPrefixes) if (flag.startsWith(p)) return true;
  return false;
}
function addNode(id, kind, country, source) {
  if (!nodes.has(id)) nodes.set(id, { id, kind, country, source, sets: new Set(), reads: new Set() });
  return nodes.get(id);
}
function flagsIn(fn, re) {
  const out = [];
  if (typeof fn !== 'function') return out;
  const src = fn.toString();
  collectDynamic(src);
  for (const m of src.matchAll(re)) out.push(m[1]);
  return [...new Set(out)];
}
function blobFlags(fn, re) {
  if (typeof fn !== 'function') return [];
  const src = fn.toString();
  collectDynamic(src);
  return [...new Set([...src.matchAll(re)].map(m => m[1]))];
}

for (const e of EVENTS) {
  const meta = EVENT_META[e.id] || {};
  const country = (meta.countries && meta.countries.length) ? meta.countries.join(' / ') : 'GLOBAL';
  const node = addNode(e.id, 'event', country, 'event');
  node.sets = new Set();
  node.reads = new Set(flagsIn(e.cond, readRe));
  for (const f of flagsIn(e.text, readRe)) node.reads.add(f);
  const choices = typeof e.choices === 'function' ? [] : (e.choices || []);
  for (const c of choices) {
    if (c.req) for (const f of flagsIn(c.req, readRe)) node.reads.add(f);
    if (c.r) { for (const f of flagsIn(c.r, readRe)) node.reads.add(f); for (const f of blobFlags(c.r, setRe)) node.sets.add(f); }
  }
  if (typeof e.choices === 'function') for (const f of blobFlags(e.choices, setRe)) node.sets.add(f);
}

for (const def of Object.values(CAMPAIGNS)) {
  const node = addNode('campaign:' + def.id, 'campaign', 'CAMPAIGN', def.id);
  node.sets = new Set();
  node.reads = new Set();
  for (const f of blobFlags(def.onEnd, setRe)) node.sets.add(f);
  for (const f of flagsIn(def.onEnd, readRe)) node.reads.add(f);
  for (const stage of (def.stages || [])) {
    for (const f of flagsIn(stage.text, readRe)) node.reads.add(f);
    const choices = (stage.choices || []).concat(...Object.values(stage.choicesBy || {}));
    for (const c of choices) {
      if (c.req) for (const f of flagsIn(c.req, readRe)) node.reads.add(f);
      if (c.r) { for (const f of flagsIn(c.r, readRe)) node.reads.add(f); for (const f of blobFlags(c.r, setRe)) node.sets.add(f); }
    }
  }
}

for (const file of [...walk(join(ROOT, 'dist', 'engine')), ...walk(join(ROOT, 'dist', 'ui'))]) {
  const rel = file.slice(ROOT.length + 1).replace(/\\/g, '/');
  const src = readFileSync(file, 'utf8');
  const reads = srcFlags(src, readRe);
  const sets = srcFlags(src, setRe);
  if (!reads.length && !sets.length) continue;
  const node = addNode('engine:' + rel, 'engine', 'ENGINE', rel);
  node.sets = new Set(sets);
  node.reads = new Set(reads);
}

const byFlag = new Map();
for (const n of nodes.values()) {
  for (const f of n.sets) {
    if (isDynamic(f)) continue;
    if (!byFlag.has(f)) byFlag.set(f, { setters: [], readers: [] });
    byFlag.get(f).setters.push(n.id);
  }
  for (const f of n.reads) {
    if (isDynamic(f) || eventIdSet.has(f)) continue;
    if (!byFlag.has(f)) byFlag.set(f, { setters: [], readers: [] });
    byFlag.get(f).readers.push(n.id);
  }
}
const allEdges = [];
for (const [flag, v] of byFlag) {
  for (const from of new Set(v.setters)) for (const to of new Set(v.readers)) allEdges.push({ flag, from, to });
}
const flagRows = [...byFlag.entries()].map(([flag, v]) => {
  const setters = [...new Set(v.setters)].sort();
  const readers = [...new Set(v.readers)].sort();
  return { flag, setters, readers, setCount: setters.length, readCount: readers.length };
}).sort((a, b) => (b.setCount + b.readCount) - (a.setCount + a.readCount) || a.flag.localeCompare(b.flag));
const setOnly = flagRows.filter(f => f.setCount > 0 && f.readCount === 0);
const readOnly = flagRows.filter(f => f.readCount > 0 && f.setCount === 0);
const both = flagRows.filter(f => f.setCount > 0 && f.readCount > 0);
const campaignRecordFlags = setOnly.filter(f => f.setters.length > 0 && f.setters.every(id => id.startsWith('campaign:')));
const eventSetOnly = setOnly.filter(f => !campaignRecordFlags.includes(f));
const json = {
  generatedAt: new Date().toISOString(),
  events: EVENTS.length,
  campaigns: Object.keys(CAMPAIGNS).length,
  nodes: [...nodes.values()].map(n => ({ id: n.id, kind: n.kind, country: n.country, sets: [...n.sets].filter(f => !isDynamic(f)), reads: [...n.reads].filter(f => !isDynamic(f)) })),
  flags: flagRows,
  edges: allEdges,
  setOnly: setOnly.map(f => f.flag),
  eventSetOnly: eventSetOnly.map(f => f.flag),
  campaignRecordFlags: campaignRecordFlags.map(f => f.flag),
  readOnly: readOnly.map(f => f.flag),
  dynamicPrefixes: [...dynamicPrefixes].sort()
};
writeFileSync(join(OUT, 'flags.json'), JSON.stringify(json, null, 2));

function mermaidFor(flags) {
  const lines = ['flowchart LR'];
  const ids = new Map();
  const idOf = (id) => { if (!ids.has(id)) ids.set(id, 'n' + ids.size); return ids.get(id); };
  let used = false;
  for (const f of flags) {
    for (const e of allEdges) {
      if (e.flag !== f) continue;
      lines.push('  ' + idOf(e.from) + '["' + e.from + '"] -->|' + e.flag + '| ' + idOf(e.to) + '["' + e.to + '"]');
      used = true;
    }
  }
  return used ? lines.join('\n') : 'flowchart LR\n  empty["no matching dependencies"]';
}

const top = flagRows.slice(0, 24);
const md = [];
md.push('# Flag dependency graph', '', 'Generated: ' + json.generatedAt, '');
md.push(FENCE, 'events: ' + json.events + ' | campaigns: ' + json.campaigns + ' | flags: ' + flagRows.length, 'set-only: ' + setOnly.length + ' | read-only: ' + readOnly.length + ' | both: ' + both.length, 'dynamic prefixes: ' + (json.dynamicPrefixes.join(', ') || 'none'), FENCE, '');
md.push('## High-frequency flags', '', '| flag | setters | readers |', '|---|---:|---:|');
for (const f of top) md.push('| ' + f.flag + ' | ' + f.setCount + ' | ' + f.readCount + ' |');
md.push('', '## Set but never read', '');
if (!setOnly.length) md.push('(none)'); else for (const f of setOnly.slice(0, 80)) md.push('- ' + f.flag + ' <- ' + f.setters.join(', '));
md.push('', '## Read but never set', '');
if (!readOnly.length) md.push('(none)'); else for (const f of readOnly.slice(0, 80)) md.push('- ' + f.flag + ' -> ' + f.readers.join(', '));
md.push('', '## Mermaid (high-frequency flags)', '', FENCE + 'mermaid', mermaidFor(top.map(f => f.flag)), FENCE, '');
writeFileSync(join(OUT, 'flags.md'), md.join('\n'));
console.log(JSON.stringify({ events: json.events, campaigns: json.campaigns, flags: flagRows.length, setOnly: setOnly.length, readOnly: readOnly.length, dynamicPrefixes: json.dynamicPrefixes.length, out: join(OUT, 'flags.md') }, null, 2));
