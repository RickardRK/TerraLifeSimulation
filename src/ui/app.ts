import { COUNTRIES, PLAYABLE_COUNTRIES } from '../data/core/countries';
import { CAREERS } from '../data/career/careers';
import { localCareer } from '../data/career/careerTables';
import { CAMPAIGNS } from '../data/campaigns/index';
import {
  createLife, tick, choose, resolveChoices, describeChoice, choiceIdFor, choiceWealthCost, creditOf, makeEnding, achievementNames,
  makeName, inferNameInfo, makeNobleFamilyNameInfos, formatNameInfo, hashSeed, mulberry32, makeSeed
} from '../engine/index';
import { SEASONS } from '../data/world/misc';
import { VICTORIA_DUCHIES } from '../data/world/victoria';
import type { State, StatKey } from '../types';
import { renderMap } from './map';
import { MAP_ICON_URSUS, MAP_ICON_VICTORIA, MAP_ICON_KJERAG } from '../data/world/mapIcons';
import { FACTION_LOGOS } from '../data/world/factionLogos';
import { KJERAG_PORTRAITS } from '../data/world/portraits';
import { initLocale, t } from '../i18n/index';

function nixieDigits(n: number | string): string {
  const raw = String(n);
  return '<span class="nixie-stack"><span class="nixie-ghost" aria-hidden="true">' + String.fromCharCode(36).repeat(raw.length) + '</span><span class="nixie-live">' + raw + '</span></span>';
}

function escHtml(v: unknown): string {
  return String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[c] as string));
}

const STAT_LABEL: Record<string, string> = {
  vit: '体魄', fars: '远见', arts: '源石技艺', know: '学识',
  will: '意志', fame: '声望', wealth: '财富'
};
function fameTier(v: number): string {
  if (v >= 35) return '扬名立万';
  if (v >= 15) return '声名显赫';
  if (v >= 5) return '初露锋芒';
  return '默默无闻';
}

export function startApp(doc: Document = document, win: Window = window): void {
  initLocale(win.location.search);
  const $ = (sel: string): HTMLElement => doc.querySelector(sel) as HTMLElement;
  const $$ = (sel: string): HTMLElement[] => Array.from(doc.querySelectorAll(sel)) as HTMLElement[];

  let life: State | null = null;
  let timer: number | null = null;
  let speed = 1;
  let paused = false;
  let finished = false;
  let autoRun = false;
  let archiveWritten = false;
  let dossierStyleIndex = 0;
let rendered = 0;
let renderedRev = 0;
let deltaTimer: number | null = null;
  let mapKey = '';
  let overlayKey = '';
  let pendingList: import('../types').Choice[] = [];
  let pendingSource: import('../types').Choice[] = [];
  let pendingOrig: number[] = [];
let pendingOk: boolean[] = [];
let pendingWhy: string[] = [];

  /* 字号：三档，存本地；桌面和手机共用。 */
  const FONT_LEVELS = ['normal', 'large', 'xlarge'] as const;
  let fontLevel: typeof FONT_LEVELS[number] = 'large';
  try {
    const saved = win.localStorage && win.localStorage.getItem('terra-font');
    if (saved && (FONT_LEVELS as readonly string[]).includes(saved)) fontLevel = saved as typeof FONT_LEVELS[number];
  } catch (err) { /* 隐私模式下 localStorage 可能不可用 */ }
  const applyFont = (level: typeof FONT_LEVELS[number]) => {
    fontLevel = level;
    const root = doc.documentElement;
    if (root && root.dataset) root.dataset.font = level;
    try { if (win.localStorage) win.localStorage.setItem('terra-font', level); } catch (err) { /* ignore */ }
  };
  applyFont(fontLevel);
  $$('[data-font-action]').forEach(btn => {
    btn.onclick = () => {
      const i = FONT_LEVELS.indexOf(fontLevel);
      const next = Math.max(0, Math.min(FONT_LEVELS.length - 1, i + Number(btn.dataset.fontAction || 0)));
      applyFont(FONT_LEVELS[next]);
    };
  });

  /* 出身地下拉 */
  const countrySel = $('#f-country') as HTMLSelectElement;
  for (const c of PLAYABLE_COUNTRIES) {
    const o = doc.createElement('option');
    o.value = c;
    o.textContent = c;
    countrySel.appendChild(o);
  }

  function careerHtml(): string {
    if (!life) return '';
    const p = life.careerProgress();
    if (!p) return '';
    const STAT = { vit: '体魄', fars: '远见', arts: '技艺', know: '学识', will: '意志', fame: '声望', wealth: '财富' } as Record<string, string>;
    const yearPct = Math.min(100, (p.years / p.need) * 100);
    const statPct = Math.min(100, (p.have / Math.max(1, p.needStat)) * 100);
    const ready = p.years >= p.need && p.have >= p.needStat;
    return p.tier >= 3 ? '' : `<div class="cb-block">
      <div class="cb-row"><span>下一级 ${p.next}</span><b>${p.years}/${p.need} 年</b></div>
      <div class="track cb-year"><i class="${ready ? 'ready' : ''}" style="width:${yearPct}%"></i></div>
      <div class="cb-row"><span>${STAT[p.statKey] || p.statKey}</span><b>${p.have}/${p.needStat}</b></div>
      <div class="track cb-stat"><i class="${p.have >= p.needStat ? 'ready' : ''}" style="width:${statPct}%"></i></div></div>`;
  }

  let miniCacheKey = '';
  let miniCacheHtml = '';

  function relationMiniHtml(): string {
    if (!life) return '';
    if (life.age < RELATION_OPEN_AGE) return '<div class="rel-mini rel-mini-locked"><div class="rel-mini-head"><span>人情网</span><b>未开放</b></div><div class="rel-mini-locked-text">' + RELATION_OPEN_AGE + ' 岁后开放</div></div>';
    const all = relationNodes();
    const layout = relationLayoutPoints(all);
    /* 2 + 1：全量显示；超过上限时优先家人、导师与高信任关系，标题显示 已显示 / 总数。 */
    const MAX_MINI = 8;
    const PRIORITY = ['father', 'mother', 'sibling', 'mentor', 'comrade', 'patron', 'student_friend', 'rhodes', 'traveler', 'old_reunion', 'rival', 'informed'];
    const picked = all.slice().sort((a, b) => {
      const pa = PRIORITY.indexOf(a.id), pb = PRIORITY.indexOf(b.id);
      if (pa !== pb) return (pa < 0 ? 99 : pa) - (pb < 0 ? 99 : pb);
      return b.trust - a.trust;
    }).slice(0, MAX_MINI);
    const nodes = all.filter(n => picked.includes(n));

    const cacheKey = life.seed + '|' + all.map(n => n.id + ':' + n.trust).join('|');
    if (cacheKey === miniCacheKey && miniCacheHtml) return miniCacheHtml;
    const R = 16, W = Math.sqrt(3) * R, H = 1.5 * R;
    const cx = 110, cy = 76;
    const at = (q: number, r: number) => ({ x: cx + W * (q + r / 2), y: cy + H * r });
    const dist = (q: number, r: number): number => Math.max(Math.abs(q), Math.abs(r), Math.abs(q + r));
    const ring: [number, number][] = [];
    for (let r = -2; r <= 2; r++) for (let q = -2; q <= 2; q++) if (dist(q, r) === 2) ring.push([q, r]);
    const cellAngle = (c: [number, number]): number => {
      const p = at(c[0], c[1]);
      return Math.atan2(p.y - cy, p.x - cx);
    };
    const angleDiff = (a: number, b: number): number => Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b)));
    const fullAngle = (id: string): number => {
      const idx = all.findIndex(x => x.id === id);
      const p = layout[idx] || { x: 500, y: 310 };
      return Math.atan2(p.y - 310, p.x - 500);
    };
    const near = (target: number, candidates: [number, number][]): [number, number] =>
      candidates.slice().sort((a, b) => angleDiff(cellAngle(a), target) - angleDiff(cellAngle(b), target))[0];
    const cellFor = new Map<string, [number, number]>();
    /* 按“国家”分块：同组关系连续放，不同组之间至少留一个空格，避免相邻不同色。 */
    const groupOf = (id: string): string => ['father', 'mother', 'sibling'].includes(id) ? 'family' : ['mentor', 'comrade', 'student_friend', 'rhodes', 'patron'].includes(id) ? 'work' : 'other';
    const groupColor: Record<string, string> = { family: '#d8a757', work: '#6ec9a7', other: '#8a989e' };
    const groups = ['family', 'work', 'other'].map(key => {
      const members = nodes.filter(n => groupOf(n.id) === key);
      let vx = 0, vy = 0;
      for (const n of members) { const a = fullAngle(n.id); vx += Math.cos(a); vy += Math.sin(a); }
      return { key, members, target: Math.atan2(vy, vx) };
    }).filter(g => g.members.length > 0);
    const ringSorted = ring.slice().sort((a, b) => cellAngle(a) - cellAngle(b));
    const ordered = groups.slice().sort((a, b) => a.target - b.target);
    const pattern: { key: string; member?: typeof nodes[number] }[] = [];
    for (const g of ordered) {
      for (const member of g.members) pattern.push({ key: g.key, member });
      pattern.push({ key: '__gap__' });
    }
    let bestOffset = 0, bestErr = Infinity;
    for (let off = 0; off < ringSorted.length; off++) {
      let err = 0, cursor = off;
      for (const g of ordered) {
        const c = ringSorted[(cursor + Math.floor(g.members.length / 2)) % ringSorted.length];
        err += angleDiff(cellAngle(c), g.target);
        cursor += g.members.length + 1;
      }
      if (err < bestErr) { bestErr = err; bestOffset = off; }
    }
    let cursor = bestOffset;
    for (const item of pattern) {
      if (item.key === '__gap__') { cursor++; continue; }
      const c = ringSorted[cursor % ringSorted.length];
      if (!item.member) continue;
      cellFor.set(item.member.id, c);
      cursor++;
    }
    for (const n of nodes) {
      if (cellFor.has(n.id)) continue;
      const c = ringSorted.find(d => !Array.from(cellFor.values()).some(v => v[0] === d[0] && v[1] === d[1]));
      if (c) cellFor.set(n.id, c);
    }
    const occupied = new Set<string>(['0,0']);
    nodes.forEach(n => { const c = cellFor.get(n.id)!; occupied.add(c[0] + ',' + c[1]); });
    const hexLine = (q: number, r: number, stroke: string): string => {
      const p = at(q, r);
      const nb: [number, number][] = [[0, 1], [-1, 1], [-1, 0], [0, -1], [1, -1], [1, 0]];
      let out = '';
      for (let i = 0; i < 6; i++) {
        const nq = q + nb[i][0], nr = r + nb[i][1];
        if (occupied.has(nq + ',' + nr)) continue;
        const a1 = Math.PI / 180 * (30 + 60 * i), a2 = Math.PI / 180 * (30 + 60 * (i + 1));
        out += '<line x1="' + (p.x + R * Math.cos(a1)).toFixed(1) + '" y1="' + (p.y + R * Math.sin(a1)).toFixed(1) + '" x2="' + (p.x + R * Math.cos(a2)).toFixed(1) + '" y2="' + (p.y + R * Math.sin(a2)).toFixed(1) + '" stroke="' + stroke + '" stroke-width="1.6"/>';
      }
      return out;
    };
    const hexAll = (x: number, y: number, stroke: string, width: number): string => {
      let out = '';
      for (let i = 0; i < 6; i++) {
        const a1 = Math.PI / 180 * (30 + 60 * i), a2 = Math.PI / 180 * (30 + 60 * (i + 1));
        out += '<line x1="' + (x + R * Math.cos(a1)).toFixed(1) + '" y1="' + (y + R * Math.sin(a1)).toFixed(1) + '" x2="' + (x + R * Math.cos(a2)).toFixed(1) + '" y2="' + (y + R * Math.sin(a2)).toFixed(1) + '" stroke="' + stroke + '" stroke-width="' + width + '"/>';
      }
      return out;
    };
    let svg = '<svg viewBox="0 0 220 152" class="rel-mini-map" aria-hidden="true">';
    svg += hexAll(cx, cy, '#b5ffd8', 2.2);
    nodes.forEach(n => { const c = cellFor.get(n.id)!; svg += hexLine(c[0], c[1], groupColor[groupOf(n.id)]); });
    let nets = '';
    nodes.forEach(n => {
      const p = at(cellFor.get(n.id)![0], cellFor.get(n.id)![1]);
      nets += '<line class="rel-mini-line" x1="' + cx + '" y1="' + cy + '" x2="' + p.x.toFixed(1) + '" y2="' + p.y.toFixed(1) + '"/>';
    });
    for (const [a, b] of [['father', 'mother'], ['mother', 'sibling'], ['father', 'sibling'], ['mentor', 'student_friend'], ['rhodes', 'traveler'], ['comrade', 'old_reunion']] as [string, string][]) {
      const ca = cellFor.get(a), cb = cellFor.get(b);
      if (ca && cb) {
        const pa = at(ca[0], ca[1]), pb = at(cb[0], cb[1]);
        nets += '<line class="rel-mini-thread" x1="' + pa.x.toFixed(1) + '" y1="' + pa.y.toFixed(1) + '" x2="' + pb.x.toFixed(1) + '" y2="' + pb.y.toFixed(1) + '"/>';
      }
    }
    svg += nets + '</svg>';
    const countLabel = nodes.length < all.length ? nodes.length + ' / ' + all.length + ' 个关系' : all.length + ' 个关系';
    const h = '<div class="rel-mini"><div class="rel-mini-head"><span>人情网</span><b>' + countLabel + '</b></div><div class="rel-mini-stage">' + svg + '</div><button type="button" class="rel-mini-open" data-rel-open>展开人情网</button></div>';
    miniCacheKey = cacheKey;
    miniCacheHtml = h;
    return h;
  }

  const RELATION_OPEN_AGE = 6;

  let lastDelta: Record<string, number> = {};

  function renderStats(delta?: Record<string, number>): void {
    if (!life) return;
    if (delta) lastDelta = delta;
    const career = careerHtml();
    $('#stats').innerHTML = career + Object.keys(STAT_LABEL).map(k => {
      const v = life!.stats[k as StatKey];
      const shown = k === 'wealth' ? (v >= 0 ? '+' + v : String(v)) : v;
      const pct = k === 'wealth' ? Math.min(100, Math.abs(v) * 8) : v;
      const d = lastDelta[k] || 0;
      const tag = d === 0 ? '' : (d > 0 ? `<i class="dl up">+${d}</i>` : `<i class="dl down">${d}</i>`);
      return `<div class="stat ${k}${d > 0 ? ' flash-up' : d < 0 ? ' flash-down' : ''}">
        <div class="row"><span>${STAT_LABEL[k]}${tag}${k === 'fame' ? `<i class="stat-tier">${fameTier(v)}</i>` : ''}</span><b>${shown}</b></div>
        <div class="track"><i style="width:${pct}%"></i></div>
      </div>`;
    }).join('') + relationMiniHtml();
    for (const b of $$('#stats [data-rel-open]')) {
      b.onclick = () => openRelations();
    }
  }

  const DUCHY_NAMES = new Set(VICTORIA_DUCHIES.map(d => d.name));
  function placeLabel(p: string): string {
    return p && DUCHY_NAMES.has(p) ? p + '·某座移动城市' : p;
  }

  function renderHeader(): void {
    if (!life) return;
    $('#h-name').textContent = life.name;
    $('#h-age').innerHTML = nixieDigits(life.age) + '<span class="h-unit"> 岁</span>';
    $('#h-year').innerHTML = (life.campaign ? '战役 · ' : '') + nixieDigits(life.year) + '<span class="h-unit"> 年 </span>' + nixieDigits(life.month || 1) + '<span class="h-unit"> 月</span>';
    const here = life.place
      ? life.country + (life.country === '谢拉格' && life.district && life.district !== life.place ? ' · ' + life.district : '') + ' · ' + placeLabel(life.place)
      : life.country;
    $('#h-country').textContent = (life.birthCountry !== life.country)
      ? life.birthCountry + ' → ' + here
      : here;
    const familyLabel = life.country === '谢拉格'
      ? (life.family ? (life.family === '山民' ? '山民' : life.family + '家') : '山民')
      : '';
    $('#h-estate').textContent = (familyLabel ? familyLabel + ' · ' : '') + life.estate;
    $('#h-race').textContent = life.race.n;
    $('#h-career').textContent = life.careerName() + (life.army ? ' · ' + life.army : '');
    const relBtn = $('#btn-relations') as HTMLButtonElement | null;
    if (relBtn) { relBtn.disabled = life.age < RELATION_OPEN_AGE; relBtn.title = life.age < RELATION_OPEN_AGE ? RELATION_OPEN_AGE + ' 岁后开放人情网' : '查看人情网'; }
    const inf = $('#h-inf');
    const lab = $('#h-inf-label');
    if (!life.infected) {
      lab.textContent = '未感染';
      inf.style.width = '0%';
      inf.className = 'ok';
    } else {
      lab.textContent = '感染 ' + Math.round(life.infection) + '%';
      inf.style.width = life.infection + '%';
      inf.className = life.infection > 60 ? '' : 'ok';
    }
    const gameEl = $('#game');
    gameEl.classList.toggle('in-campaign', !!life.campaign);
    gameEl.classList.toggle('critical', life.infected && life.infection >= 60);
    const key = life.country + '|' + (life.place || '') + '|' + (life.district || '') + '|' + life.year;
    const mapBox = $('#map-svg');
    if (mapBox) {
      if (key !== mapKey) {
        mapBox.innerHTML = renderMap(life, true);
        mapKey = key;
      }
      $('#map-year').innerHTML = nixieDigits(life.year) + '.' + nixieDigits(life.month || 1);
      $('#map-place').textContent = life.country + ' · ' + (life.place || '—');
    }
    const overlay = $('#map-overlay');
    if (overlay && !overlay.classList.contains('hidden')) {
      const box = $('#map-overlay-svg');
      if (box && overlayKey !== key) {
        box.innerHTML = renderMap(life);
        overlayKey = key;
      }
      $('#map-overlay-place').textContent = life.country + ' · ' + (life.place || '—') + ' · ' + life.year + '.' + (life.month || 1);
    }
  }

  function renderNew(): void {
    if (!life) return;
    const box = $('#log');
    if (life.logRev !== renderedRev) {
      box.innerHTML = '';
      rendered = 0;
      renderedRev = life.logRev;
    }
    for (let i = rendered; i < life.log.length; i++) {
      const e = life.log[i];
      const el = doc.createElement('div');
      el.className = 'entry k-' + e.kind;
      const yr = doc.createElement('div');
      yr.className = 'yr';
      yr.textContent = e.age === 0 ? '出生' : e.age + ' 岁 · ' + (e.month || 1) + '月';
      const p = doc.createElement('p');
      p.textContent = e.text;
      el.appendChild(yr);
      el.appendChild(p);
      box.appendChild(el);
    }
    rendered = life.log.length;
    box.scrollTop = box.scrollHeight;
  }


  let minInstalled = false;
  function installMinButton(): void {
    const box = $('#choice');
    if (!box || minInstalled) return;
    minInstalled = true;
    const btn = doc.createElement('button');
    btn.id = 'choice-min';
    btn.textContent = '收起';
    btn.title = '收起选择框（观察进度）';
    if (typeof (btn as any).setAttribute === 'function') (btn as any).setAttribute('aria-label', '收起选择框');
    btn.onclick = (ev) => {
      ev.stopPropagation();
      box.classList.toggle('collapsed');
      btn.textContent = box.classList.contains('collapsed') ? '展开' : '收起';
      if (typeof (btn as any).setAttribute === 'function') (btn as any).setAttribute('aria-label', box.classList.contains('collapsed') ? '展开选择框' : '收起选择框');
    };
    box.appendChild(btn);
  }

  function showChoice(ev = life!.pending): void {
    if (!life || !ev) return;
    const list = resolveChoices(ev, life);
    if (!list.length) {
      /* 兜底：没有任何可选项时直接跳过，绝不能让面板空着卡住 */
      life!.logYear('这件事没有下文。', 'event');
      life!.pending = null;
      renderNew();
      return;
    }
    /* 只 resolve 一次：选项函数可能洗牌并消耗 RNG；重复 resolve 会让回放错位 */
    const credit = creditOf(life);
    const base = list.map(c => ({
      c,
      ok: !c.req || !!c.req(life),
      why: c.reqText || '你还做不到这件事。',
      cost: choiceWealthCost(c)
    }));
    /* 财富 + 声望信用 >= 代价才能选；若全被卡住，则放行最便宜的一条，避免事件无解。 */
    const gate = base.map(r => r.ok && r.cost > 0 && life.stats.wealth + credit < r.cost);
    const rows = base.map((r, i) => {
      if (!gate[i]) return { c: r.c, ok: r.ok, why: r.why, orig: i };
      return { c: r.c, ok: false, why: '你拿不出这笔钱。', orig: i };
    });
    if (rows.length && !rows.some(r => r.ok)) {
      const cheapest = base.reduce((best, r, i) => (r.cost < base[best].cost ? i : best), 0);
      rows[cheapest] = { c: base[cheapest].c, ok: true, why: '', orig: cheapest };
    }
    /* 可选的排前面，置灰的排后面 */
    rows.sort((a, b) => Number(b.ok) - Number(a.ok));
    /* 低意志：全局非致命事件里遮住一个可选项的“身份”，但仍然能点。
       死亡选项和战役入口不遮，避免盲选送死/盲进战役。 */
    let maskedIdx = -1;
    if (life.stats.will < 25 && rows.length >= 3) {
      const maskable = rows.map((row, i) => ({ row, i })).filter(({ row }) => {
        if (!row.ok) return false;
        const src = String(row.c.r || '');
        if (/\.die\(/.test(src)) return false;
        if (/startCampaign/.test(src)) return false;
        return true;
      });
      if (maskable.length >= 3) {
        const evKey = (ev as any).id || ((life.campaign as any)?.id || '') + ':' + String((ev as any).text || '');
        const key = evKey + '|' + life.birthYear + '|' + life.year + '|' + life.month + '|' + life.place + '|' + life.career;
        let h = 2166136261;
        for (let i = 0; i < key.length; i++) h = Math.imul(h ^ key.charCodeAt(i), 16777619) >>> 0;
        maskedIdx = maskable[h % maskable.length].i;
      }
    }
    rows.forEach((row, i) => { (row as any).masked = i === maskedIdx; });
    pendingList = rows.map(r => r.c);
    pendingOrig = rows.map(r => r.orig);
    pendingSource = base.map(r => r.c);
    pendingOk = rows.map(r => r.ok);
    pendingWhy = rows.map(r => r.why);
    $('#choice-text').textContent = typeof ev.text === 'function' ? ev.text(life) : String(ev.text);
    const opts = $('#choice-opts');
    opts.innerHTML = '';
    rows.forEach((row, i) => {
      const c = row.c;
      const b = doc.createElement('button');
      if (!row.ok) b.className = 'off';
      if ((row as any).masked) {
        b.textContent = '你拿不定主意。（意志不足 25）';
        b.onclick = () => pick(i);
        opts.appendChild(b);
        return;
      }
      const meta = describeChoice(c, life);
      const label = row.ok ? (meta || '') : row.why;
      if (label) {
        const t = doc.createElement('span');
        t.className = 'ct';
        t.textContent = c.t;
        const m = doc.createElement('span');
        m.className = 'cm' + (meta.includes('☠') ? ' cm-dead' : meta.includes('⚠') ? ' cm-warn' : '');
        m.textContent = label;
        b.appendChild(t);
        b.appendChild(m);
      } else {
        b.textContent = c.t;
      }
      b.onclick = () => pick(i);
      opts.appendChild(b);
    });
    installMinButton();
    $('#choice').classList.remove('collapsed');
    const minBtn = $('#choice-min');
    if (minBtn) {
      minBtn.textContent = '收起';
      if (typeof (minBtn as any).setAttribute === 'function') (minBtn as any).setAttribute('aria-label', '收起选择框');
    }
    const selectableCount = rows.filter((row) => row.ok).length;
    const riskyCount = rows.filter((row) => row.ok && describeChoice(row.c, life).includes('☠')).length;
    updateAutoButton();
    $('#choice-risk').textContent = riskyCount ? `本页 ${riskyCount} 个选项可能死亡（${autoRun ? '全程自动' : '自动选择'}不规避）` : '';
    $('#choice').classList.remove('hidden');
  }

  function updateAutoButton(): void {
    const b = $('#choice-auto');
    b.textContent = autoRun ? t('ui.manual', '手动选择') : t('ui.autoFull', '全程自动');
    b.classList.toggle('on', autoRun);
  }

  function toggleAuto(): void {
    autoRun = !autoRun;
    updateAutoButton();
    if (autoRun && life && life.pending) autoPick();
  }

  function autoPick(): void {
    if (!life || !life.pending) return;
    const available = pendingList
      .map((c, i) => ({ i }))
      .filter(x => pendingOk[x.i]);
    if (available.length) pick(available[0].i);
  }

  function pick(i: number): void {
    if (!life) return;
    if (!pendingOk[i]) return;   // 置灰的选项点了不消耗任何东西
    const before: Record<string, number> = {};
    for (const k of Object.keys(STAT_LABEL)) before[k] = life.stats[k as StatKey];
    const r = choose(life, pendingOrig[i] ?? i, pendingSource);
    $('#choice').classList.add('hidden');
    const delta: Record<string, number> = {};
    for (const k of Object.keys(STAT_LABEL)) {
      const d = life.stats[k as StatKey] - before[k];
      if (d !== 0) delta[k] = d;
    }
    renderNew();
    renderStats(delta);
    renderHeader();
    if (deltaTimer !== null && typeof (win as any).clearTimeout === 'function') (win as any).clearTimeout(deltaTimer);
    deltaTimer = win.setTimeout(() => { lastDelta = {}; deltaTimer = null; if (life) renderStats(); }, 1800);
    if (r && r.dead) finish();
    else saveAutosave();
  }

  const overlayIds = ['#import', '#map-overlay', '#career-overlay', '#relations-overlay'];
  function overlayOpen(id: string): boolean {
    const el = $(id);
    return !!el && !el.classList.contains('hidden');
  }
  function anyOverlayOpen(): boolean {
    return overlayIds.some(overlayOpen);
  }

  function loop(): void {
    if (!life || finished || paused || life.pending) return;
    /* 任一全屏遮罩打开期间都不推进时间 */
    if (anyOverlayOpen()) return;
    const r = tick(life);
    renderNew();
    if (r.kind === 'death' || !life.alive) { finish(); return; }
    if (r.kind === 'event') {
      showChoice(r.ev);
      if (autoRun && life.pending) autoPick();
    }
    renderHeader();
    renderStats();
  }

  function restartTimer(): void {
    if (timer !== null) win.clearInterval(timer);
    timer = win.setInterval(loop, Math.max(90, Math.round(650 / speed)));
  }

  function setSpeed(n: number): void {
    speed = n;
    $$('[data-speed]').forEach(b => b.classList.toggle('on', Number(b.dataset.speed) === n));
    restartTimer();
  }

  function makeLifeFromForm(reroll = false): State {
    if (reroll) ($('#f-seed') as HTMLInputElement).value = '';
    const name = ($('#f-name') as HTMLInputElement).value.trim();
    const gender = (($('#f-gender') as HTMLSelectElement).value || undefined) as '男' | '女' | undefined;
    const country = ($('#f-country') as HTMLSelectElement).value || undefined;
    const seed = ($('#f-seed') as HTMLInputElement).value.trim()
      || makeSeed();
    const createOpts = { name: name || undefined, gender, country, seed };
    const s = createLife(createOpts);
    (s as any).__create = createOpts;
    return s;
  }

  function emblemSvg(country: string): string {
    const icon = country === '乌萨斯' ? MAP_ICON_URSUS : country === '维多利亚' ? MAP_ICON_VICTORIA : country === '谢拉格' ? MAP_ICON_KJERAG : '';
    if (icon) return '<img class="birth-emblem-img" src="' + icon + '" alt="' + country + ' 徽记">';
    const code = country === '乌萨斯' ? 'URSUS' : country === '维多利亚' ? 'VICTORIA' : country === '谢拉格' ? 'KJERAG' : 'TERRA';
    return '<svg viewBox="0 0 120 120" role="img" aria-label="' + country + ' 徽记">' +
      '<circle cx="60" cy="60" r="54" fill="none" stroke="currentColor" stroke-width="2" opacity=".45"/>' +
      '<circle cx="60" cy="60" r="45" fill="none" stroke="currentColor" stroke-width="1" opacity=".25" stroke-dasharray="3 5"/>' +
      '<path d="M60 16 L74 46 L104 50 L82 70 L88 100 L60 84 L32 100 L38 70 L16 50 L46 46 Z" fill="none" stroke="currentColor" stroke-width="2" opacity=".8"/>' +
      '<text x="60" y="65" text-anchor="middle" font-size="12" letter-spacing="1" fill="currentColor" font-family="monospace">' + code + '</text>' +
      '</svg>';
  }

  function showBirth(): void {
    if (!life) return;
    const place = life.place || life.district || life.birthCountry;
    $('#birth-emblem').innerHTML = emblemSvg(life.birthCountry);
    $('#birth-name').textContent = life.name;
    $('#birth-meta').textContent = life.birthYear + ' 年 · ' + life.birthCountry + ' · ' + place;
    const tags = $('#birth-tags');
    tags.innerHTML = '';
    const addTag = (text: string) => { const el = doc.createElement('span'); el.className = 'birth-tag'; el.textContent = text; tags.appendChild(el); };
    addTag('种族 · ' + life.race.n);
    addTag('阶层 · ' + life.estate);
    if (life.family) addTag('族属 · ' + (life.family === '山民' ? '山民' : life.family + '家'));
    addTag('性别 · ' + life.gender);
    const box = $('#birth-stats');
    box.innerHTML = '';
    for (const k of Object.keys(STAT_LABEL)) {
      const row = doc.createElement('div');
      row.className = 'birth-stat';
      const label = doc.createElement('span');
      label.textContent = STAT_LABEL[k];
      const val = doc.createElement('b');
      const v = life.stats[k as StatKey];
      val.textContent = k === 'wealth' ? (v >= 0 ? '+' + v : String(v)) : String(v);
      const track = doc.createElement('i');
      const pct = k === 'wealth' ? Math.min(100, Math.abs(v) * 8) : v;
      track.style.width = Math.max(0, Math.min(100, pct)) + '%';
      row.appendChild(label);
      row.appendChild(val);
      row.appendChild(track);
      box.appendChild(row);
    }
    $('#birth-seed').textContent = 'RECORD // ' + life.seed;
    $('#start').classList.add('hidden');
    $('#end').classList.add('hidden');
    $('#game').classList.add('hidden');
    $('#import').classList.add('hidden');
    $('#birth').classList.remove('hidden');
  }

  function startLife(reroll = false): void {
    clearAutosave();
    refreshContinueButton();
    life = makeLifeFromForm(reroll);
    showBirth();
  }

  function activateLife(s: State): void {
    life = s;
    rendered = 0;
    renderedRev = 0;
    if (deltaTimer !== null && typeof (win as any).clearTimeout === 'function') (win as any).clearTimeout(deltaTimer);
    deltaTimer = null;
    mapKey = '';
    overlayKey = '';
    finished = false;
    archiveWritten = false;
    paused = false;
    autoRun = false;
    updateAutoButton();
    speed = 1;
    $('#log').innerHTML = '';
    $('#seedbox').textContent = 'seed · ' + s.seed;
    $('#start').classList.add('hidden');
    $('#birth').classList.add('hidden');
    $('#import').classList.add('hidden');
    $('#archive').classList.add('hidden');
    $('#end').classList.add('hidden');
    $('#game').classList.remove('hidden');
    $('#btn-pause').textContent = '暂停';
    $('#btn-pause').classList.add('on');
    $$('[data-speed]').forEach(b => b.classList.toggle('on', b.dataset.speed === '1'));
    renderStats();
    renderHeader();
    renderNew();
    if (!s.alive) { finish(); return; }
    restartTimer();
    saveAutosave();
  }

  function confirmBirth(): void {
    if (!life) return;
    activateLife(life);
  }

  function replayAttempt(data: any, opts: any, doubleResolve = false): State {
    const s = createLife(opts);
    let i = 0, guard = 0;
    while (s.alive && i < data.choices.length && guard++ < 14000) {
      const r = tick(s);
      if (r.kind !== 'event') continue;
      let list = resolveChoices(r.ev, s);
      if (doubleResolve) list = resolveChoices(r.ev, s);
      if (!list.length) { s.pending = null; continue; }
      const want = data.choices[i];
      if (!want) break;
      if (want.id && want.id !== r.ev.id) throw new Error('回放事件不一致：期望 ' + want.id + '，实际 ' + r.ev.id);
      let idx = -1;
      if (want.choiceId) idx = list.findIndex((c, n) => (c.id || choiceIdFor(r.ev.id, n)) === want.choiceId);
      if (idx < 0) idx = list.findIndex(c => c.t === want.choice);
      if (idx < 0) throw new Error('回放选项不存在：' + r.ev.id + ' 中的「' + want.choice + '」');
      choose(s, idx, list);
      i++;
    }
    if (i !== data.choices.length) throw new Error('回放提前结束：只消费了 ' + i + '/' + data.choices.length + ' 个选择');
    return s;
  }

  function replayFromData(data: any): State {
    if (!data || typeof data.seed !== 'string' || typeof data.country !== 'string') {
      throw new Error('回放缺少 seed / country');
    }
    if (!Array.isArray(data.choices)) throw new Error('回放缺少 choices');
    const base = { country: data.country, seed: data.seed };
    const attempts: any[] = [];
    /* 新回放保存原始开局面板参数；旧回放则枚举几种创建语义。 */
    if (data.create) attempts.push(data.create);
    attempts.push(
      { seed: data.seed },
      { seed: data.seed, name: data.name, gender: data.gender },
      { ...base },
      { ...base, name: data.name, gender: data.gender },
      { ...base, birthYear: data.birthYear },
      { ...base, birthYear: data.birthYear, name: data.name, gender: data.gender }
    );
    let lastError: unknown = null;
    const legacyUI = !(Number(data.v) >= 2);
    const modes = legacyUI ? [true, false] : [false, true];
    for (const opts of attempts) {
      for (const doubleResolve of modes) {
        try { return replayAttempt(data, opts, doubleResolve); } catch (err) { lastError = err; }
      }
    }
    throw lastError instanceof Error ? lastError : new Error('回放无法重演');
  }

  const AUTOSAVE_KEY = 'terra-autosave-v1';
  function replaySnapshot(): any | null {
    if (!life) return null;
    return {
      v: 2,
      seed: life.seed,
      country: life.birthCountry,
      currentCountry: life.country,
      birthYear: life.birthYear,
      name: life.name,
      gender: life.gender,
      create: (life as any).__create,
      choices: life.trace.filter(t => t.choice).map(t => ({ id: t.eventId, choice: t.choice, choiceId: t.choiceId })),
      savedAt: Date.now()
    };
  }
  function saveAutosave(): void {
    if (!life || finished) return;
    const data = replaySnapshot();
    if (!data) return;
    try { win.localStorage?.setItem(AUTOSAVE_KEY, JSON.stringify(data)); } catch (err) { /* 隐私模式忽略 */ }
  }
  function readAutosave(): any | null {
    try {
      const raw = win.localStorage?.getItem(AUTOSAVE_KEY);
      if (!raw) return null;
      const data = JSON.parse(raw);
      return data && Array.isArray(data.choices) && typeof data.seed === 'string' ? data : null;
    } catch (err) { return null; }
  }
  function clearAutosave(): void {
    try { win.localStorage?.removeItem(AUTOSAVE_KEY); } catch (err) { /* ignore */ }
  }
  function refreshContinueButton(): void {
    const btn = $('#btn-continue');
    if (!btn) return;
    btn.classList.toggle('hidden', !readAutosave());
  }
  function continueSaved(): void {
    const data = readAutosave();
    if (!data) { refreshContinueButton(); return; }
    try {
      const s = replayFromData(data);
      activateLife(s);
      if (!s.alive) finish();
    } catch (err) {
      clearAutosave();
      refreshContinueButton();
      const btn = $('#btn-continue');
      if (btn) btn.textContent = '存档无法读取';
    }
  }

  const ARCHIVE_KEY = 'terra-archive-v1';
  interface ArchiveRecord {
    id: string; seed: string; name: string; birthYear: number; endYear: number; age: number;
    country: string; career: string; ending: string; styleIndex: number; achievements: string[];
    campaigns: string[]; score: number; date: string; replay: any;
  }
  function readArchive(): ArchiveRecord[] {
    try {
      const raw = win.localStorage?.getItem(ARCHIVE_KEY);
      if (!raw) return [];
      const data = JSON.parse(raw);
      return Array.isArray(data) ? data.filter(x => x && typeof x.name === 'string' && typeof x.seed === 'string') : [];
    } catch (err) { return []; }
  }
  function writeArchive(records: ArchiveRecord[]): void {
    try { win.localStorage?.setItem(ARCHIVE_KEY, JSON.stringify(records.slice(0, 40))); } catch (err) { /* ignore */ }
  }
  function recordArchive(e: ReturnType<typeof makeEnding>): void {
    if (!life || archiveWritten) return;
    const replay = replaySnapshot();
    if (!replay) return;
    const id = life.seed + ':' + life.year + ':' + e.title + ':' + life.trace.length;
    const records = readArchive();
    if (!records.some(x => x.id === id)) {
      records.unshift({
        id,
        seed: life.seed,
        name: life.name,
        birthYear: life.birthYear,
        endYear: life.year,
        age: life.age,
        country: life.country,
        career: life.careerName(),
        ending: e.title,
        styleIndex: dossierStyleIndex,
        achievements: achievementNames(life),
        campaigns: [...new Set((life.trace || []).filter(x => x.campaign).map(x => x.campaign as string))],
        score: e.score,
        date: new Date().toISOString(),
        replay
      });
      writeArchive(records);
    }
    archiveWritten = true;
  }
  function renderArchive(): void {
    const records = readArchive();
    const stats = $('#archive-stats');
    const list = $('#archive-list');
    if (!stats || !list) return;
    const endings = new Set(records.map(x => x.ending));
    const careers = new Set(records.map(x => x.career));
    const campaigns = new Set(records.flatMap(x => x.campaigns || []));
    const styles = new Set(records.map(x => x.styleIndex));
    const pips = Array.from({ length: 7 }, (_, i) =>
      '<span class="archive-pip' + (styles.has(i) ? ' on' : '') + '" title="档案样式 ' + (i + 1) + '">' + (i + 1) + '</span>'
    ).join('');
    stats.innerHTML =
      '<div class="archive-stat"><span>已归档</span><b>' + records.length + '</b><small>局</small></div>' +
      '<div class="archive-stat"><span>结局</span><b>' + endings.size + '</b><small>种</small></div>' +
      '<div class="archive-stat"><span>职业</span><b>' + careers.size + '</b><small>/ ' + Object.keys(CAREERS).length + '</small></div>' +
      '<div class="archive-stat"><span>战役</span><b>' + campaigns.size + '</b><small>/ ' + Object.keys(CAMPAIGNS).length + '</small></div>' +
      '<div class="archive-stat"><span>档案</span><b>' + styles.size + '</b><small>/ 7</small></div>' +
      '<div class="archive-stat archive-stat-styles"><span>样式收集</span><div class="archive-pips">' + pips + '</div></div>';
    if (!records.length) {
      list.innerHTML = '<p class="archive-empty">还没有归档记录。先玩完一局，陈列柜会记住这一生。</p>';
      return;
    }
    list.innerHTML = records.slice(0, 12).map(r => {
      const achv = (r.achievements || []).slice(0, 3).join(' · ');
      return '<div class="archive-record">' +
        '<div class="archive-record-main"><b>' + escHtml(r.name) + '</b><span>' + r.birthYear + ' — ' + r.endYear + ' · ' + r.age + ' 岁</span></div>' +
        '<div class="archive-record-tag">' + escHtml(r.ending) + '</div>' +
        '<div class="archive-record-meta">' + escHtml(r.career) + ' · ' + escHtml(r.country) + ' · STYLE ' + (r.styleIndex + 1) + (achv ? ' · ' + escHtml(achv) : '') + '</div>' +
        '</div>';
    }).join('');
  }
  function openArchive(): void {
    $('#start').classList.add('hidden');
    $('#birth').classList.add('hidden');
    $('#end').classList.add('hidden');
    $('#import').classList.add('hidden');
    $('#archive').classList.remove('hidden');
    renderArchive();
  }
  function closeArchive(): void {
    $('#archive').classList.add('hidden');
    $('#start').classList.remove('hidden');
    refreshContinueButton();
  }
  function clearArchive(): void {
    if (typeof win.confirm === 'function' && !win.confirm('清空档案陈列柜？此操作不可撤销。')) return;
    try { win.localStorage?.removeItem(ARCHIVE_KEY); } catch (err) { /* ignore */ }
    renderArchive();
  }

  function openImport(): void {
    $('#start').classList.add('hidden');
    $('#birth').classList.add('hidden');
    $('#end').classList.add('hidden');
    $('#game').classList.add('hidden');
    $('#archive').classList.add('hidden');
    $('#import').classList.remove('hidden');
    $('#import-msg').textContent = '';
  }

  function closeImport(): void {
    $('#import').classList.add('hidden');
    $('#start').classList.remove('hidden');
  }

  function runImport(): void {
    const msg = $('#import-msg');
    try {
      const raw = ($('#import-json') as HTMLTextAreaElement).value.trim();
      if (!raw) throw new Error('请先粘贴回放 JSON');
      const data = JSON.parse(raw);
      const s = replayFromData(data);
      activateLife(s);
      if (!s.alive) finish();
      msg.textContent = '';
    } catch (err) {
      msg.textContent = '导入失败：' + ((err as Error).message || String(err));
    }
  }

  /* 正式上线样式：form / telegram / personnel / field */
  const ACTIVE_DOSSIER_STYLES = 7;
  const DOSSIER_STYLES = [
    { key: 'form', name: '公民档案' },
    { key: 'telegram', name: '加密电报' },
    { key: 'personnel', name: '人事密档' },
    { key: 'field', name: '地籍图' },
    { key: 'criminal', name: '犯罪背景调查' },
    { key: 'orderform', name: '喀兰贸易订单' },
    { key: 'medical', name: '诊断记录' }
  ] as const;

  function renderDossier(e: ReturnType<typeof makeEnding>): void {
    if (!life) return;
    const box = $('#e-dossier');
    if (!box) return;
    const esc = (v: unknown): string => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[c] as string));
    const family = life.family ? (life.family === '山民' ? '山民' : life.family + '家') : (life.estate === '贵族' ? '贵族之家' : life.estate === '贫民' ? '贫苦人家' : '平民之家');
    const birthPlace = life.birthCountry + (life.birthDistrict ? '·' + life.birthDistrict : '');
    const seq: string[] = [];
    for (const x of life.log) {
      if (x.kind !== 'milestone') continue;
      const m = /你转行了：(.+?) → (.+)/.exec(x.text);
      if (m) { if (seq[seq.length - 1] !== m[1]) seq.push(m[1]); if (seq[seq.length - 1] !== m[2]) seq.push(m[2]); }
    }
    if (!seq.length) seq.push(life.careerName());
    const traces = (life.trace || []).filter(x => x.choice);
    const PIVOT = /conscript|army_pick|army_rebellion|army_bloodpeak|war_front|ursus_officer|ursus_purge|blade_select|blade_trial|blade_after_empire|blade_rebel_legion|blade_chernobog|blade_1102/;
    const MAJOR = /campaign|army|war|battle|conscript|blade|rebel|revolution|coup|marriage|wedding|child|birth|family_loss|death|kill|infect|catastrophe|plague|famine|migrat|move|exile|career|promote|school|student|mine|strike|refugee|wound|injury|sick|disease|失踪|死亡|战役/i;
    const resultFor = (x: typeof traces[number]): string => {
      const marker = '▸ ' + (x.choice || '');
      let idx = -1;
      for (let i = life.log.length - 1; i >= 0; i--) {
        const l = life.log[i];
        if (l.kind === 'choice' && l.text === marker) { idx = i; break; }
      }
      if (idx >= 0) {
        for (let i = idx + 1; i < Math.min(life.log.length, idx + 6); i++) {
          const l = life.log[i];
          if (l.kind === 'choice' && l.text && !l.text.startsWith('▸')) return l.text;
        }
      }
      return x.choice || '—';
    };
    const narrativeFor = (x: typeof traces[number]): string => {
      if (x.campaign) {
        for (let i = life.log.length - 1; i >= 0; i--) {
          const l = life.log[i];
          if (l.kind === 'event' && l.age === x.age && l.text) return l.text;
        }
      }
      const result = resultFor(x);
      if (result && result !== x.choice) return result;
      for (let i = life.log.length - 1; i >= 0; i--) {
        const l = life.log[i];
        if (l.kind === 'event' && l.age === x.age && l.year === x.year && l.text) return l.text;
      }
      return '';
    };
    const ranked = traces.map((x, i) => {
      let score = 0;
      if (x.campaign) score += 100;
      if (PIVOT.test(x.eventId)) score += 80;
      if (MAJOR.test(x.eventId)) score += 50;
      if (i === 0) score += 8;
      if (i === traces.length - 1) score += 20;
      score += Math.min(10, x.age / 10);
      return { x, i, score };
    }).sort((a, b) => b.score - a.score || b.i - a.i);
    const selected: typeof traces = [];
    const seenCampaign = new Set<string>();
    for (const item of ranked) {
      if (selected.length >= 4) break;
      if (!narrativeFor(item.x)) continue;
      if (item.x.campaign) {
        if (seenCampaign.has(item.x.campaign)) continue;
        seenCampaign.add(item.x.campaign);
      }
      if (selected.some(y => y.eventId === item.x.eventId && y.year === item.x.year)) continue;
      selected.push(item.x);
    }
    const highlights: { age: number; text: string }[] = [];
    const addHighlight = (age: number, text: string) => {
      const clean = (() => {
        const stripped = text.replace(/[（(]第\d+阶段[）)]/g, '').trim();
        if (stripped.length <= 180) return stripped;
        text = stripped;
        const head = text.slice(0, 180);
        const m = head.match(/^[\s\S]*[。！？.!?]/);
        return m && m[0].length >= 50 ? m[0].replace(/[\s]+$/, '') : head;
      })();
      if (!clean || highlights.some(h => h.age === age && h.text === clean)) return;
      highlights.push({ age, text: clean });
    };
    for (const x of selected) addHighlight(x.age, narrativeFor(x));
    const milestones = life.log.filter(l => l.kind === 'milestone' && l.text && /转行|升了一级|加入了|退役|结婚|孩子|离开|迁|失踪|伤|编制没有了/.test(l.text) && !/你死了|出生|编年史/.test(l.text)).slice(-2);
    for (const l of milestones) addHighlight(l.age, l.text);
    if (highlights.length < 6) {
      for (const item of ranked) {
        if (highlights.length >= 6) break;
        if (selected.includes(item.x)) continue;
        addHighlight(item.x.age, narrativeFor(item.x));
      }
    }
    highlights.sort((a, b) => a.age - b.age);
    const camps = [...new Set((life.trace || []).filter(x => x.campaign).map(x => x.campaign))] as string[];
    const rels = relationNodes().slice(0, 4);
    const deathLine = life.alive ? '记录仍在继续。' : (life.deathCause || '未记录');
    const historyEnded = !life.alive && life.deathCause === '此后的事，史书上还没有写';
    const statusShort = life.alive ? 'ACTIVE' : historyEnded ? 'UNRECORDED' : 'DECEASED';
    /* 01/02 随机：按本局 seed 稳定选择，导出/重绘不会换样式；URL ?style=0/1 可临时覆盖 */
    const styleParam = new URLSearchParams(win.location.search || '').get('style');
    const forcedStyle = styleParam === null || styleParam === '' ? NaN : Number(styleParam);
    const seedStr = String((life as any).seed || '') + '|' + life.birthYear + '|' + life.name;
    let styleHash = 0;
    for (let i = 0; i < seedStr.length; i++) styleHash = (styleHash * 31 + seedStr.charCodeAt(i)) | 0;
    const styleIndex = (Number.isInteger(forcedStyle) && forcedStyle >= 0 && forcedStyle < DOSSIER_STYLES.length) ? forcedStyle : (Math.abs(styleHash) % ACTIVE_DOSSIER_STYLES);
    dossierStyleIndex = styleIndex;
    const style = DOSSIER_STYLES[styleIndex];
    const choiceList = (cls: string) => highlights.length
      ? '<ul class="' + cls + '">' + highlights.map(x => '<li><b>' + x.age + ' 岁</b><span>' + esc(x.text) + '</span></li>').join('') + '</ul>'
      : '<p class="ds-muted">这一生没有留下被记录的选择。</p>';
    const relShort = (name: string): string => {
      const parts = name.split('·').map(x => x.trim()).filter(Boolean);
      if (parts.length >= 3) return parts[0] + '·' + parts[parts.length - 1];
      return name;
    };
    const relLine = rels.length ? rels.map(r => relShort(r.name) + ' · ' + r.role).join('、') : '没有留下能被记下的人';
    const contactHtml = rels.length
      ? '<div class="doc-field doc-contact"><span>接触</span><b>' + rels.map(r => '<span>' + esc(relShort(r.name)) + ' · ' + esc(r.role) + '</span>').join('') + '</b></div>'
      : '';
    const relBlock = rels.length ? '<div class="ds-rel-line"><span>RELATIONS</span>' + esc(relLine) + '</div>' : '';
    const careerLine = seq.slice(0, 4).join(' → ') + (life.army ? ' · ' + life.army : '');
    const campLine = camps.length ? '亲历 ' + camps.length + ' 场战役' : '未亲历战役';
    const baseHead = '泰拉历 ' + life.birthYear + ' — ' + life.year + ' ／ ' + life.age + ' 岁';
    const no = String(Math.abs(styleIndex * 7919 + life.birthYear + life.age)).padStart(5, '0');
    const COUNTRY_LOGOS: Record<string, string> = { '乌萨斯': MAP_ICON_URSUS, '维多利亚': MAP_ICON_VICTORIA, '谢拉格': MAP_ICON_KJERAG };
    const factionDefs = [
      { key: 'rhodes', src: FACTION_LOGOS.rhodes, active: life.career === '干员' },
      { key: 'reunion', src: FACTION_LOGOS.reunion, active: life.career === '整合运动' },
      { key: 'deep_pool', src: FACTION_LOGOS.deep_pool, active: life.career === '深池' }
    ];
    /* 主章只认“当前职业阵营”；离开后只剩履历里的旧身份，不再盖主章 */
    const activeFactions = factionDefs.filter(f => f.active && f.src);
    const mainFaction = activeFactions[0];
    const countryNames = [...new Set([...(life.countryHistory || []), life.birthCountry, life.country].filter(Boolean))].filter(c => COUNTRY_LOGOS[c]);
    const secondaryStamps: { src: string; tilt: number; label?: string }[] = [];
    let mainStamp = '';
    let mainStampLabel = '';
    if (mainFaction) {
      mainStamp = mainFaction.src;
      mainStampLabel = mainFaction.key;
      for (const f of activeFactions) if (f.key !== mainFaction.key) secondaryStamps.push({ src: f.src, tilt: secondaryStamps.length % 2 ? 2 : -2, label: f.key });
      for (const c of countryNames) secondaryStamps.push({ src: COUNTRY_LOGOS[c], tilt: secondaryStamps.length % 2 ? 2 : -2, label: c });
    } else {
      const mainCountry = [life.country, life.birthCountry].find(c => COUNTRY_LOGOS[c]) || countryNames[0];
      mainStamp = COUNTRY_LOGOS[mainCountry] || '';
      mainStampLabel = mainCountry || '';
      for (const c of countryNames) if (c !== mainCountry) secondaryStamps.push({ src: COUNTRY_LOGOS[c], tilt: secondaryStamps.length % 2 ? 2 : -2, label: c });
    }
    /* 真实历史阵营：加入过才盖章，且不当主章 */
    const historyFactionDefs = [
      { key: 'rhodes', flag: 'rhodes_join', src: FACTION_LOGOS.rhodes },
      { key: 'reunion', flag: 'reunion', src: FACTION_LOGOS.reunion },
      { key: 'deep_pool', flag: 'deep_pool', src: FACTION_LOGOS.deep_pool }
    ];
    for (const f of historyFactionDefs) {
      if (!life.has(f.flag) || !f.src) continue;
      if (mainFaction && f.key === mainFaction.key) continue;
      if (secondaryStamps.some(x => x.src === f.src)) continue;
      secondaryStamps.push({ src: f.src, tilt: secondaryStamps.length % 2 ? 3 : -3, label: f.key });
    }
    const stampSecondaries = secondaryStamps.slice(0, 3);
    const auditFlags = ['rhodes_join', 'reunion', 'deep_pool'].filter(f => life.has(f)).join(',');
    const achNames = achievementNames(life).slice(0, 6);
    const profilePts = (['vit','fars','arts','know','will','fame','wealth'] as const).map((k, i) => (18 + i * 52) + ',' + (76 - Math.min(100, Math.max(0, (life.stats as any)[k])) * 0.55)).join(' ');
    const relSvg = (function () {
      const ppl = relationNodes();
      const pts = relationLayoutPoints(ppl);
      const cx = 500, cy = 310;
      const byId = new Map(ppl.map((n, i) => [n.id, pts[i]]));
      let lines = '<g stroke="rgba(190,225,245,.48)" stroke-width="5" stroke-dasharray="12 10">';
      for (const pt of pts) lines += '<line x1="' + cx + '" y1="' + cy + '" x2="' + pt.x.toFixed(1) + '" y2="' + pt.y.toFixed(1) + '"/>';
      lines += '</g><g stroke="rgba(210,240,255,.28)" stroke-width="4" stroke-dasharray="4 8">';
      const threads: [string, string][] = [['father', 'mother'], ['mother', 'sibling'], ['father', 'sibling'], ['mentor', 'student'], ['mentor', 'rhodes'], ['rhodes', 'traveler'], ['comrade', 'rival'], ['old_reunion', 'comrade']];
      for (const [a, b] of threads) {
        const pa = byId.get(a), pb = byId.get(b);
        if (pa && pb) lines += '<line x1="' + pa.x.toFixed(1) + '" y1="' + pa.y.toFixed(1) + '" x2="' + pb.x.toFixed(1) + '" y2="' + pb.y.toFixed(1) + '"/>';
      }
      lines += '</g>';
      const hex = (x: number, y: number, r: number): string => {
        const pts = [];
        for (let i = 0; i < 6; i++) { const a = Math.PI / 3 * i - Math.PI / 2; pts.push((x + Math.cos(a) * r).toFixed(1) + ',' + (y + Math.sin(a) * r).toFixed(1)); }
        return pts.join(' ');
      };
      const figure = (x: number, y: number): string =>
        '<circle cx="' + x.toFixed(1) + '" cy="' + (y - 8).toFixed(1) + '" r="7" fill="none" stroke="#d8eef8" stroke-width="3"/>' +
        '<path d="M' + (x - 13).toFixed(1) + ' ' + (y + 13).toFixed(1) + ' Q' + x.toFixed(1) + ' ' + (y - 2).toFixed(1) + ' ' + (x + 13).toFixed(1) + ' ' + (y + 13).toFixed(1) + '" fill="none" stroke="#d8eef8" stroke-width="3" stroke-linecap="round"/>';
      const node = (o: RelationNode, x: number, y: number, center = false) => {
        const nm = o.name.length > 9 ? o.name.slice(0, 8) + '…' : o.name;
        const r = center ? 34 : 30;
        return '<g><polygon points="' + hex(x, y, r) + '" fill="rgba(18,43,68,.94)" stroke="rgba(215,243,255,.85)" stroke-width="4"/>' + figure(x, y) +
          (center ? '' : '<text x="' + x.toFixed(1) + '" y="' + (y + 58).toFixed(1) + '" fill="#cfe6f2" font-size="20" text-anchor="middle" font-family="Consolas,monospace">' + esc(nm) + '</text>' +
            '<text x="' + x.toFixed(1) + '" y="' + (y + 82).toFixed(1) + '" fill="#94b7c9" font-size="16" text-anchor="middle" font-family="Consolas,monospace">信任 ' + o.trust + '</text>') + '</g>';
      };
      let nodes = node({ id: 'self', name: 'SELF', role: 'SELF', avatar: 'SELF', trust: 99, desc: '' }, cx, cy, true);
      ppl.forEach((o, i) => nodes += node(o, pts[i].x, pts[i].y));
      return '<svg class="doc3-relmap" viewBox="0 0 1000 620" preserveAspectRatio="xMidYMid meet" aria-hidden="true">' + lines + nodes + '</svg>';
    })();
    const radarSvg = (() => {
      const keys: [string, keyof typeof life.stats][] = [['VIT','vit'],['FAR','fars'],['ART','arts'],['KNO','know'],['WIL','will'],['FAM','fame']];
      const cx = 76, cy = 76, R = 52;
      const pt = (i: number, v: number) => { const a = Math.PI * 2 * i / 6 - Math.PI / 2; const rr = R * Math.min(1, Math.max(0, v) / 100); return [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]; };
      const ring = (k: number) => '<polygon points="' + keys.map((_, i) => pt(i, 100 * k).join(',')).join(' ') + '" fill="none" stroke="rgba(190,225,245,.22)" stroke-width="1.2"/>';
      const axes = keys.map((_, i) => { const [x, y] = pt(i, 100); return '<line x1="' + cx + '" y1="' + cy + '" x2="' + x.toFixed(1) + '" y2="' + y.toFixed(1) + '" stroke="rgba(190,225,245,.18)" stroke-width="1"/>'; }).join('');
      const data = keys.map(([_, k], i) => pt(i, Number((life.stats as any)[k]) || 0).join(',')).join(' ');
      const labels = keys.map(([l], i) => { const [x, y] = pt(i, 118); return '<text x="' + x.toFixed(1) + '" y="' + (y + 3).toFixed(1) + '" fill="#a9c8d8" font-size="13" text-anchor="middle" font-family="Consolas,monospace">' + l + '</text>'; }).join('');
      return '<div class="doc3-radar-wrap"><div class="doc3-radar-title">ABILITY / 六维</div><svg class="doc3-radar" viewBox="0 0 152 152" aria-hidden="true">' + ring(1) + ring(.66) + ring(.33) + axes + '<polygon points="' + data + '" fill="rgba(160,220,245,.16)" stroke="rgba(220,246,255,.9)" stroke-width="2"/>' + labels + '</svg></div>';
    })();
    const miniMapHtml = renderMap(life, true);
    const barKeys: [string, keyof typeof life.stats][] = [['体魄','vit'],['远见','fars'],['技艺','arts'],['学识','know'],['意志','will'],['声望','fame'],['财富','wealth']];
    const barSvg = (() => {
      const rows = barKeys.map(([label, key], i) => {
        const raw = Number((life.stats as any)[key]) || 0;
        const pct = key === 'wealth' ? Math.min(100, Math.abs(raw) * 8) : Math.min(100, Math.max(0, raw));
        const y = 16 + i * 19;
        return '<text x="0" y="' + (y + 6) + '" fill="#cfe7f3" font-size="7" font-family="Consolas,monospace">' + label + '</text>' +
          '<rect x="30" y="' + y + '" width="88" height="7" fill="rgba(200,235,250,.18)"/>' +
          '<rect x="30" y="' + y + '" width="' + (88 * pct / 100).toFixed(1) + '" height="7" fill="rgba(232,250,255,.9)"/>' +
          '<text x="144" y="' + (y + 6) + '" fill="#edf9ff" font-size="7" text-anchor="end" font-family="Consolas,monospace">' + (key === 'wealth' ? (raw >= 0 ? '+' : '') + raw : raw) + '</text>';
      }).join('');
      return '<svg viewBox="0 0 148 152" aria-hidden="true">' + rows + '</svg>';
    })();
    const barsHtml = '<div class="doc3-bars"><div class="doc3-bars-title">ABILITY / 能力值</div>' + barSvg + '</div>';
    let html = '';
    const fieldRow = (k: string, v: string | number, cls = ''): string =>
      '<div class="doc-field' + (cls ? ' ' + cls : '') + '"><span>' + esc(k) + '</span><b>' + esc(v) + '</b></div>';
    const ATTRS: [string, keyof typeof life.stats][] = [['VIT', 'vit'], ['FAR', 'fars'], ['ART', 'arts'], ['KNO', 'know'], ['WIL', 'will'], ['FAM', 'fame'], ['WEA', 'wealth']];
    const timeline = (life.statTimeline || []).slice(-3).filter(x => x.age < life.age);
    const series = [...timeline, { age: life.age, stats: { ...life.stats } }];
    const seriesColors = ['#a9cfae', '#6da675', '#3f7a4c', '#28523a'];
    const chartX0 = 28, chartX1 = 128, chartY0 = 10, chartY1 = 64;
    const catX = (i: number): number => chartX0 + (chartX1 - chartX0) * i / 6;
    const valY = (v: number): number => chartY1 - (chartY1 - chartY0) * Math.max(0, Math.min(100, Number(v) || 0)) / 100;
    const seriesLines = series.map((s, si) => {
      const color = seriesColors[Math.max(0, seriesColors.length - series.length + si)];
      const pts = ATTRS.map(([, key], i) => catX(i).toFixed(1) + ',' + valY((s.stats as Record<string, number>)[key]).toFixed(1)).join(' ');
      return '<polyline points="' + pts + '" fill="none" stroke="' + color + '" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round"/>';
    }).join('');
    const chartLabels = ATTRS.map(([label], i) => '<text x="' + catX(i).toFixed(1) + '" y="73" text-anchor="middle" class="chart-attr">' + label + '</text>').join('');
    const chartTicks = [0, 25, 50, 75, 100].map(v => '<text x="24" y="' + (valY(v) + 1.5).toFixed(1) + '" text-anchor="end" class="chart-num">' + v + '</text>').join('');
    const chartGrid = [12.5, 25, 37.5, 50, 62.5, 75, 87.5].map(v => '<line x1="' + chartX0 + '" y1="' + valY(v).toFixed(1) + '" x2="' + chartX1 + '" y2="' + valY(v).toFixed(1) + '" class="chart-grid"/>').join('') +
      ATTRS.map((_, i) => '<line x1="' + catX(i).toFixed(1) + '" y1="' + chartY0 + '" x2="' + catX(i).toFixed(1) + '" y2="' + chartY1 + '" class="chart-grid"/>').join('');
    const legend = series.map((s, si) => {
      const color = seriesColors[Math.max(0, seriesColors.length - series.length + si)];
      return '<span><i style="background:' + color + '"></i>' + (s.age === life.age ? 'FINAL' : 'A' + s.age) + '</span>';
    }).join('');
    const statChart = '<div class="doc1-chart-legend">' + legend + '</div><svg viewBox="0 0 136 78" class="doc1-linechart" aria-hidden="true">' +
      '<line x1="' + chartX0 + '" y1="64" x2="' + chartX1 + '" y2="64" class="chart-axis"/><line x1="' + chartX0 + '" y1="10" x2="' + chartX0 + '" y2="64" class="chart-axis"/>' +
      chartGrid + seriesLines + chartLabels + chartTicks + '</svg>';
    const eventListHtml = highlights.length
      ? '<ul class="doc-events-list">' + highlights.map(x => '<li><b>' + x.age + ' 岁</b><span>' + esc(x.text) + '</span></li>').join('') + '</ul>'
      : '<p class="doc-empty">这一生没有留下被记录的选择。</p>';
    const docPhoto = '<span class="doc-photo" aria-hidden="true"></span>';
    const underNovel = `<div class="doc1-under-page">PUBLIC DOMAIN EXCERPT / THE TIME MACHINE / H. G. WELLS</div><p>The Time Traveller (for so it will be convenient to speak of him) was expounding a recondite matter to us. His grey eyes shone and twinkled, and his usually pale face was flushed and animated. The fire burned brightly, and the soft radiance of the incandescent lights in the lilies of silver caught the bubbles that flashed and passed in our glasses.</p><p>Our chairs, being his patents, embraced and caressed us rather than submitted to be sat upon, and there was that luxurious after-dinner atmosphere when thought roams gracefully free of the trammels of precision. And he put it to us in this way—marking the points with a lean forefinger—as we sat and lazily admired his earnestness over this new paradox (as we thought it) and his fecundity.</p><p>“You must follow me carefully. I shall have to controvert one or two ideas that are almost universally accepted. The geometry, for instance, they taught you at school is founded on a misconception.”</p><p>“Is not that rather a large thing to expect us to begin upon?” said Filby, an argumentative person with red hair.</p><p>“I do not mean to ask you to accept anything without reasonable ground for it. You will soon admit as much as I need from you. You know of course that a mathematical line, a line of thickness nil, has no real existence. They taught you that? Neither has a mathematical plane. These things are mere abstractions.”</p><p>“That is all right,” said the Psychologist.</p><p>“Nor, having only length, breadth, and thickness, can a cube have a real existence.”</p><p>“There I object,” said Filby. “Of course a solid body may exist. All real things—”</p><p>“So most people think. But wait a moment. Can an instantaneous cube exist?”</p><div class="doc1-under-page">PAGE 02 / TRANSCRIPT CONTINUED / CENTRAL REGISTRY</div><p>“Clearly,” the Time Traveller proceeded, “any real body must have extension in four directions: it must have Length, Breadth, Thickness, and—Duration. But through a natural infirmity of the flesh, which I will explain to you in a moment, we incline to overlook this fact. There are really four dimensions, three which we call the three planes of Space, and a fourth, Time.”</p><p>“There is no difference between Time and any of the three dimensions of Space except that our consciousness moves along it. But some philosophical people have been asking why three dimensions particularly—why not another direction at right angles to the other three?—and have even tried to construct a Four-Dimension geometry.”</p><p>“I have been at work upon this geometry of Four Dimensions for some time. Some of my results are curious. For instance, here is a portrait of a man at eight years old, another at fifteen, another at seventeen, another at twenty-three, and so on. All these are evidently sections, as it were, Three-Dimension representations of his Four-Dimension being, which is a fixed and unalterable thing.”</p><p>The Time Traveller paused, and looked at his audience. The Psychologist seemed about to speak, but changed his mind. The Medical Man looked at the Time Traveller as if he were a patient. The Very Young Man, who had been staring at the fire, suddenly looked up.</p>`;
    /* 档案只留可读摘要：去掉战役阶段标记，过长正文截断 */
  const briefEvent = (text: string): string => {
    let s = String(text || '').replace(/（第\s*\d+\s*阶段）/g, '').replace(/^▶\s*/, '').trim();
    if (s.length <= 60) return s;
    let cut = 0;
    const re = /[。！？!?]/g;
    let m: RegExpExecArray | null;
    while ((m = re.exec(s)) && m.index < 60) cut = m.index + 1;
    s = cut > 0 ? s.slice(0, cut) : s.slice(0, 58).replace(/[，、；：]$/, '') + '…';
    return s;
  };
  const clipAtSentence = (text: string, max: number, min = 40): string => {
    if (text.length <= max) return text;
    const head = text.slice(0, max);
    const m = head.match(/^[\s\S]*[。！？.!?]/);
    if (m && m[0].length >= min) return m[0].replace(/[\s]+$/, '');
    const cut = Math.max(head.lastIndexOf('，'), head.lastIndexOf('、'), head.lastIndexOf('；'));
    return cut >= min ? head.slice(0, cut) : head;
  };
  const shortEvents = highlights.slice(0, 4).map(x => ({ age: x.age, text: briefEvent(x.text) }));
  const doc3Events = highlights.slice(0, 4).map(x => ({ age: x.age, text: clipAtSentence(x.text.replace(/…+$/, ''), 150) }));
  const doc3EventListHtml = doc3Events.length
    ? '<ul class="doc-events-list">' + doc3Events.map(x => '<li><b>' + x.age + ' 岁</b><span>' + esc(x.text) + '</span></li>').join('') + '</ul>'
    : '<p class="doc-empty">这一生没有留下被记录的选择。</p>';
    if (style.key === 'form') {
      html = '<div class="doc1" data-flags="' + auditFlags + '">' +
        '<svg class="doc1-warp-svg" width="0" height="0" aria-hidden="true"><defs><filter id="sticky-warp" x="-6%" y="-6%" width="112%" height="112%"><feTurbulence type="fractalNoise" baseFrequency="0.035 0.09" numOctaves="2" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="1.9" xChannelSelector="R" yChannelSelector="G"/></filter></defs></svg>' +
        '<div class="doc1-under" aria-hidden="true">' +
          '<span class="doc1-under-k">TERRA CIVIL ARCHIVE // ORIGIN COPY</span>' +
          '<b class="doc1-under-name">PERSONNEL RECORD</b>' +
          '<span class="doc1-under-meta">FILE NO. ' + no + ' / CLASSIFIED INTERNAL / SEALED</span>' +
          '<div class="doc1-under-body">' + underNovel + '</div>' +
          '<i></i><i></i><span class="doc1-under-line">SUBJECT: CIVIL FILE 01894 &nbsp; ISSUED: ' + life.birthYear + '</span><span class="doc1-under-line">CENTRAL REGISTRY / DO NOT REMOVE FROM ARCHIVE / PAGE 01 OF 04</span><span class="doc1-under-mark">ARCHIVE COPY</span></div>' +
        '<div class="doc1-back" aria-hidden="true">' +
          '<span class="doc1-back-kicker">LABORATORY REPORT // SEALED FILE</span><span class="doc1-mat-holes"></span><span class="doc1-mat-square"></span>' +
          '<span class="doc1-back-no"><em>NO.</em><b>' + (styleIndex + 1) + '</b></span>' +
          '<span class="doc1-back-v">CONFIDENTIAL / CIVIL ARCHIVE / ' + esc(baseHead) + '</span>' +
        '</div>' +
        '<div class="doc1-paper">' +
          '<div class="doc1-paper-head"><div><span class="doc-kicker">LABORATORY REPORT // CIVIL RECORD</span><h3>公民登记</h3></div><b class="doc1-no">LAB / ' + no + '</b></div>' +
          '<div class="doc1-body">' +
            '<aside class="doc1-chart" aria-hidden="true"><span class="doc1-chart-k">VITALS / ' + life.year + '</span>' +
              '<div class="doc1-metric"><span>INFECTION</span><b>' + Math.round(life.infection) + '%</b></div>' +
              '<div class="doc1-metric"><span>AGE</span><b>' + life.age + '</b></div>' +
              '<div class="doc1-metric"><span>TIER</span><b>' + (life.careerTier + 1) + '</b></div>' +
              '<div class="doc1-linechart-wrap">' + statChart + '</div>' +
              '<span class="doc1-chart-f">CIVIL / ' + esc(life.birthCountry) + '</span></aside>' +
            '<div class="doc1-main"><div class="doc1-fields">' +
              fieldRow('姓名', life.name) + fieldRow('出身', birthPlace) +
              fieldRow('履历', careerLine) + fieldRow('终局', e.title) +
            '</div><p class="doc1-note"><span>摘要</span>' + esc(clipAtSentence(String(e.summary || e.text || ''), 110)) + '</p>' +
            (achNames.length ? '<div class="doc1-achv">' + achNames.map((n, i) => '<span class="doc1-achv-stamp" style="--rot:' + [-5, 3, -2, 4, -4, 2, 5, -3, 1][i % 9] + 'deg">' + esc(n) + '</span>').join('') + '</div>' : '') +
            '</div>' +
          '</div>' +
          '<div class="doc1-stamps" aria-hidden="true"><img class="doc1-stamp-main" data-stamp="main:' + mainStampLabel + '" src="' + mainStamp + '" alt=""><div class="doc1-stamp-row">' + stampSecondaries.map((s, i) => '<img class="doc1-stamp-sub" data-stamp="sub:' + (s as any).label + '" style="--tilt:' + s.tilt + 'deg" src="' + s.src + '" alt="">').join('') + '</div></div>' +
          '<section class="doc1-events"><h4>重要记录 / 04 RECORDS</h4>' +
            (shortEvents.length ? '<ul class="doc-events-list">' + shortEvents.map(x => '<li><b>' + x.age + ' 岁</b><span>' + esc(x.text) + '</span></li>').join('') + '</ul>' : '<p class="doc-empty">这一生没有留下被记录的选择。</p>') +
          '</section>' +
          '<section class="doc1-archive-notes"><h4>ARCHIVE NOTES // TRANSCRIPT COPY</h4><p>This civil record was transferred to the central registry after review. The original file contains four recorded entries; pages two and three are missing.</p><p>No further correspondence was received. The subject affiliation is noted on the attached seal. This copy is issued for internal reference only and must not be reproduced.</p><div class="doc1-notes-meta"><span>STATUS / SEALED</span><span>COPY / 01</span><span>REVIEWED / CENTRAL REGISTRY</span></div></section>' +
          '<div class="doc1-bottom">' + relBlock +
            '<div class="doc1-foot"><span class="doc-barcode"></span><span>' + esc(baseHead) + '</span><span>STYLE ' + (styleIndex + 1) + ' / 7</span></div></div>' +
        '</div>' +
        '<span class="doc1-sticky" aria-hidden="true"><b>SEALED</b><small>NO. ' + String(styleIndex + 1).padStart(2, '0') + ' / CIVIL</small></span>' +
      '</div>';
    } else if (style.key === 'telegram') {
      const d2Rec = shortEvents.length
        ? '<ul class="pkg2-record-list">' + shortEvents.slice(0,4).map(x => '<li><b>' + x.age + ' 岁</b><span>' + esc(x.text) + '</span></li>').join('') + '</ul>'
        : '<p class="pkg2-empty">没有可附记录。</p>';
      html = '<div class="pkg2" data-flags="' + auditFlags + '">' +
        '<span class="pkg2-num" aria-hidden="true">2</span>' +
        '<div class="pkg2-strip">' +
          '<div class="pkg2-brand"><b>PENGUIN LOGISTICS</b><i>EXPRESS</i></div>' +
          '<div class="pkg2-label"><span class="pkg2-perf left" aria-hidden="true"></span><span class="pkg2-perf right" aria-hidden="true"></span>' +
            '<div class="pkg2-lhead"><b>特快专递邮件详情单</b><small>EXPRESS MAIL WAYBILL</small></div>' +
            '<div class="pkg2-lno">WAYBILL NO. PL-EE' + no + '</div>' +
            '<div class="pkg2-lname"><h3>' + esc(life.name) + '</h3><span class="doc-barcode"></span></div>' +
            '<div class="pkg2-route">' +
              '<div><span>寄件人 FROM</span><b>' + esc(life.name) + '</b><small>' + esc(birthPlace) + ' · ' + esc(life.birthCountry) + '</small></div>' +
              '<div class="pkg2-blank"><span>收件人 TO</span><b>&nbsp;</b><small>&nbsp;</small></div>' +
            '</div>' +
            '<div class="pkg2-meta">' +
              '<span><i>CAREER</i>' + esc(careerLine) + '</span>' +
              '<span><i>WAR</i>' + esc(campLine) + '</span>' +
              '<span><i>END</i>' + esc(deathLine) + '</span>' +
              '<span><i>RELATIONS</i>' + esc(relLine) + '</span>' +
            '</div>' +
            '<div class="pkg2-summary"><span>内件说明 / CONTENTS</span><p>' + esc(clipAtSentence(String(e.summary || e.text || ''), 110)) + '</p></div>' +
            '<div class="pkg2-records"><span>附记 / ATTACHED RECORDS</span>' + d2Rec + '</div>' +
            '<div class="pkg2-label-foot"><span>泰拉历 ' + esc(String(life.birthYear)) + ' — ' + esc(String(life.year)) + '</span><span>STYLE ' + (styleIndex + 1) + ' / 7</span></div>' +
          '</div>' +
          '<div class="pkg2-stamp-wrap"><img class="pkg2-stamp" src="' + FACTION_LOGOS.penguin + '" alt=""></div>' +
        '</div>' +
        (achNames.length ? '<div class="pkg2-achv" aria-hidden="true"><span>ACHIEVEMENTS / 成就</span><div class="pkg2-achv-row">' +
          achNames.map((n, i) => '<b style="--rot:' + [-4, 3, -2, 4, -3, 2][i % 6] + 'deg">' + esc(n) + '</b>').join('') +
        '</div></div>' : '') +
        '<div class="pkg2-barcode-card"><span class="doc-barcode"></span><b>KEEP THE DESTINY</b><i>PENGUIN LOGISTICS</i></div>' +
        '<div class="pkg2-faction-stamps" aria-hidden="true">' +
          (mainStamp ? '<span class="pkg2-faction-main" data-stamp="main:' + mainStampLabel + '" style="--stamp-src:url(\'' + mainStamp + '\')"></span>' : '') +
          (stampSecondaries.map(x => '<span class="pkg2-faction-sub" data-stamp="sub:' + ((x as any).label || '') + '" style="--stamp-src:url(\'' + x.src + '\');--tilt:' + x.tilt + 'deg"></span>').join('')) +
        '</div>' +
        '<div class="pkg2-conf">CONFIDENTIAL</div>' +
        '<div class="pkg2-note">RECEIVER LEFT BLANK · SENDER SIGNATURE LEFT BLANK</div>' +
        '<div class="pkg2-braille braille-a" aria-hidden="true"><div class="br-head">PENGUIN LOGISTICS</div><div class="br-row"><b>NO.56</b><span>TO DR. █</span><i></i></div><div class="br-dots"></div><div class="br-foot">WE DO THE DIRTY WORK. WE KNOW THE SECRETS.</div></div>' +
        '<div class="pkg2-braille braille-b" aria-hidden="true"><div class="br-head">PENGUIN LOGISTICS</div><div class="br-row"><b>NO.56</b><span>TO DR. █</span><i></i></div><div class="br-dots"></div><div class="br-foot">WE DO THE DIRTY WORK. WE KNOW THE SECRETS.</div></div>' +
        '<span class="pkg2-tape tape-a" aria-hidden="true"></span><span class="pkg2-tape tape-b" aria-hidden="true"></span><span class="pkg2-tape tape-c" aria-hidden="true"></span>' +
      '</div>';
    } else if (style.key === 'criminal') {
      const crest = mainStamp
        ? '<span class="doc8-crest" aria-hidden="true" style="--stamp-src:url(' + mainStamp + ')"></span>'
        : '<span class="doc8-crest doc8-crest-generic" aria-hidden="true">★</span>';
      const recordRows = highlights.slice(0, 4).map(x => '<li><b>' + x.age + '</b><span>' + esc(clipAtSentence(x.text, 150)) + '</span></li>').join('');
      const summaryText = clipAtSentence(String(e.summary || e.text || ''), 110);
      const COUNTRY_EN: Record<string, string> = {
        '乌萨斯': 'URSUS', '维多利亚': 'VICTORIA', '谢拉格': 'KJERAG', '莱塔尼亚': 'LEITHANIEN',
        '叙拉古': 'SIRACUSA', '哥伦比亚': 'COLUMBIA', '玻利瓦尔': 'BOLIVAR', '拉特兰': 'LATERANO',
        '炎': 'YAN', '东': 'HIGASHI', '萨尔贡': 'SARGON', '萨米': 'SAMI', '卡西米尔': 'KAZIMIERZ',
        '米诺斯': 'MINOS', '伊比利亚': 'IBERIA', '阿戈尔': 'AEGIR', '雷姆必拓': 'RIM BILLITON',
        '汐斯塔': 'SIESTA', '塔拉': 'TARA'
      };
      const tradeCountry = life.country || life.birthCountry || 'KJERAG';
      const tradeBrand = (COUNTRY_EN[tradeCountry] || tradeCountry) + ' TRADE CORPORATION';
      const custodyFacility = /乡|村|野|边/.test(String(life.place || '')) ? 'RURAL DISTRICT' : /城|市|都|镇/.test(String(life.place || '')) ? 'URBAN PRECINCT' : 'UNRECORDED';
      const caseExcerpt1 = "The mental features discoursed of as the analytical are, in themselves, but little susceptible of analysis.";
      const caseExcerpt2 = "We may admire the wonderful contrivances by which the mind arrives at its conclusions, but we cannot follow the processes by which they are reached.";
      const caseExcerpt = caseExcerpt1 + ' ' + caseExcerpt2;
      const sealSubs5 = stampSecondaries.slice(0, 3);
      if (new URLSearchParams(win.location.search || '').get('mockseals') === '1') {
        const mockPool = [
          { src: COUNTRY_LOGOS['谢拉格'], tilt: -4, label: 'mock' },
          { src: FACTION_LOGOS.rhodes, tilt: 3, label: 'mock' },
          { src: FACTION_LOGOS.reunion, tilt: -2, label: 'mock' }
        ];
        for (const m of mockPool) {
          if (sealSubs5.length >= 3) break;
          if (!sealSubs5.some(x => x.src === m.src)) sealSubs5.push(m);
        }
      }
      const achvRows = Array.from({ length: 6 }, (_, i) => {
        const n = achNames[i];
        if (!n) return '<div class="doc8-achv-cell"></div>';
        const rot = (Math.abs(hashSeed(String(life.seed) + ':achv5:' + n)) % 11) - 5;
        return '<div class="doc8-achv-cell"><span style="--rot:' + rot + 'deg">' + esc(n) + '</span></div>';
      }).join('');
      html = '<div class="doc8">' +
        '<div class="doc8-paper">' +
          '<div class="doc8-head">' +
            crest +
            '<div class="doc8-title"><b>CRIMINAL BACKGROUND CHECK</b><small>MINISTRY OF INTERNAL AFFAIRS · BUREAU OF RECORDS</small></div>' +
            '<span class="doc8-file">FILE // ' + no + '</span>' +
          '</div>' +
          '<div class="doc8-meta">' +
            '<span>SUBJECT <b>' + esc(life.name) + '</b></span>' +
            '<span>ORIGIN <b>' + esc(birthPlace) + '</b></span>' +
            '<span>RACE <b>' + esc(life.race.n) + '</b></span>' +
            '<span>STATUS <b>' + statusShort + '</b></span>' +
            '<span>YEARS <b>' + life.birthYear + ' — ' + life.year + '</b></span>' +
            '<span>REF. <b>' + no + '</b></span>' +
          '</div>' +
          '<div class="doc8-content">' +
            '<div class="doc8-left">' +
              '<div class="doc8-surv doc8-surv-main"><div class="doc8-scene"><div class="doc8-silhouette"></div><b>REC</b></div><span>REC 12-24 04:19 · SOURCE UNVERIFIED</span></div>' +
              '<div class="doc8-photo-note">NO PHOTOGRAPH ON FILE · SILHOUETTE RECONSTRUCTION</div>' +
              '<div class="doc8-redactions"><i></i><i></i><i></i></div>' +
            '</div>' +
            '<div class="doc8-right">' +
              '<div class="doc8-field"><span>SUBJECT</span><b>' + esc(life.name) + '</b></div>' +
              '<div class="doc8-field"><span>STATUS</span><b>' + (historyEnded ? 'UNRECORDED / POST-1103' : (life.alive ? 'ACTIVE' : 'DECEASED') + ' / ' + life.age + ' 岁') + '</b></div>' +
              '<div class="doc8-field"><span>OCCUPATION</span><b>' + esc(careerLine) + '</b></div>' +
              '<div class="doc8-field"><span>RELATIONS</span><b>' + esc(relLine) + '</b></div>' +
              '<div class="doc8-field"><span>INCIDENT</span><b>' + esc(deathLine) + '</b></div>' +
              '<h4>SUMMARY</h4><p class="doc8-summary">' + esc(summaryText) + '</p>' +
              '<h4>RECORD</h4><ul class="doc8-record">' + recordRows + '</ul>' +
            '</div>' +
          '</div>' +
          '<div class="doc8-lower">' +
            '<div class="doc8-evidence">' +
              '<h4>EVIDENCE / SEIZED</h4>' +
              '<div class="doc8-ev-row"><b>01</b><span>PERSONAL FILE</span><i></i></div>' +
              '<div class="doc8-ev-row"><b>02</b><span>FIELD NOTEBOOK</span><i></i></div>' +
              '<div class="doc8-ev-row"><b>03</b><span>UNIDENTIFIED PHOTOGRAPH</span><i></i></div>' +
              '<p class="doc8-memo">CASE NOTE — ' + esc(e.title) + ' / ' + esc(campLine) + '. ' + esc(deathLine) + '</p>' +
            '</div>' +
            '<div class="doc8-review">' +
              '<h4>REVIEW</h4><div class="doc8-sign"><b>RESTRICTED COPY</b></div><span>REVIEWING OFFICER</span>' +
              '<div class="doc8-achv-box" aria-hidden="true"><div class="doc8-achv-grid">' + achvRows + '</div></div>' +
                          '</div>' +
          '</div>' +
          '<div class="doc8-extra">' +
            '<div class="doc8-fp-card">' +
              '<h4>FINGERPRINT CARD</h4>' +
              '<div class="doc8-fp-sheet"></div>' +
              '<div class="doc8-fp-labels"><span>THUMB</span><span>INDEX</span><span>MIDDLE</span><span>RING</span><span>LITTLE</span></div>' +
              '<div class="doc8-fp-meta"><span>CLASSIFICATION</span><b>UNIDENTIFIED</b><span>FILE</span><b>' + no + '</b></div>' +
              '<div class="doc8-fp-sign"><span>EXAMINER</span><i></i><span>DATE</span><i></i></div>' +
            '</div>' +
            '<div class="doc8-case">' +
              '<h4>CASE NOTES</h4>' +
              '<p class="doc8-case-p">' + esc(caseExcerpt) + '</p>' +
              
              '<div class="doc8-qa strike"><b>Q1</b><span>' + esc(caseExcerpt1) + '</span></div>' +
              '<div class="doc8-qa strike"><b>Q2</b><span>' + esc(caseExcerpt2) + '</span></div>' +
              '<h4>CUSTODY / TRANSFER</h4>' +
              '<div class="doc8-cust"><span>INTAKE</span><b>YEAR ' + life.birthYear + '</b></div>' +
              '<div class="doc8-cust"><span>FACILITY</span><b>' + custodyFacility + '</b></div>' +
              '<div class="doc8-cust"><span>DISPOSITION</span><b>' + (life.alive ? 'ACTIVE / FILE OPEN' : historyEnded ? 'RECORD ENDED / POST-1103' : 'DECEASED / FILE CLOSED') + '</b></div>' +
            '</div>' +
          '</div>' +
          '<div class="doc8-seal-row">' + sealSubs5.map((x, i) => '<span class="doc8-seal-sub s' + (i + 1) + '" aria-hidden="true" style="--stamp-src:url(' + x.src + ');--tilt:' + x.tilt + 'deg"></span>').join('') + '</div>' +
          '<div class="doc8-foot"><span>CRIMINAL RECORD DIVISION · 5 · RESTRICTED</span><span class="doc8-barcode" aria-hidden="true"></span><span>' + baseHead + '</span></div>' +
        '</div>' +
        (mainStamp ? '<span class="doc8-seal-main" aria-hidden="true" style="--stamp-src:url(' + mainStamp + ')"></span>' : '') +
        '<span class="doc8-verified" aria-hidden="true"></span>' +
        '<div class="doc8-note" aria-hidden="true"><b>5.</b><span>FILE COPY</span></div>' +
      '</div>';
      html = html.replace(/…/g, '').replace(/\.{3,}/g, '');
    } else if (style.key === 'medical') {
      const MED_AUTHORITY_EN: Record<string, string> = {
        '乌萨斯': 'URSUS PUBLIC HEALTH', '维多利亚': 'VICTORIA PUBLIC HEALTH', '谢拉格': 'KJERAG PUBLIC HEALTH',
        '莱塔尼亚': 'LEITHANIEN PUBLIC HEALTH', '叙拉古': 'SIRACUSA PUBLIC HEALTH', '哥伦比亚': 'COLUMBIA PUBLIC HEALTH',
        '玻利瓦尔': 'BOLIVAR PUBLIC HEALTH', '拉特兰': 'LATERANO PUBLIC HEALTH', '炎': 'YAN PUBLIC HEALTH',
        '东': 'HIGASHI PUBLIC HEALTH', '萨尔贡': 'SARGON PUBLIC HEALTH', '萨米': 'SAMI PUBLIC HEALTH',
        '卡西米尔': 'KAZIMIERZ PUBLIC HEALTH', '米诺斯': 'MINOS PUBLIC HEALTH', '伊比利亚': 'IBERIA PUBLIC HEALTH',
        '阿戈尔': 'AEGIR PUBLIC HEALTH', '雷姆必拓': 'RIM BILLITON PUBLIC HEALTH', '汐斯塔': 'SIESTA PUBLIC HEALTH',
        '塔拉': 'TARA PUBLIC HEALTH'
      };
      const medCountry = life.country || life.birthCountry || '乌萨斯';
      const medPlace = String(life.place || '').trim();
      const medWild = /荒|野|无人区|废墟|废城|雪原|冻原|营地|流亡|路上|边境/.test(medPlace);
      const medIsRhodes = life.career === '干员' || (mainFaction && mainFaction.key === 'rhodes');
      let medAuthority = 'UNREGISTERED';
      let medRecordType = 'UNREGISTERED / FIELD NOTE';
      let medFacility = '—';
      if (medIsRhodes) {
        medAuthority = 'RHODES ISLAND MEDICAL';
        medRecordType = 'RHODES ISLAND / MEDICAL';
        medFacility = medPlace || 'RHODES ISLAND';
      } else if (!medWild && medCountry) {
        medAuthority = MED_AUTHORITY_EN[medCountry] || (medCountry + ' PUBLIC HEALTH');
        medRecordType = 'PUBLIC HEALTH / CLINICAL ARCHIVE';
        medFacility = medCountry + (medPlace ? ' / ' + medPlace : '');
      }
      const medEvents = shortEvents.slice(0, 4).map(x => '<li><b>' + x.age + '</b><span>' + esc(x.text) + '</span></li>').join('');
      const medStats: [string, string, string][] = [['PHYSICAL','体魄','vit'],['PERCEPTION','感知','fars'],['DEXTERITY','操作','arts'],['COGNITION','认知','know'],['PSYCHE','心理','will'],['SOCIAL','社会','fame'],['RESOURCES','资源','wealth']];
      const medHistory = clipAtSentence(String(e.summary || e.text || ''), 110);
      const medNoteRaw = String((shortEvents[0] && shortEvents[0].text) || '');
      const medNote = shortEvents.slice(0, 4).map(x => '<b>' + x.age + '</b>　' + esc(x.text)).join('<br>');
      const medStatHtml = (() => {
        const rows: string[] = [];
        for (let i = 0; i < medStats.length; i += 2) {
          const pair = medStats.slice(i, i + 2).map(([label, , key]) => {
            const value = Math.min(100, Math.max(0, Math.round(Number((life.stats as any)[key]) || 0)));
            return '<th>' + label + '</th><td>' + value + '</td>';
          });
          while (pair.length < 2) pair.push('<th></th><td></td>');
          rows.push('<tr class="doc10-ab-score">' + pair.join('') + '</tr>');
        }
        return rows.join('');
      })();
      const medSummary = clipAtSentence(String(e.summary || e.text || ''), 110);
      const medRace = life.race && typeof life.race === 'object' ? (life.race as any).n : life.race;
      const medRaceName = medRace ? String(medRace) : 'UNKNOWN';
      const medInfection = Number.isFinite(Number(life.infection)) ? Math.round(Number(life.infection)) : 0;
      const medSerial = 'MED-' + no;
      const medMainStampHtml = mainStamp
        ? '<span class="doc10-seal-main" aria-hidden="true" data-stamp="main:' + mainStampLabel + '" style="--stamp-src:url(\'' + mainStamp + '\')"></span>'
        : '';
      const medMockSeals = new URLSearchParams(win.location.search || '').get('mockseals') === '1';
      let medSealSubs = stampSecondaries.slice(0, 3);
      if (medMockSeals && medSealSubs.length === 0) {
        medSealSubs = [
          { src: FACTION_LOGOS.rhodes, tilt: -3, label: 'mock-rhodes' },
          { src: FACTION_LOGOS.reunion, tilt: 2, label: 'mock-reunion' },
          { src: FACTION_LOGOS.deep_pool, tilt: -1, label: 'mock-deep-pool' }
        ];
      }
      const medCardSeals = medSealSubs.length
        ? '<div class="doc10-card-seals" aria-hidden="true">' + medSealSubs.map((x, i) => '<span class="doc10-seal-sub s' + (i + 1) + '" data-stamp="sub:' + ((x as any).label || '') + '" style="--stamp-src:url(\'' + x.src + '\');--tilt:' + x.tilt + 'deg"></span>').join('') + '</div>'
        : '';
      const medAchvHtml = achNames.length
        ? '<div class="doc10-achv-grid" aria-hidden="true">' + achNames.slice(0, 6).map((n, i) => '<b style="--rot:' + [-5, 3, -2, 4, -4, 2][i % 6] + 'deg">' + esc(n) + '</b>').join('') + '</div>'
        : '';
      const cardHtml = `
<div class="doc10-abstract">
  <div class="doc10-ab-head"><b>CLINICAL ABSTRACT</b><span>MEDICAL FORM 07</span></div>
  <table class="doc10-ab-form">
    <colgroup><col style="width:27%"><col style="width:23%"><col style="width:27%"><col style="width:23%"></colgroup>
    <tbody>
      <tr><th>PATIENT</th><td>${esc(life.name)}</td><th>FILE NO.</th><td>${medSerial}</td></tr>
      <tr><th>RACE</th><td>${esc(medRaceName)}</td><th>AGE</th><td>${life.age} 岁</td></tr>
      <tr><th>ORIGIN</th><td colspan="3">${esc(birthPlace)}</td></tr>
      <tr><th>STATUS</th><td>${life.alive ? '☑ ACTIVE' : historyEnded ? '☑ UNRECORDED' : '☑ DECEASED'}</td><th>INFECTION</th><td>${medInfection}% / ${life.infected ? '阳性' : '阴性'}</td></tr>
      <tr><th>FACILITY</th><td colspan="3">${esc(medFacility)}</td></tr>
      <tr><th>EXAMINER</th><td colspan="3">${esc(medAuthority)}</td></tr>
      <tr><th>RECORD</th><td colspan="3" class="doc10-ab-wide">${esc(medRecordType)}</td></tr>
      <tr><th>HISTORY</th><td colspan="3" class="doc10-ab-hist">${esc(medHistory)}</td></tr>
      <tr><th>NOTE</th><td colspan="3" class="doc10-ab-note">${medNote}</td></tr>
      <tr class="doc10-ab-achv-row"><td colspan="4">${medAchvHtml}</td></tr>
      <tr class="doc10-ab-section"><th>FUNCTIONAL</th><td colspan="3">ASSESSMENT / SCALE 0—100</td></tr>
      ${medStatHtml}
    </tbody>
  </table>
  ${medCardSeals}
</div>`;
      html = '<div class="doc10">' +
        '<div class="doc10-stack">' +
          '<div class="doc10-record">' +
            medMainStampHtml +
            '<div class="doc10-tab" aria-hidden="true"><b>7</b><span>SCALED FILE</span><small>SERIAL NO. ' + no + '</small></div>' +
            '<div class="doc10-head">' +
              '<div class="doc10-title"><small>' + esc(medAuthority) + '</small><b>MEDICAL RECORD</b><em>' + esc(medRecordType) + '</em></div>' +
              '<div class="doc10-file"><span>FILE NO.</span><b>' + medSerial + '</b><small>' + esc(baseHead) + '</small></div>' +
            '</div>' +
            '<div class="doc10-rule"></div>' +
            '<div class="doc10-fields">' +
              '<div><span>PATIENT</span><b>' + esc(life.name) + '</b></div>' +
              '<div><span>ORIGIN</span><b>' + esc(birthPlace) + '</b></div>' +
              '<div><span>RACE</span><b>' + esc(medRaceName) + '</b></div>' +
              '<div><span>STATUS</span><b>' + (life.alive ? 'ACTIVE / OBSERVATION' : historyEnded ? 'UNRECORDED / POST-1103' : 'DECEASED / CLOSED') + '</b></div>' +
              '<div><span>INFECTION</span><b>' + medInfection + '% / ' + (life.infected ? 'POSITIVE' : 'NEGATIVE') + '</b></div>' +
              '<div><span>EXAMINER</span><b>' + esc(medAuthority) + '</b></div>' +
              '<div><span>FACILITY</span><b>' + esc(medFacility) + '</b></div>' +
              '<div><span>RECORD TYPE</span><b>' + esc(medRecordType) + '</b></div>' +
              '<div class="doc10-field-empty"><span>&nbsp;</span><b>&nbsp;</b></div>' +
            '</div>' +
            '<div class="doc10-report">' +
              '<h4>EXAMINATION / 观察</h4><p>' + esc(medSummary) + '</p>' +
              '<h4>DIAGNOSIS / 结论</h4><p class="doc10-diagnosis">' + esc(e.title) + '</p>' +
              '<h4>CLINICAL NOTES / 记录</h4><ul>' + medEvents + '</ul>' +
              relBlock +
            '</div>' +
            '<div class="doc10-pandemic"><h4>RESPIRATORY DISEASE / PANDEMIC REPORT</h4><p>Coronavirus disease 2019 (COVID-19) is an infectious disease caused by the SARS-CoV-2 virus. Most infected people develop mild to moderate respiratory illness and recover without special treatment. Older people and those with underlying medical conditions are at higher risk of severe illness. The virus spreads mainly through respiratory droplets and close contact. Vaccination, ventilation, hand hygiene and respiratory etiquette reduce transmission. Clinical assessment includes history, vital signs, oxygen saturation, and laboratory or imaging studies where indicated. Management is supportive, with antiviral and immunomodulatory therapy for patients at risk of severe disease. Surveillance, early isolation and prompt medical review remain essential for limiting transmission and improving outcomes.</p></div>' +
            '<div class="doc10-foot"><span>' + esc(medAuthority) + ' · MEDICAL RECORD · ' + medSerial + '</span><span class="doc10-barcode" aria-hidden="true"></span><span>STYLE ' + (styleIndex + 1) + ' / 7</span></div>' +
          '</div>' +
          '<div class="doc10-scan-main" aria-hidden="true">' +
            '<div class="doc10-film-label"><span class="doc10-film-tab"><b>7</b></span><div class="doc10-film-meta"><b>MEDICAL FILE</b><small>SERIAL NO. ' + medSerial + '</small><i>' + esc(medAuthority) + '</i></div></div>' +
            '<span class="doc10-scan-tag">THORACIC SCAN / 03</span><span class="doc10-scan-id">' + medSerial + '</span>' +
          '</div>' +
          cardHtml +
          '<span class="doc10-lilies" aria-hidden="true"></span>' +
          '<div class="doc10-scan-small" aria-hidden="true"><span class="doc10-scan-tag">SPECIMEN / B</span></div>' +
          '<div class="doc10-pandemic doc10-pandemic-overlay"><h4>RESPIRATORY DISEASE / PANDEMIC REPORT</h4><p>Coronavirus disease 2019 (COVID-19) is an infectious disease caused by the SARS-CoV-2 virus. Most infected people develop mild to moderate respiratory illness and recover without special treatment. Older people and those with underlying medical conditions are at higher risk of severe illness. The virus spreads mainly through respiratory droplets and close contact. Vaccination, ventilation, hand hygiene and respiratory etiquette reduce transmission. Clinical assessment includes history, vital signs, oxygen saturation, and laboratory or imaging studies where indicated. Management is supportive, with antiviral and immunomodulatory therapy for patients at risk of severe disease. Surveillance, early isolation and prompt medical review remain essential for limiting transmission and improving outcomes.</p></div>' +

        '</div>' +
      '</div>';
    } else if (style.key === 'personnel') {
      const stampMainHtml = mainStamp
        ? '<img class="doc3-stamp-main" data-stamp="main:' + mainStampLabel + '" src="' + mainStamp + '" alt="">'
        : '<span class="doc3-stamp-main doc3-stamp-generic" aria-hidden="true"></span>';
      const stampSecondaryHtml = '<div class="doc3-stamp-secondary" aria-hidden="true">' +
        stampSecondaries.map(x => '<img data-stamp="sub:' + ((x as any).label || '') + '" style="--tilt:' + x.tilt + 'deg" src="' + x.src + '" alt="">').join('') + '</div>';
      html = '<span class="doc3-num-sticker" aria-hidden="true"><b>' + (styleIndex + 1) + '</b><i class="doc3-num-dot"></i></span>' +
        '<div class="doc3-black-sticker" aria-hidden="true"><b>AUTHORIZED</b><span>SIGNATURE</span><i></i><small>DO NOT COPY // FILE CONTROL</small></div>' +
        stampMainHtml +
        '<div class="doc3">' +
        '<div class="doc3-top"><span>PERSONNEL FILE // RESTRICTED</span><b>CASE ' + no + '</b></div>' +
        '<div class="doc3-main"><div class="doc3-schematic">' +
          '<div class="doc3-bp-head"><b>LOCAL MAP // 地域图</b></div>' +
          '<div class="doc3-bp-visual"><div class="doc3-map-mini">' + miniMapHtml + '</div>' + barsHtml + '</div>' +
        '</div>' +
          '<h3 class="doc3-title">PERSONNEL RECORD // ' + esc(e.title) + '</h3>' +
          '<div class="doc3-fields">' + fieldRow('姓名', life.name, 'doc-name-field') + fieldRow('出身', birthPlace + ' / ' + family) + fieldRow('履历', careerLine) + contactHtml + fieldRow('战役', campLine) + '</div>' +
          '<div class="doc3-redacted">已涂销 / 未解密 / 不再追查</div>' +
          '<div class="doc3-summary"><h4>档案摘要 / SUMMARY</h4><p>' + esc(clipAtSentence(String(e.summary || e.text || ''), 110)) + '</p></div>' +
          (achNames.length ? '<div class="doc3-achv">' + achNames.map(n => '<span>' + esc(n) + '</span>').join('') + '</div>' : '') +
          '<section class="doc3-events"><h4>行动附页</h4>' + doc3EventListHtml + '</section></div>' + stampSecondaryHtml +
        '<div class="doc3-foot"><span class="doc-barcode"></span><span>' + esc(baseHead) + '</span><span>STYLE ' + (styleIndex + 1) + ' / 7</span></div></div>';
        html = html.replace(/…/g, '').replace(/\.{3,}/g, '');
    } else if (style.key === 'field') {
      const cityName = /切尔诺伯格/.test(life.place) ? 'CHERNOBOG' : esc(life.place || life.country);
      const agency = life.country === '乌萨斯' ? '乌萨斯帝国地籍与制图总局' : (life.country + '国家测绘与地籍局');
      const agencySub = life.country === '乌萨斯' ? 'ФЕДЕРАЛЬНАЯ СЛУЖБА КАДАСТРА И КАРТОГРАФИИ' : 'TOPOGRAPHIC SURVEY // CADASTRE OFFICE';
      const cityRng = mulberry32(hashSeed(life.seed + ':style4-city-map'));
      const citySvg = (() => {
        const W = 560, H = 620;
        const n = (a: number, b: number): number => a + cityRng() * (b - a);
        let out = '<svg class="doc4-citymap" viewBox="0 0 560 620" preserveAspectRatio="xMidYMid slice" aria-hidden="true">';
        out += '<rect width="560" height="620" fill="#e9e4d7"/>';
        out += '<path d="M -30 438 C 100 380 190 520 300 452 S 470 330 590 386" fill="none" stroke="#c7c0b0" stroke-width="42"/>';
        out += '<path d="M -30 438 C 100 380 190 520 300 452 S 470 330 590 386" fill="none" stroke="#b7ae9d" stroke-width="2.2" stroke-dasharray="1 5"/>';
        for (let i = 0; i < 34; i++) {
          const y = n(12, 608), bend = n(-26, 26);
          out += '<path d="M-20 ' + y.toFixed(1) + ' C 130 ' + (y + bend).toFixed(1) + ', 380 ' + (y - bend).toFixed(1) + ', 580 ' + (y + bend * .4).toFixed(1) + '" fill="none" stroke="#8d8475" stroke-width="' + (i % 6 === 0 ? 2.4 : .9) + '" opacity="' + (i % 6 === 0 ? .75 : .48) + '"/>';
        }
        for (let i = 0; i < 27; i++) {
          const x = n(10, 550), bend = n(-22, 22);
          out += '<path d="M' + x.toFixed(1) + ' -20 C ' + (x + bend).toFixed(1) + ' 150, ' + (x - bend).toFixed(1) + ' 450, ' + (x + bend * .3).toFixed(1) + ' 640" fill="none" stroke="#8d8475" stroke-width="' + (i % 5 === 0 ? 2.2 : .8) + '" opacity="' + (i % 5 === 0 ? .68 : .42) + '"/>';
        }
        for (let i = 0; i < 74; i++) {
          const x = n(20, 520), y = n(25, 585), w = n(9, 44), h = n(7, 30);
          out += '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + h.toFixed(1) + '" fill="' + (i % 5 === 0 ? '#d3cdbd' : '#ded8c9') + '" stroke="#998f7c" stroke-width=".8" opacity=".72" transform="rotate(' + n(-7, 7).toFixed(1) + ' ' + (x + w / 2).toFixed(1) + ' ' + (y + h / 2).toFixed(1) + ')"/>';
        }
        out += '<path d="M 40 110 L 150 70 L 245 125 L 230 230 L 105 245 L 42 190 Z" fill="#d7d3c3" stroke="#8f8777" stroke-width="1.2" opacity=".8"/>';
        out += '<path d="M 355 260 L 460 235 L 512 325 L 470 402 L 375 380 Z" fill="#d2cfbe" stroke="#8f8777" stroke-width="1.2" opacity=".75"/>';
        out += '<text x="280" y="338" text-anchor="middle" font-family="Georgia,serif" font-size="13" fill="#6f6758" letter-spacing="3" opacity=".75">CASTRUM</text>';
        out += '<g stroke="#6c6455" stroke-width="1" opacity=".55"><path d="M 460 78 h 46 M 483 56 v 44"/><path d="M 56 520 l 26 26 M 82 520 l -26 26"/></g>';
        out += '</svg>';
        return out;
      })();
      const noteRows = doc3Events.slice(0, 4).map(x => '<div><b>' + x.age + ' 岁</b><span>' + esc(x.text) + '</span></div>').join('');
      /* 预览用：没有真实副章时，用真实阵营/国家章假装三枚，验证尺寸和位置 */
      const mockSeals = new URLSearchParams(win.location.search || '').get('mockseals') === '1';
      const sealSubs = stampSecondaries.slice(0, 3);
      if (mockSeals) {
        sealSubs.length = 0;
        sealSubs.push(
          { src: COUNTRY_LOGOS['维多利亚'], tilt: -4, label: 'mock' },
          { src: COUNTRY_LOGOS['谢拉格'], tilt: 3, label: 'mock' },
          { src: FACTION_LOGOS.rhodes, tilt: -2, label: 'mock' }
        );
      }
      html = '<div class="doc4 doc4-layout">' +
        '<span class="doc4-index" aria-hidden="true">4</span>' +
        '<i class="doc4-layer skel-p2 doc4-tatter tA"></i><i class="doc4-layer skel-p3 doc4-tatter tB"></i>' +
        '<i class="doc4-layer l1 skel-p1"></i><i class="doc4-layer l2 skel-p2"></i><i class="doc4-layer l3 skel-p3"></i>' +
        '<i class="doc4-burn-overlay" aria-hidden="true"></i>' +
        '<div class="doc4-layout-inner">' +
          '<div class="doc4-mapcopy">' +
            '<div class="doc4-panel">' +
              '<div class="doc4-panel-top"><b>TERRA ATLAS // WORLD MAP</b><span>FILE // ' + no + '</span></div>' +
              '<div class="doc4-panel-name"><span>NAME / 姓名</span><b>' + esc(life.name) + '</b><em>' + esc(birthPlace) + '</em></div>' +
              '<div class="doc4-panel-label">SUMMARY / 摘要</div>' +
              '<p class="doc4-panel-summary">' + esc((() => { const raw = String(e.summary || e.text || ''); const parts = raw.split(/(?<=[。！？])/).filter(Boolean); return parts.slice(0, 2).join('').slice(0, 110); })()) + '</p>' +
              '<div class="doc4-panel-label">RELATIONS / 关系</div>' +
              '<p class="doc4-panel-rel">' + esc(relLine) + '</p>' +
              '<div class="doc4-panel-grid">' +
                '<div><span>出身</span><b>' + esc(birthPlace) + '</b></div>' +
                '<div><span>终年</span><b>' + life.year + ' 年</b></div>' +
                '<div><span>年龄</span><b>' + life.age + ' 岁</b></div>' +
                '<div><span>职级</span><b>' + (life.careerTier + 1) + ' / 4</b></div>' +
                '<div><span>战役</span><b>' + camps.length + ' 场</b></div>' +
                '<div><span>感染</span><b>' + Math.round(life.infection) + '%</b></div>' +
              '</div>' +
              '<div class="doc4-panel-label">SURVEY / 勘测记录</div>' +
              '<div class="doc4-panel-survey">' +
                highlights.slice(0, 5).map(x => '<div><b>' + x.age + ' 岁</b><span>' + esc(x.text) + '</span></div>').join('') +
              '</div>' +
              '<div class="doc4-panel-foot"><span>' + esc(careerLine) + '</span><b>' + life.birthYear + ' — ' + life.year + ' · ' + life.age + ' 岁</b></div>' +
            '</div>' +
          '</div>' +
          sealSubs.slice(0, 3).map((x, i) => '<span class="doc4-stamp-sub s' + (i + 1) + '" aria-hidden="true" style="--stamp-src:url(' + x.src + ');--tilt:' + x.tilt + 'deg"></span>').join('') +
          (achNames.length ? '<div class="doc4-achv-note" aria-hidden="true">' +
            '<span>ACHIEVEMENTS / 成就</span>' +
            '<div class="doc4-achv-grid">' +
              achNames.map((n, i) => '<b style="--rot:' + [-6, 4, -3, 5, -5, 3][i % 6] + 'deg">' + esc(n) + '</b>').join('') +
            '</div>' +
          '</div>' : '') +
          '<div class="doc4-banner" aria-hidden="true">' +
            '<span class="doc4-stamp-main" aria-hidden="true" style="--stamp-src:url(' + mainStamp + ')"></span>' +
            '<i class="doc4-band-stripe s1"></i>' +
            '<div class="doc4-band-text"><b>TERRA ATLAS</b><b>CADASTRE &amp; CARTOGRAPHY</b></div>' +
            '<i class="doc4-band-stripe s2"></i>' +
          '</div>' +
          '<span class="doc4-filmstrip" aria-hidden="true"></span>' +
        '</div>' +
        '<span class="doc4-bottlecap" aria-hidden="true"></span>' +
        '<span class="doc4-seeds" aria-hidden="true"></span>' +
      '</div>';
    } else if (style.key === 'orderform') {
      const summaryText = String(e.summary || e.text || '');
      const COUNTRY_EN: Record<string, string> = {
        '乌萨斯': 'URSUS', '维多利亚': 'VICTORIA', '谢拉格': 'KJERAG', '莱塔尼亚': 'LEITHANIEN',
        '叙拉古': 'SIRACUSA', '哥伦比亚': 'COLUMBIA', '玻利瓦尔': 'BOLIVAR', '拉特兰': 'LATERANO',
        '炎': 'YAN', '东': 'HIGASHI', '萨尔贡': 'SARGON', '萨米': 'SAMI', '卡西米尔': 'KAZIMIERZ',
        '米诺斯': 'MINOS', '伊比利亚': 'IBERIA', '阿戈尔': 'AEGIR', '雷姆必拓': 'RIM BILLITON',
        '汐斯塔': 'SIESTA', '塔拉': 'TARA'
      };
      const FACTION_EN: Record<string, string> = { rhodes: 'RHODES ISLAND', reunion: 'REUNION', deep_pool: 'DEEP POOL' };
      const tradeCountry = mainStampLabel && (COUNTRY_EN[mainStampLabel] || FACTION_EN[mainStampLabel])
        ? mainStampLabel
        : (life.country || life.birthCountry || 'KJERAG');
      const tradeBrand = tradeCountry === '谢拉格' ? 'KARLAN TRADE' : (FACTION_EN[tradeCountry] ? FACTION_EN[tradeCountry] : (COUNTRY_EN[tradeCountry] || tradeCountry) + ' TRADE');
      const sealSubs6 = stampSecondaries.slice(0, 3);
      if (new URLSearchParams(win.location.search || '').get('mockseals') === '1') {
        const mockPool6 = [
          { src: COUNTRY_LOGOS['谢拉格'], tilt: -4, label: 'mock' },
          { src: FACTION_LOGOS.rhodes, tilt: 3, label: 'mock' },
          { src: FACTION_LOGOS.reunion, tilt: -2, label: 'mock' }
        ];
        for (const m of mockPool6) {
          if (sealSubs6.length >= 3) break;
          if (!sealSubs6.some(x => x.src === m.src)) sealSubs6.push(m as any);
        }
      }
      const achv6 = Array.from({ length: 6 }, (_, i) => {
        const n = achNames[i];
        if (!n) return '<span class="doc9-achv-stamp is-empty"></span>';
        const rot = (Math.abs(hashSeed(String(life.seed) + ':achv6:' + n)) % 9) - 4;
        return '<span class="doc9-achv-stamp" style="--rot:' + rot + 'deg">' + esc(n) + '</span>';
      }).join('');
      const manifestRows = [
        ['001', 'PERSONAL RECORD', esc(life.name), '1'],
        ['002', 'CAREER LEDGER', esc(careerLine), '1'],
        ['003', 'CAMPAIGN MANIFEST', esc(campLine), '1'],
        ['004', 'UNSPECIFIED CARGO', 'SEALED', '1']
      ].map(r => '<tr><td>' + r[0] + '</td><td>' + r[1] + '</td><td>' + r[2] + '</td><td>' + r[3] + '</td></tr>').join('');
      const doc9Events = shortEvents.slice(0, 4).map(x => '<li><b>' + x.age + '</b><span>' + esc(x.text) + '</span></li>').join('');
      const statDefs: [string, string, string][] = [['VIT','体魄','vit'],['FAR','远见','fars'],['ART','技艺','arts'],['KNO','学识','know'],['WIL','意志','will'],['FAM','声望','fame'],['WEA','财富','wealth']];
      const statHtml = statDefs.map(([k, l, key]) => '<div class="doc9-inspect-cell"><b>' + k + '</b><span>' + l + '</span><i>' + Math.round(Number((life.stats as any)[key]) || 0) + '</i></div>').join('');
      html = '<div class="doc9">' +
        '<div class="doc9-paper">' +
          '<div class="doc9-head">' +
            '<span class="doc9-index" aria-hidden="true">6</span>' +
            '<div class="doc9-title"><small>' + esc(tradeBrand) + '</small><b>ORDER FORM</b><em>PRIVATE COMMISSION · ARCHIVE COPY</em></div>' +
            '<div class="doc9-order"><span>ORDER NO.</span><b>KTC-' + no + '</b><small>' + esc(baseHead) + '</small></div>' +
          '</div>' +
          '<div class="doc9-rule"></div>' +
          '<div class="doc9-fields">' +
            '<div><span>CONSIGNEE</span><b>' + esc(life.name) + '</b></div>' +
            '<div><span>ORIGIN</span><b>' + esc(birthPlace) + '</b></div>' +
            '<div><span>ROUTE</span><b>' + esc(careerLine) + '</b></div>' +
            '<div><span>CONTAINER</span><b>KTC-20 / ' + no + '</b></div>' +
            '<div><span>SEAL</span><b>INTACT / UNVERIFIED</b></div>' +
            '<div><span>TERMS</span><b>FOB · ARCHIVE</b></div>' +
            '<div><span>ISSUED</span><b>' + esc(baseHead) + '</b></div>' +
            '<div><span>STATUS</span><b>' + statusShort + '</b></div>' +
            '<div><span>INSPECTION</span><b>ARCHIVE / VERIFIED</b></div>' +
          '</div>' +
          '<div class="doc9-sheetwrap">' +
            '<table class="doc9-summary">' +
              '<tr><th>INSPECTION</th><td><div class="doc9-inspect-inline">' + statHtml + '</div></td></tr>' +
              '<tr><th>REMARKS</th><td><p>' + esc(clipAtSentence(summaryText, 110)) + '</p></td></tr>' +
              '<tr><th>EVENT LOG</th><td><ul class="doc9-event-list">' + doc9Events + '</ul></td></tr>' +
            '</table>' +
            '<table class="doc9-form">' +
              '<colgroup><col style="width:28px"><col style="width:126px"><col style="width:150px"><col style="width:28px"><col style="width:54px"></colgroup>' +
              '<thead><tr><th>#</th><th>DESCRIPTION</th><th>DETAIL</th><th>QTY</th><th>VALUE</th></tr></thead>' +
              '<tbody>' +
                '<tr><td>1</td><td>PERSONAL RECORD</td><td>' + esc(life.name) + '</td><td>1</td><td>ARCHIVE</td></tr>' +
                '<tr><td>2</td><td>CAREER LEDGER</td><td>' + esc(careerLine) + '</td><td>1</td><td>ARCHIVE</td></tr>' +
                '<tr><td>3</td><td>CAMPAIGN MANIFEST</td><td>' + esc(campLine) + '</td><td>1</td><td>ARCHIVE</td></tr>' +
                '<tr><td>4</td><td>UNSPECIFIED CARGO</td><td>SEALED</td><td>1</td><td>—</td></tr>' +
                '<tr><td>5</td><td>DOCUMENT CASE</td><td>ARCHIVE COPY</td><td>1</td><td>—</td></tr>' +
                '<tr><td>6</td><td>INSPECTION NOTE</td><td>ATTACHED</td><td>1</td><td>—</td></tr>' +
                '<tr><td>7</td><td>UNLISTED ITEM</td><td>REDACTED</td><td>1</td><td>—</td></tr>' +
                '<tr><td>8</td><td>HANDLING</td><td>STANDARD</td><td>1</td><td>—</td></tr>' +
                '<tr class="doc9-form-sum"><th colspan="3">SUBTOTAL / FREIGHT / INSURANCE</th><td colspan="2">ARCHIVE VALUE · PREPAID · INCLUDED</td></tr>' +
                '<tr class="doc9-form-sum"><th colspan="3">TOTAL DUE</th><td colspan="2">—</td></tr>' +
              '</tbody>' +
            '</table>' +
            '<div class="doc9-photo-wrap"><span class="doc9-tape" aria-hidden="true"></span><div class="doc9-photo" aria-hidden="true"></div><span class="doc9-photo-cap">CONTAINER KTC-20 · DOCUMENTED</span></div>' +
          '</div>' +
          '<div class="doc9-terms"><span>TERMS / CONDITIONS</span><p>GOODS CARRIED AT OWNER RISK. THIS ORDER IS AN ARCHIVE COPY AND IS NOT NEGOTIABLE. CONTAINER PHOTOGRAPH ATTACHED FOR IDENTIFICATION ONLY.</p></div>' +
          '<div class="doc9-substamps" aria-hidden="true">' + sealSubs6.map((x, i) => '<span class="doc9-substamp" style="--stamp-src:url(' + x.src + ');--tilt:' + x.tilt + 'deg"></span>').join('') + '</div>' +
          '<div class="doc9-achv-strip" aria-hidden="true">' + achv6 + '</div>' +
          '<div class="doc9-tear"><span>CUSTOMER COPY · TEAR HERE</span><span class="doc9-barcode" aria-hidden="true"></span><span>KTC-' + no + '</span></div>' +
          '<div class="doc9-foot"><span>' + esc(tradeBrand) + ' · ORDER FORM · ARCHIVE COPY</span><span>STYLE ' + (styleIndex + 1) + ' / 7</span></div>' +
        '</div>' +
        (mainStamp ? '<span class="doc9-mainstamp" aria-hidden="true" style="--stamp-src:url(' + mainStamp + ')"></span>' : '') +
      '</div>'
    }
    const decor = '<div class="ds-collage" aria-hidden="true">' +
      '<i class="ds-paper-back back-one"></i><i class="ds-paper-back back-two"></i>' +
      '<span class="ds-tape tape-one"></span><span class="ds-tape tape-two"></span>' +
      '<span class="ds-clip"></span>' +
      '<span class="ds-clue-badge"><b>' + (styleIndex + 1) + '</b><small>ARCHIVE</small></span>' +
      '<span class="ds-evidence-stack"><i></i><i></i></span>' +
      '<span class="ds-barcode"></span><span class="ds-punch p1"></span><span class="ds-punch p2"></span>' +
      '<span class="ds-stamp">ARCHIVE // ' + esc(String(life.birthYear).slice(-2)) + '</span>' +
      '</div>';
    box.innerHTML = '<div class="dossier-sheet ds-' + style.key + '">' + decor + '<div class="ds-style-label">ARCHIVE STYLE // ' + (styleIndex + 1) + ' / 7 · ' + style.name + '</div>' + html + '</div>';
    // 自查：三套主档案应保持接近 560:780 的画幅，避免内容把某一套撑高
    setTimeout(() => {
      const sheetEl = box.querySelector('.dossier-sheet') as HTMLElement | null;
      if (!sheetEl || typeof sheetEl.getBoundingClientRect !== 'function') return;
      const r = sheetEl.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const ratio = r.width / r.height;
      const target = 560 / 780;
      if (Math.abs(ratio - target) > 0.02) {
        console.warn('[dossier-proportion]', style.key, 'ratio', ratio.toFixed(3), 'target', target.toFixed(3), 'size', r.width.toFixed(1) + 'x' + r.height.toFixed(1));
      }
    }, 0);
  }

  function finish(): void {
    if (!life) return;
    finished = true;
    clearAutosave();
    refreshContinueButton();
    if (timer !== null) win.clearInterval(timer);
    const e = makeEnding(life);
    $('#e-rank').innerHTML = nixieDigits(e.score);
    $('#e-title').textContent = e.title;
    $('#e-text').textContent = e.text + (life.deathCause && life.deathCause !== '此后的事，史书上还没有写' ? '（死因：' + life.deathCause + '）' : '');
    $('#e-summary').textContent = e.summary || '';
    $('#e-summary-wrap').classList.toggle('hidden', !e.summary);
    $('#e-span').textContent = life.birthYear + ' — ' + life.year + '　·　' + life.birthCountry;
    $('#e-age').textContent = life.age + ' 岁';
    $('#e-career').textContent = e.career;
    $('#e-fame').textContent = String(life.stats.fame);
    const rankword = $('#e-rankword');
    rankword.textContent = e.rankText;
    const rankCell = (rankword as any).closest ? (rankword as any).closest('.egrid > div') : null;
    if (rankCell) rankCell.classList.toggle('hidden', !e.rankText);

    /* 成就 */
    const achv = $('#e-achv');
    achv.innerHTML = '';
    const got = achievementNames(life);
    achv.classList.add('hidden');
    if (got.length) {
      for (const n of got) {
        const tag = doc.createElement('span');
        tag.className = 'tag';
        tag.textContent = n;
        achv.appendChild(tag);
      }
    } else {
      const none = doc.createElement('span');
      none.className = 'none';
      none.textContent = '这一生没有留下什么标签。';
      achv.appendChild(none);
    }

    renderDossier(e);
    recordArchive(e);

    const tl = $('#e-tl');
    tl.innerHTML = '';
    const marks = life.log.filter(x => x.kind !== 'daily').slice(-16);
    for (const x of marks) {
      const line = doc.createElement('div');
      const b = doc.createElement('b');
      b.textContent = x.age === 0 ? '出生' : x.age + '岁';
      const span = doc.createElement('span');
      span.textContent = x.text;
      line.appendChild(b);
      line.appendChild(span);
      tl.appendChild(line);
    }

    $('#game').classList.add('hidden');
    $('#end').classList.remove('hidden');
    win.scrollTo(0, 0);
  }

  async function downloadDossier(): Promise<void> {
    if (!life) return;
    const btn = $('#btn-download') as HTMLButtonElement;
    const sheet = $('#e-dossier .dossier-sheet') as HTMLElement | null;
    if (!sheet) return;
    const old = btn.textContent;
    btn.disabled = true;
    btn.textContent = '生成中…';
    try {
      await (doc as any).fonts?.ready;
      const rect = sheet.getBoundingClientRect();
      /* 所有档案统一导出 560×780，外加 30px 透明安全边距，2 倍图固定 1240×1680 */
      const exportW = 560;
      const exportH = 780;
      const pad = 30;
      const canvasW = exportW + pad * 2;
      const canvasH = exportH + pad * 2;
      /* foreignObject 的媒体查询按 SVG 视口计算；低于 760 会误触发档案的移动端单列布局。 */
      const viewportWidth = Math.max(900, canvasW);
      let cssText = '';
      for (const sheetCss of Array.from(doc.styleSheets)) {
        try {
          for (const rule of Array.from(sheetCss.cssRules)) cssText += rule.cssText + '\n';
        } catch { /* cross-origin stylesheet */ }
      }
      const clone = sheet.cloneNode(true) as HTMLElement;
      clone.style.margin = '0';
      clone.style.transform = 'none';
      clone.style.position = 'absolute';
      clone.style.left = Math.round((viewportWidth - exportW) / 2) + 'px';
      clone.style.top = pad + 'px';
      clone.style.width = exportW + 'px';
      clone.style.height = exportH + 'px';
      clone.style.minHeight = exportH + 'px';
      clone.style.border = 'none';
      clone.style.outline = 'none';
      clone.style.boxShadow = 'none';
      const wrap = doc.createElement('div');
      wrap.setAttribute('xmlns', 'http://www.w3.org/1999/xhtml');
      wrap.setAttribute('style', 'box-sizing:border-box;width:' + viewportWidth + 'px;height:' + canvasH + 'px;padding:0;background:transparent;margin:0;position:relative;');
      const styleEl = doc.createElement('style');
      styleEl.textContent = cssText;
      wrap.appendChild(styleEl);
      wrap.appendChild(clone);
      const width = viewportWidth;
      const height = canvasH;
      const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + width + '" height="' + height + '" viewBox="0 0 ' + width + ' ' + height + '"><foreignObject width="100%" height="100%">' + new XMLSerializer().serializeToString(wrap) + '</foreignObject></svg>';
      /* data URL 而非 blob：Chromium 会把 blob SVG 的 foreignObject 画布标为 tainted */
      const svgUrl = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
      const img = new Image();
      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error('dossier svg load failed'));
        img.src = svgUrl;
      });
      const scale = 2;
      const sheetX = (viewportWidth - exportW) / 2;
      const sx = sheetX - pad;
      const canvas = doc.createElement('canvas');
      canvas.width = Math.round(canvasW * scale);
      canvas.height = Math.round(canvasH * scale);
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('canvas unavailable');
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.scale(scale, scale);
      ctx.drawImage(img, sx, 0, canvasW, canvasH, 0, 0, canvasW, canvasH);
      const png = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, 'image/png'));
      if (!png) throw new Error('png export failed');
      const pngUrl = URL.createObjectURL(png);
      const a = doc.createElement('a');
      a.href = pngUrl;
      a.download = '泰拉一生-人生档案.png';
      a.click();
      setTimeout(() => URL.revokeObjectURL(pngUrl), 4000);
      btn.textContent = '已下载';
      setTimeout(() => { btn.textContent = old; btn.disabled = false; }, 1200);
      return;
    } catch {
      /* 图片导出失败时退回到独立 HTML，至少能保存/打印 */
      try {
        const sheet2 = $('#e-dossier .dossier-sheet');
        if (sheet2) {
          const html = '<!doctype html><html lang="zh-CN"><meta charset="utf-8"><title>泰拉一生 · 人生档案</title><style>body{margin:0;background:#080b0d;padding:34px;display:flex;justify-content:center}</style>' + sheet2.outerHTML + '</html>';
          const url = URL.createObjectURL(new Blob([html], { type: 'text/html;charset=utf-8' }));
          const a = doc.createElement('a');
          a.href = url; a.download = '泰拉一生-人生档案.html'; a.click();
          setTimeout(() => URL.revokeObjectURL(url), 4000);
          btn.textContent = '已下载 HTML';
        }
      } catch { btn.textContent = '下载失败'; }
      setTimeout(() => { btn.textContent = old; btn.disabled = false; }, 1400);
    }
  }

  function toText(): string {
    if (!life) return '';
    const head = `《泰拉一生》${life.name}｜${life.birthCountry}${life.birthCountry !== life.country ? ' → ' + life.country : ''}｜${life.race.n}｜${life.careerName()}\n`;
    const body = life.log.map(x => `[${x.age}岁] ${x.text}`).join('\n');
    const e = makeEnding(life);
    return head + body + `\n\n人生总结：${e.summary}\n\n—— ${e.title}（评分 ${e.score}，${life.age} 岁）`;
  }

  /* 事件绑定 */
  $('#choice-auto').onclick = toggleAuto;
  $('#btn-start').onclick = () => startLife();
  $('#btn-continue').onclick = continueSaved;
  $('#btn-archive-open').onclick = openArchive;
  $('#btn-archive-close').onclick = closeArchive;
  $('#btn-archive-clear').onclick = clearArchive;
  $('#btn-import-open').onclick = openImport;
  $('#btn-import-close').onclick = closeImport;
  $('#btn-import-run').onclick = runImport;
  $('#btn-birth-confirm').onclick = confirmBirth;
  $('#btn-birth-reroll').onclick = () => startLife(true);
  $('#btn-birth-back').onclick = () => { $('#birth').classList.add('hidden'); $('#start').classList.remove('hidden'); };
  $('#btn-pause').onclick = () => {
    paused = !paused;
    $('#btn-pause').textContent = paused ? '继续' : '暂停';
    $('#btn-pause').classList.toggle('on', !paused);
  };
  $$('[data-speed]').forEach(b => { b.onclick = () => setSpeed(Number(b.dataset.speed)); });
  $('#btn-abandon').onclick = () => {
    if (!life) return;
    life.flags.add('abandoned');
    life.alive = false;
    life.deathCause = '';
    finish();
  };
  $('#btn-download').onclick = () => { void downloadDossier(); };
  $('#btn-again').onclick = () => {
    ($('#f-seed') as HTMLInputElement).value = '';
    startLife();
  };
  $('#btn-home').onclick = () => {
    $('#end').classList.add('hidden');
    $('#game').classList.add('hidden');
    $('#start').classList.remove('hidden');
  };
  $('#btn-copy-replay').onclick = async () => {
    const btn = $('#btn-copy-replay');
    if (!life) return;
    const data = replaySnapshot();
    if (!data) return;
    try {
      await navigator.clipboard.writeText(JSON.stringify(data, null, 2));
      btn.textContent = '已复制';
    } catch (err) {
      btn.textContent = '复制失败';
    }
    win.setTimeout(() => { btn.textContent = '复制回放 JSON'; }, 1600);
  };

  $('#btn-copy').onclick = async () => {
    const btn = $('#btn-copy');
    try {
      await navigator.clipboard.writeText(toText());
      btn.textContent = '已复制';
    } catch (err) {
      btn.textContent = '复制失败';
    }
    win.setTimeout(() => { btn.textContent = '复制这一生'; }, 1600);
  };

  function openCareer(): void {
    if (!life) return;
    const body = $('#career-body');
    if (!body) return;
    const p = life.careerProgress();
    const career = life.career;
    const lc = career ? localCareer(life.country, career) : null;
    const stages = lc ? [...lc.stages] : (career && CAREERS[career] ? [...CAREERS[career].stages] : []);
    const pay = lc ? [...lc.pay] : (career && CAREERS[career] ? (CAREERS[career].pay || []) : []);
    const tier = p ? p.tier : life.careerTier;
    let html = '<div class="career-hero"><div><h2>' + life.careerName() + '</h2><p>' +
      (career ? (lc ? lc.local + ' · ' : '') + '当前等级 ' + (tier + 1) + (stages.length ? ' / ' + stages.length : '') : '目前没有正式职业') +
      (life.army ? ' · ' + life.army : '') + '</p></div><div class="career-badge">' +
      (life.has('retired') ? '已退休' : career ? 'ACTIVE TRACK' : 'NO TRACK') + '</div></div>';
    if (stages.length) {
      html += '<div class="career-path">';
      stages.forEach((st, i) => {
        const cls = i === tier ? ' current' : i < tier ? ' past' : '';
        html += '<div class="career-step' + cls + '"><div class="lv">LV ' + (i + 1) + '</div><b>' + st + '</b>' +
          (pay[i] !== undefined ? '<span>年俸 ' + pay[i] + '</span>' : '') + '</div>';
      });
      html += '</div>';
    }
    if (p && tier < 3) {
      const ready = p.years >= p.need && p.have >= p.needStat;
      html += '<div class="career-next"><h3>下一级 · ' + (p.next || '—') + '</h3><div class="career-prog">' +
        '<div><label><span>资历</span><b>' + p.years + ' / ' + p.need + ' 年</b></label><div class="track"><i style="width:' + Math.min(100, p.years / Math.max(1, p.need) * 100) + '%"></i></div></div>' +
        '<div><label><span>' + ({ vit: '体魄', fars: '远见', arts: '源石技艺', know: '学识', will: '意志', fame: '声望', wealth: '财富' } as Record<string, string>)[p.statKey] + '</span><b>' + p.have + ' / ' + p.needStat + '</b></label><div class="track"><i style="width:' + Math.min(100, p.have / Math.max(1, p.needStat) * 100) + '%"></i></div></div></div>' +
        '<p class="career-note">' + (ready ? '条件已经够了，下一次年结算就会晋升。' : '资历和主属性都到位后，才会自然晋升。') + '</p></div>';
    } else if (career) {
      html += '<div class="career-next"><h3>职业状态</h3><p class="career-note">' + (life.has('retired') ? '已经退休，职业进度停止。' : '已经走到本行顶端，或这是一条没有常规晋升的特殊路线。') + '</p></div>';
    }
    /* 来历：当前状态在主面板，前因后果只放在职业路线详情里 */
    const origin = (life as any).origin;
    const transitions = (life as any).transitions || [];
    if (origin || transitions.length) {
      const kindLabel: Record<string, string> = { career: '职业', rank: '等级', country: '国家', place: '地点', estate: '阶层', family: '家族', name: '姓名' };
      const line = (t: any): string => {
        const reason = t.reason ? ' · ' + escHtml(String(t.reason)) : '';
        return '<div class="career-history-item"><span>' + t.year + (t.month ? '.' + t.month : '') + '</span><b>' +
          (kindLabel[t.kind] || t.kind) + '</b>' + escHtml(String(t.from || '—')) + ' → ' + escHtml(String(t.to || '—')) + reason + '</div>';
      };
      const familyStatusLabel: Record<string, string> = {
        retained: '名分保留', suspended: '名分暂挂', renounced: '已放弃家族', lost: '名分被剥夺'
      };
      const originText = origin
        ? [origin.country, origin.family, origin.estate].filter(Boolean).map((x: string) => escHtml(x)).join(' · ')
          + ((life as any).familyStatus && (life as any).familyStatus !== 'retained'
            ? ' · ' + escHtml(familyStatusLabel[(life as any).familyStatus] || (life as any).familyStatus)
            : '')
        : '';
      html += '<div class="career-history"><h3>来历</h3>' +
        (originText ? '<div class="career-history-origin">出身：' + originText + '</div>' : '') +
        (transitions.length ? '<div class="career-history-list">' + transitions.slice(-10).map(line).join('') + '</div>' : '') +
        '</div>';
    }
    const pool = ((COUNTRIES[life.country] || {}).careers || []).filter(k => k !== career);
    const rows: string[] = [];
    for (const k of pool.slice(0, 8)) {
      const c = localCareer(life.country, k);
      const stages2 = c ? c.stages : (CAREERS[k] ? CAREERS[k].stages : []);
      if (!stages2.length) continue;
      const gate = c ? ' · 需 ' + (STAT_LABEL[c.gate.stat] || c.gate.stat) + ' ' + c.gate.min : '';
      rows.push('<div class="career-transfer"><b>' + stages2[0] + '</b>' + (c && c.local ? ' · ' + c.local : '') + gate + '</div>');
    }
    html += '<div class="career-transfers"><h3>本地可转行当</h3><div class="career-transfer-list">' + (rows.join('') || '<span class="career-empty">没有更多本地行当。</span>') + '</div></div>';
    body.innerHTML = html;
    $('#career-overlay').classList.remove('hidden');
  }

  interface RelationNode {
    id: string; name: string; fullName?: string; role: string; avatar: string; trust: number; desc: string; portrait?: string;
  }
  let selectedRelation: RelationNode | null = null;

  function relationNodes(): RelationNode[] {
    if (!life) return [];
    const out: RelationNode[] = [];
    const shortPerson = (name: string): string => {
      const parts = name.split('·').map(x => x.trim()).filter(Boolean);
      if (parts.length >= 3) return parts[0] + '·' + parts[parts.length - 1];
      return name.length > 11 ? name.slice(0, 10) + '…' : name;
    };
    const kp = (key: string): string | undefined => (life.country === '谢拉格' || life.birthCountry === '谢拉格') ? KJERAG_PORTRAITS[key] : undefined;
    const trust = (base: number) => Math.max(1, Math.min(99, Math.round(base)));
    const group = (COUNTRIES[life.birthCountry] || { group: 'west' }).group || 'west';
    const famRng = mulberry32(hashSeed(String(life.seed) + ':family-members'));
    /* 主角与家人同姓；主角名是“名·姓”时直接沿用主角的姓。 */
    const nameInfo = life.nameInfo || inferNameInfo(life.name, group);
    const playerSurname = nameInfo.surname || '';
    const genderedSurname = (surname: string, gender: string): string => {
      if (!surname) return surname;
      if (gender === '男' && /[娃娅]$/.test(surname)) return surname.slice(0, -1) + '夫';
      if (gender === '女' && /夫$/.test(surname)) return surname.slice(0, -1) + '娃';
      return surname;
    };
    const keepSurname = (n: string, fallback: string, gender: string): string => {
      const surname = genderedSurname(playerSurname || fallback, gender);
      if (!surname || !n.includes('·')) return n;
      const parts = n.split('·');
      return [...parts.slice(0, -1), surname].join('·');
    };
    const usedFamilyNames = new Set<string>([life.name]);
    const sibGender = famRng() < 0.5 ? '男' : '女';
    const nobleFamily = nameInfo.format === 'patronymic' ? makeNobleFamilyNameInfos(nameInfo, famRng, sibGender) : null;
    const makeFamilyName = (gender: string, fallback: string): string => {
      let n = '';
      for (let guard = 0; guard < 12; guard++) {
        n = keepSurname(makeName(famRng, group, gender as '男' | '女'), fallback, gender);
        if (!usedFamilyNames.has(n)) break;
      }
      usedFamilyNames.add(n);
      return n;
    };
    const fatherName = nobleFamily ? formatNameInfo(nobleFamily.father) : makeFamilyName('男', '');
    const fatherSurname = fatherName.includes('·') ? (fatherName.split('·').pop() || '') : '';
    const motherName = nobleFamily ? formatNameInfo(nobleFamily.mother) : makeFamilyName('女', fatherSurname);
    const siblingName = nobleFamily ? formatNameInfo(nobleFamily.sibling) : makeFamilyName(sibGender, fatherSurname);
    out.push({
      id: 'father', name: shortPerson(fatherName), fullName: fatherName, role: '父亲', avatar: '父', portrait: kp('father'),
      trust: trust(52 + life.stats.will / 7),
      desc: '他教会你家里第一件活怎么干，也教会你哪些话不该在饭桌上问。'
    });
    out.push({
      id: 'mother', name: shortPerson(motherName), fullName: motherName, role: '母亲', avatar: '母', portrait: kp('mother'),
      trust: trust(62 + life.stats.will / 8),
      desc: '她总能在你开口之前，从你脸上看出你今天有没有吃亏。'
    });
    out.push({
      id: 'sibling', name: shortPerson(siblingName), fullName: siblingName, role: sibGender === '男' ? '兄弟' : '姐妹', avatar: '亲', portrait: kp(sibGender === '男' ? 'brother' : 'sister'),
      trust: trust(48 + life.stats.will / 9),
      desc: '小时候你们抢过同一样东西，后来又一起瞒过同一件事。'
    });
    const named: { flag: string; id: string; name: string; role: string; avatar: string; trust: number; desc: string }[] = [
      { flag: 'talulah', id: 'npc_talulah', name: '塔露拉', role: '整合运动', avatar: '塔', trust: trust(46 + life.stats.will / 8), desc: '你没有真正和她说过几句话，但队伍里的人都记得她走路时看地面的样子。' },
      { flag: 'tulin', id: 'npc_tulin', name: '图林', role: '感染者的队伍', avatar: '图', trust: trust(44 + life.stats.will / 7), desc: '她记得每一个名字，也记得谁没有回来。你跟着她走过一段路。' },
      { flag: 'hilda', id: 'npc_hilda', name: '希尔达', role: '追随者', avatar: '希', trust: trust(42 + life.stats.know / 8), desc: '她总说要去一个更好的地方。你没有完全信，但还是跟着走过。' },
      { flag: 'saw_patriot', id: 'npc_patriot', name: '爱国者', role: '温迪戈', avatar: '爱', trust: trust(40 + life.stats.vit / 10), desc: '你见过他一个人站在队伍前面。后来再听见这个名字，是在别人的回忆里。' }
    ];
    for (const n of named) {
      if (life.has(n.flag)) out.push({ id: n.id, name: n.name, role: n.role, avatar: n.avatar, trust: n.trust, desc: n.desc });
    }
    if (life.career) {
      out.push({
        id: 'mentor', name: '带你入行的人', role: life.careerName(), avatar: '师', portrait: kp('mentor'),
        trust: trust(38 + life.careerTier * 13 + life.stats.fame / 8),
        desc: '你入行时，他/她递给你第一件工具，也告诉你哪些话不要说。'
      });
    }
    const camps = [...new Set((life.trace || []).filter(x => x.campaign).map(x => x.campaign))] as string[];
    if (camps.length) {
      out.push({
        id: 'comrade', name: '同路的人', role: '战友', avatar: '伴', portrait: kp('comrade'),
        trust: trust(40 + camps.length * 9 + life.stats.will / 10),
        desc: '你们在' + camps.slice(0, 2).map(id => (CAMPAIGNS[id] && CAMPAIGNS[id].name) || id).join('、') + '里一起走过。后来有人还在，有人只剩名字。'
      });
    }
    if (life.has('student_movement') || life.has('student_organizer') || life.has('student_council')) {
      out.push({
        id: 'student_friend', name: '学生运动里的同伴', role: '同学', avatar: '学',
        trust: trust(44 + life.stats.know / 5), desc: '你们一起印过东西、传过话，也一起被点名。'
      });
    } else if (life.has('rhodes')) {
      out.push({
        id: 'rhodes', name: '罗德岛的人', role: '办事处', avatar: '医',
        trust: trust(35 + life.stats.know / 7), desc: '他们登记过你的名字，也给过你几包药。你记得那份价目表。'
      });
    }
    out.push({
      id: 'traveler', name: '路上认识的人', role: '旧识', avatar: '路',
      trust: trust(34 + life.stats.fars / 5 + camps.length * 5),
      desc: '你们在站台、车队或难民营里说过几句话。后来没有再联系，但你还记得他/她报的站名。'
    });
    if (life.has('reunion') && !life.has('talulah')) {
      out.push({
        id: 'old_reunion', name: '旧队里的人', role: '整合运动', avatar: '队',
        trust: trust(30 + life.stats.will / 7), desc: '袖标摘下来以后，有些人再没见过。有些名字在夜里还会想起来。'
      });
    }
    if (life.has('wanted') || life.has('hunted')) {
      out.push({
        id: 'rival', name: '追查你的人', role: '对头', avatar: '敌', portrait: kp('rival'),
        trust: trust(18 + life.stats.fars / 8), desc: '你们没有真正说过几句话，但都记得对方的走路声。'
      });
    }
    if (life.has('informer')) {
      out.push({
        id: 'informed', name: '被你举报的那家人', role: '旧债', avatar: '债', portrait: kp('servant'),
        trust: trust(20 + life.stats.will / 12), desc: '你后来在街口见过她。她没有骂你，只是看了你很久。'
      });
    }
    if (life.estate === '贵族' || life.stats.fame >= 50) {
      out.push({
        id: 'patron', name: '旧贵族/靠山', role: '人脉', avatar: '势',
        trust: trust(42 + life.stats.fame / 5 + life.stats.know / 8),
        desc: '你在席上见过他/她。后来你遇到麻烦，第一个想到的名字就是这一位。'
      });
    }
    return out.slice(0, 8);
  }

  function relationLayoutPoints(nodes: RelationNode[]): { x: number; y: number }[] {
    const cx = 500, cy = 310;
    const CLUSTER: Record<string, number> = {
      father: 205, mother: 228, sibling: 251,
      mentor: 32, patron: 48, student: 72, rhodes: 95, traveler: 120,
      informed: 272, old_reunion: 286, comrade: 306, rival: 332
    };
    const layRng = mulberry32(hashSeed(String(life!.seed) + ':relation-board'));
    const points = nodes.map(n => {
      const base = CLUSTER[n.id] ?? (layRng() * 360);
      const a = (base + (layRng() * 24 - 12)) * Math.PI / 180;
      const rad = 185 + layRng() * 95;
      return { x: cx + Math.cos(a) * rad, y: cy + Math.sin(a) * rad * 0.82 };
    });
    for (let it = 0; it < 34; it++) {
      for (let i = 0; i < points.length; i++) for (let j = i + 1; j < points.length; j++) {
        let dx = points[j].x - points[i].x, dy = points[j].y - points[i].y;
        let d = Math.sqrt(dx * dx + dy * dy) || 1;
        if (d < 142) {
          const push = (142 - d) / 2;
          dx /= d; dy /= d;
          points[i].x -= dx * push; points[i].y -= dy * push;
          points[j].x += dx * push; points[j].y += dy * push;
        }
      }
      for (const p of points) { p.x = Math.max(90, Math.min(910, p.x)); p.y = Math.max(70, Math.min(550, p.y)); }
    }
    return points;
  }

  function showRelationDetail(n: RelationNode): void {
    selectedRelation = n;
    $('#rel-detail').textContent = (n.fullName || n.name) + ' · ' + n.role + ' · 信任 ' + n.trust + ' —— ' + n.desc;
    const b = $('#btn-rel-act') as HTMLButtonElement;
    if (!b) return;
    const used = !!(life && life.has('rel_used_' + n.id));
    const inCampaign = !!(life && (life as any).campaign);
    b.disabled = used || inCampaign;
    const isFamily = ['father', 'mother', 'sibling'].includes(n.id);
    b.textContent = inCampaign ? '战时无法离队' : used ? '已经找过' : n.trust < 30 ? '去把话说开' : isFamily ? '回去看看' : n.id === 'mentor' ? '去请教' : n.id === 'comrade' ? '去喝一杯' : '去见他/她';
  }

  function relationAction(): void {
    if (!life || !selectedRelation) return;
    if ((life as any).campaign) {
      showRelationDetail(selectedRelation);
      return;
    }
    const n = selectedRelation;
    const key = 'rel_used_' + n.id;
    if (life.has(key)) return;
    life.flag(key);
    let line = '';
    if (n.trust < 30) {
      life.add({ will: 2, fame: -1 });
      line = '你去找了' + (n.fullName || n.name) + '。话没有说圆，但至少没有再躲。';
    } else if (['father', 'mother', 'sibling'].includes(n.id)) {
      life.add({ will: 2, wealth: -1 });
      line = '你回去看了看家里人。屋子还是那样，桌上多了一副碗筷。';
    } else if (n.id === 'mentor') {
      life.add({ know: 2, will: 1 });
      line = '你去找带你入行的人。他/她没问你现在混得怎么样，只问你还记不记得第一课。';
    } else if (n.id === 'comrade') {
      life.add({ will: 2, fame: 1 });
      line = '你和同路的人喝了一次酒。没人提那些没回来的人，但都往空位上放了一只杯子。';
    } else {
      life.add({ will: 2, fame: 1 });
      line = '你去见了' + (n.fullName || n.name) + '。你们说了一会儿话，临走时都没有把话说死。';
    }
    life.logYear(line, 'milestone');
    renderNew();
    renderStats();
    renderHeader();
    showRelationDetail(n);
  }

  function renderRelations(): void {
    if (!life) return;
    const nodes = relationNodes();
    const stage = $('#rel-stage');
    const lineBox = $('#rel-lines');
    const box = $('#rel-nodes');
    if (!stage || !lineBox || !box) return;
    box.innerHTML = '';
    lineBox.innerHTML = '';
    const cx = 500, cy = 310;
    const points = relationLayoutPoints(nodes);
    let lines = '';
    points.forEach(p => { lines += '<line class="rel-lines-line" x1="' + cx + '" y1="' + cy + '" x2="' + p.x.toFixed(1) + '" y2="' + p.y.toFixed(1) + '"/>'; });
    const byId = new Map(nodes.map((n, i) => [n.id, points[i]]));
    const threads: [string, string][] = [['father', 'mother'], ['mother', 'sibling'], ['father', 'sibling'], ['mentor', 'student'], ['mentor', 'rhodes'], ['rhodes', 'traveler'], ['comrade', 'rival'], ['old_reunion', 'comrade']];
    for (const [a, b] of threads) {
      const pa = byId.get(a), pb = byId.get(b);
      if (pa && pb) lines += '<line class="rel-lines-thread" x1="' + pa.x.toFixed(1) + '" y1="' + pa.y.toFixed(1) + '" x2="' + pb.x.toFixed(1) + '" y2="' + pb.y.toFixed(1) + '"/>';
    }
    lineBox.innerHTML = lines;
    const nodeHtml = (o: { name: string; fullName?: string; role: string; avatar: string; trust?: number; portrait?: string }, x: number, y: number, center = false, tilt = 0) => {
      const el = doc.createElement('div');
      el.className = 'rel-node' + (center ? ' center' : '');
      el.style.left = (x / 10) + '%';
      el.style.top = (y / 6.2) + '%';
      const tiltValue = (center ? 0 : tilt) + 'deg';
      if (typeof (el.style as any).setProperty === 'function') (el.style as any).setProperty('--tilt', tiltValue);
      else (el.style as any)['--tilt'] = tiltValue;
      const av = doc.createElement('div');
      av.className = 'rel-avatar' + (o.portrait ? ' has-img' : '');
      if (o.portrait) {
        const im = doc.createElement('img');
        im.className = 'rel-avatar-img';
        im.src = o.portrait;
        im.alt = o.name;
        im.width = 48;
        im.height = 48;
        av.appendChild(im);
      } else {
        const gen = doc.createElement('span');
        gen.className = 'rel-avatar-generic';
        gen.setAttribute('aria-hidden', 'true');
        av.appendChild(gen);
      }
      const nm = doc.createElement('div');
      nm.className = 'rel-name';
      nm.textContent = o.name;
      if (o.fullName) nm.title = o.fullName;
      const rl = doc.createElement('div');
      rl.className = 'rel-role';
      rl.textContent = o.role;
      el.appendChild(av); el.appendChild(nm); el.appendChild(rl);
      if (o.trust !== undefined) {
        const tr = doc.createElement('div');
        tr.className = 'rel-trust' + (o.trust < 30 ? ' negative' : '');
        tr.textContent = '信任 ' + o.trust;
        el.appendChild(tr);
      }
      return el;
    };
    const relShortName = (name: string): string => {
      const parts = name.split('·').map(x => x.trim()).filter(Boolean);
      if (parts.length >= 3) return parts[0] + '·' + parts[parts.length - 1];
      return name.length > 11 ? name.slice(0, 10) + '…' : name;
    };
    const center = nodeHtml({ name: relShortName(life.name), fullName: life.name, role: life.careerName(), avatar: life.name.slice(0, 1) }, cx, cy, true, 0);
    box.appendChild(center);
    nodes.forEach((n, i) => {
      const el = nodeHtml(n, points[i].x, points[i].y, false, (i % 2 ? 1 : -1) * (0.35 + (i % 3) * 0.28));
      el.onclick = () => {
        for (const x of Array.from(box.querySelectorAll('.rel-node.active'))) x.classList.remove('active');
        el.classList.add('active');
        showRelationDetail(n);
      };
      box.appendChild(el);
    });
    const first = nodes[0];
    if (first) showRelationDetail(first);
  }

  function openRelations(): void {
    if (!life || life.age < RELATION_OPEN_AGE) return;
    renderRelations();
    $('#relations-overlay').classList.remove('hidden');
  }

  const openMap = () => {
    if (!life) return;
    $('#map-overlay').classList.remove('hidden');
    $('#map-overlay-svg').innerHTML = renderMap(life);
    overlayKey = life.country + '|' + (life.place || '') + '|' + (life.district || '') + '|' + life.year;
    $('#map-overlay-place').textContent = life.country + ' · ' + (life.place || '—') + ' · ' + life.year + '.' + (life.month || 1);
  };
  $('#map-panel').onclick = () => { if (life) $('#btn-map').click(); };
  $('#btn-map').onclick = (ev?: MouseEvent) => { ev?.stopPropagation(); openMap(); };
  $('#btn-map-mobile').onclick = openMap;
  $('#btn-relations').onclick = openRelations;
  $('#btn-relations-close').onclick = () => {
    $('#relations-overlay').classList.add('hidden');
    if (life && !finished) restartTimer();
  };
  $('#btn-career-route').onclick = openCareer;
  $('#btn-career-close').onclick = () => $('#career-overlay').classList.add('hidden');
  $('#btn-rel-act').onclick = relationAction;
  $('#btn-stats-mobile').onclick = () => { $('#stats').classList.toggle('mobile-open'); };
  $('#btn-map-close').onclick = () => $('#map-overlay').classList.add('hidden');
  $('#map-overlay').onclick = (e: MouseEvent) => { if (e.target === $('#map-overlay')) $('#map-overlay').classList.add('hidden'); };

  doc.addEventListener('keydown', (e: KeyboardEvent) => {
    const target = e.target as HTMLElement | null;
    const typing = !!target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT' || !!target.isContentEditable);
    if (e.code === 'Escape') {
      if (overlayOpen('#archive')) { closeArchive(); return; }
      if (overlayOpen('#import')) { closeImport(); return; }
      if (overlayOpen('#map-overlay')) { $('#map-overlay').classList.add('hidden'); return; }
      if (overlayOpen('#career-overlay')) { $('#career-overlay').classList.add('hidden'); return; }
      if (overlayOpen('#relations-overlay')) {
        $('#relations-overlay').classList.add('hidden');
        if (life && !finished) restartTimer();
        return;
      }
    }
    if (e.code === 'Space' && !typing && !anyOverlayOpen() && !$('#game').classList.contains('hidden')) {
      e.preventDefault();
      $('#btn-pause').click();
      return;
    }
    /* 1–9 直接选择当前事件选项 */
    if (!typing && !anyOverlayOpen() && /^[1-9]$/.test(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const panel = $('#choice');
      if (panel && !panel.classList.contains('hidden')) {
        const idx = Number(e.key) - 1;
        if (idx < pendingList.length && pendingOk[idx]) {
          e.preventDefault();
          pick(idx);
        }
      }
    }
  });

  /* URL 参数：?seed=&name=&country=&auto=1&speed=8&ff=20 */
  const qs = new URLSearchParams(win.location.search);
  if (qs.get('seed')) ($('#f-seed') as HTMLInputElement).value = qs.get('seed')!;
  if (qs.get('name')) ($('#f-name') as HTMLInputElement).value = qs.get('name')!;
  if (qs.get('country') && (PLAYABLE_COUNTRIES as readonly string[]).includes(qs.get('country')!)) countrySel.value = qs.get('country')!;
  if (qs.get('gender')) ($('#f-gender') as HTMLSelectElement).value = qs.get('gender')!;

  refreshContinueButton();

  if (qs.get('auto')) {
    startLife();
    confirmBirth();
    if (qs.get('speed')) setSpeed(Number(qs.get('speed')));
    let ff = Math.min(80, Math.max(0, Number(qs.get('ff')) || 0));
    const autoRng = mulberry32(hashSeed((life && life.seed || 'auto') + ':auto'));
    let guard = 0;
    while (ff > 0 && life && life.alive && !life.pending && guard++ < 400) {
      tick(life);
      ff--;
      let inner = 0;
      while (life.pending && life.alive && inner++ < 12) {
        showChoice(life.pending);
        if (!life.pending) break;
        const candidates = pendingList.map((_, i) => i).filter(i => pendingOk[i]);
        if (!candidates.length) { life.pending = null; break; }
        pick(candidates[Math.floor(autoRng() * candidates.length)]);
      }
    }
    renderNew();
    renderStats();
    renderHeader();
    if (qs.get('map')) $('#btn-map').click();
    if (qs.get('relations')) {
      let tries = 0;
      const openWhenReady = () => {
        if (!life) return;
        if (life.age >= RELATION_OPEN_AGE) { openRelations(); return; }
        if (tries++ < 40) setTimeout(openWhenReady, 200);
      };
      setTimeout(openWhenReady, 0);
    }
  }
}
