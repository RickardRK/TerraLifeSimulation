#!/usr/bin/env node
/* 内容健康矩阵：按国家扫描职业事件覆盖、职业阶段、地点覆盖。
   用法：
     node tools/audit-pack.mjs --country=谢拉格
     node tools/audit-pack.mjs --all
     node tools/audit-pack.mjs --all --json
   说明：这是静态覆盖检查，不执行模拟；条件里用引号标出的职业/国家/地点才会计入。 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { EVENTS } from '../dist/data/events/index.js';
import { COUNTRIES } from '../dist/data/core/countries.js';
import { CAREERS } from '../dist/data/career/careers.js';
import { LOCAL_CAREERS } from '../dist/data/career/careerTables.js';
import { placesAt } from '../dist/data/world/misc.js';
import { getPack } from '../dist/data/packs/index.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const all = args.includes('--all');
const jsonOnly = args.includes('--json');
const countryArg = (args.find(a => a.startsWith('--country=')) || '').split('=')[1];
const targetCountries = all || !countryArg
  ? ['乌萨斯', '维多利亚', '谢拉格']
  : [countryArg];

function quoted(name) {
  return ["'" + name + "'", '"' + name + '"'];
}
function hasName(src, name) {
  return quoted(name).some(q => src.includes(q));
}
function eventSource(ev) {
  const parts = [String(ev.cond || ''), String(ev.text || ''), String(ev.choices || '')];
  return parts.join(' ');
}
function eventConditionSource(ev) {
  return String(ev.cond || '');
}
function careerRefs(ev) {
  const src = eventConditionSource(ev);
  const out = new Set(Array.isArray(ev.jobs) ? ev.jobs : []);
  for (const id of Object.keys(CAREERS)) {
    if (hasName(src, id)) out.add(id);
  }
  return [...out];
}
function countryRefs(ev) {
  const src = eventConditionSource(ev);
  return Object.keys(COUNTRIES).filter(id => hasName(src, id));
}
function placeRefs(ev, country) {
  const src = eventConditionSource(ev) + ' ' + (Array.isArray(ev.cities) ? ev.cities.join(' ') : '');
  const known = new Set([...(COUNTRIES[country].places || []), ...placesAt(country, 1100)]);
  /* 地点条件可能写成 startsWith('温德米尔')、district==='威灵顿' 或 army==='温德米尔公爵领'，
     所以地点按 cond 子串匹配，不要求完整引号。 */
  return [...known].filter(p => src.includes(p));
}
function minTier(ev) {
  const src = eventConditionSource(ev);
  const m = src.match(/careerTier\s*>=\s*(\d)/);
  return m ? Number(m[1]) : 0;
}
function eventIsGlobal(ev) {
  return countryRefs(ev).length === 0;
}

function countryCareers(country) {
  const c = COUNTRIES[country] || {};
  const ids = new Set([
    ...(c.careers || []),
    ...((LOCAL_CAREERS[country] || []).map(x => x.id)),
    ...((getPack(country)?.careerIds) || [])
  ]);
  return [...ids].filter(id => CAREERS[id]);
}

function build(country) {
  const careers = countryCareers(country);
  const rows = new Map(careers.map(id => [id, { total: 0, tier2: 0, entry: 0, ids: [] }]));
  const placeRows = new Map([...new Set([...(COUNTRIES[country].places || []), ...placesAt(country, 1100)])].map(p => [p, []]));
  const global = [];
  for (const ev of EVENTS) {
    const crs = careerRefs(ev);
    const ctry = countryRefs(ev);
    if (ctry.length && !ctry.includes(country)) continue;
    const tier = minTier(ev);
    const places = placeRefs(ev, country);
    const isGlobal = !ctry.length;
    if (isGlobal) global.push(ev.id);
    /* 地点事件不一定绑职业，例如关口/驿站的日常事件。 */
    for (const p of places) if (placeRows.has(p)) placeRows.get(p).push(ev.id);
    if (!crs.length) continue;
    for (const c of crs) {
      if (!rows.has(c)) continue;
      const r = rows.get(c);
      r.total++;
      if (tier >= 2) r.tier2++; else r.entry++;
      r.ids.push(ev.id);
    }
  }
  return { country, rows, placeRows, global };
}

function markdown(data) {
  const lines = [];
  lines.push('# 内容健康矩阵：' + data.country, '');
  lines.push('> 自动生成：`node tools/audit-pack.mjs --country=' + data.country + '`');
  lines.push('> 静态扫描事件条件中的职业/国家/地点引号；flag、感染、具体年龄等条件可能低估覆盖。', '');
  lines.push('## 职业覆盖', '');
  lines.push('| 职业 | 总事件 | 入门/低阶 | tier2+ | 缺口 |', '|---|---:|---:|---:|---|');
  const missing = [];
  for (const [id, r] of data.rows.entries()) {
    const gap = r.total === 0 ? '无职业事件' : r.tier2 === 0 ? '无 tier2+' : '';
    if (gap) missing.push(id + '：' + gap);
    lines.push('| ' + id + ' | ' + r.total + ' | ' + r.entry + ' | ' + r.tier2 + ' | ' + (gap || '—') + ' |');
  }
  lines.push('', '## 地点覆盖', '');
  lines.push('| 地点 | 事件数 | 状态 |', '|---|---:|---|');
  for (const [p, ids] of data.placeRows.entries()) {
    lines.push('| ' + p + ' | ' + ids.length + ' | ' + (ids.length ? '—' : '无地点事件') + ' |');
  }
  lines.push('', '## 全球事件（无国家限定）', '');
  lines.push(data.global.length ? data.global.map(x => '`' + x + '`').join('、') : '无', '');
  lines.push('## 优先缺口', '');
  if (!missing.length) lines.push('- 未发现职业级硬缺口');
  else for (const m of missing) lines.push('- ' + m);
  lines.push('');
  return lines.join('\n');
}

const outDir = join(ROOT, 'docs', 'content-health');
mkdirSync(outDir, { recursive: true });
const payload = [];
for (const country of targetCountries) {
  if (!COUNTRIES[country]) { console.error('未知国家：' + country); process.exit(2); }
  const data = build(country);
  const json = {
    country,
    careers: Object.fromEntries([...data.rows.entries()]),
    places: Object.fromEntries([...data.placeRows.entries()]),
    globalEvents: data.global
  };
  payload.push(json);
  writeFileSync(join(outDir, country + '.json'), JSON.stringify(json, null, 2) + '\n');
  const md = markdown(data);
  writeFileSync(join(outDir, country + '.md'), md + '\n');
  if (!jsonOnly) {
    console.log('=== ' + country + ' ===');
    for (const [id, r] of data.rows.entries()) {
      if (r.total === 0) console.log('✗ ' + id + '：无职业事件');
      else if (r.tier2 === 0) console.log('△ ' + id + '：只有 ' + r.total + ' 个低阶事件，无 tier2+');
    }
    const emptyPlaces = [...data.placeRows.entries()].filter(([, ids]) => !ids.length).map(([p]) => p);
    if (emptyPlaces.length) console.log('· 无事件地点：' + emptyPlaces.join('、'));
    console.log('→ docs/content-health/' + country + '.md');
  }
}
if (jsonOnly) console.log(JSON.stringify(payload, null, 2));
