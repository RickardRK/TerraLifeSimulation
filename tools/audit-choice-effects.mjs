/* 选择效果审计：地点/国家/定居类型必须是合法值，跨国必须成套改。
   用法：node tools/audit-choice-effects.mjs */
import { EVENTS } from '../dist/data/events/index.js';
import { CAMPAIGNS } from '../dist/data/campaigns/index.js';
import { COUNTRIES } from '../dist/data/core/countries.js';
import { URSUS_DISTRICTS, placesAt } from '../dist/data/world/misc.js';
import { createLife, resolveChoices } from '../dist/engine/index.js';

const KNOWN_PLACES = new Set(['乡下','无名村庄','无名小镇','某座移动城市']);
for (const c of Object.values(COUNTRIES)) for (const p of (c.places || [])) KNOWN_PLACES.add(p);
for (const p of URSUS_DISTRICTS) KNOWN_PLACES.add(p);
const KNOWN_COUNTRIES = new Set(Object.keys(COUNTRIES));
const KNOWN_SETTLE = new Set(['town','wild','mobile']);
const COUNTRY_FIELDS = ['country','place','settlement','district'];
const issues = [];
function scan(source, where, ctx) {
  const src = String(source || '');
  const set = {};
  for (const m of src.matchAll(/\b(?:s|st)\.(country|place|settlement|district)\s*=\s*['"]([^'"]*)['"]/g)) {
    (set[m[1]] ||= []).push(m[2]);
  }
  const targetCountry = set.country ? set.country[set.country.length - 1] : (ctx && ctx.country);
  const year = ctx && ctx.year;
  for (const [field, vals] of Object.entries(set)) {
    for (const v of vals) {
      if (field === 'place' && !KNOWN_PLACES.has(v)) issues.push({ where, kind: '未知地点', value: v });
      if (field === 'place' && year && ['乌萨斯','维多利亚'].includes(targetCountry) && KNOWN_PLACES.has(v)) {
        const valid = placesAt(targetCountry, year);
        if (!valid.includes(v)) issues.push({ where, kind: '地点在当年不存在', value: v + ' @ ' + targetCountry + ' ' + year });
      }
      if (field === 'settlement' && !KNOWN_SETTLE.has(v)) issues.push({ where, kind: '非法定居类型', value: v });
      if (field === 'country' && !KNOWN_COUNTRIES.has(v)) issues.push({ where, kind: '未知国家', value: v });
    }
  }
  if (set.country && (!set.place || !set.settlement)) {
    issues.push({ where, kind: '跨国未成套', value: '需要同时设置 place + settlement（建议 district）' });
  }
  if (set.country && !set.district) issues.push({ where, kind: '跨国未清 district', value: '建议同时设置 district（可为空串）' });
}
function choicesOf(e, s) { try { const c = typeof e.choices === 'function' ? e.choices(s) : e.choices; return Array.isArray(c) ? c : []; } catch { return []; } }
for (const e of EVENTS) {
  const seen = new Set();
  for (const country of ['乌萨斯','维多利亚']) {
    for (const year of [1090,1096,1097,1098,1101,1102]) {
      for (const career of ['', '军人', '矿工', '工人', '商人', '学者', '学生', '流民', '干员', '内卫']) {
        const s = createLife({ country, seed: 'fx-' + e.id + '-' + year + '-' + career, birthYear: 1050 });
        s.year = e.must || year; s.month = e.month || 6; s.age = Math.max(14, s.year - 1052); s.career = career; s.place = country === '乌萨斯' ? '圣骏堡' : '伦蒂尼姆';
        try { if (!e.cond(s)) continue; } catch { continue; }
        for (const c of (() => { try { return resolveChoices(e, s); } catch { return []; } })()) {
          const src = String(c.r || '');
          const key = src + '|' + country + '|' + year;
          if (seen.has(key)) continue; seen.add(key);
          scan(src, e.id + ' / ' + c.t, { country, year: s.year });
        }
      }
    }
  }
}
for (const [id, c] of Object.entries(CAMPAIGNS)) {
  for (let i = 0; i < c.stages.length; i++) {
    const st = c.stages[i];
    const groups = st.choicesBy ? Object.values(st.choicesBy) : [];
    for (const arr of [st.choices, ...groups]) for (const c of (arr || [])) scan(String(c.r || ''), id + ' 第' + (i + 1) + '段 / ' + c.t, null);
  }
}
const uniq = [...new Map(issues.map(x => [x.where + '|' + x.kind + '|' + x.value, x])).values()];
if (uniq.length) {
  console.log('✗ 选择效果审计：' + uniq.length + ' 条');
  for (const x of uniq.slice(0, 60)) console.log('  · [' + x.kind + '] ' + x.where + ' → ' + x.value);
  process.exit(1);
}
console.log('✓ 选择效果审计通过：地点/国家/定居类型合法，跨国成套更新');
