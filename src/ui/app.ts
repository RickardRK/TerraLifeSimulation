import { COUNTRIES, PLAYABLE_COUNTRIES } from '../data/countries';
import { CAREERS } from '../data/careers';
import { localCareer } from '../data/careerTables';
import { CAMPAIGNS } from '../data/campaigns/index';
import {
  createLife, tick, choose, resolveChoices, choiceList, describeChoice, choiceIdFor, makeEnding, achievementNames,
  makeName, hashSeed, mulberry32
} from '../engine/index';
import { SEASONS } from '../data/misc';
import { VICTORIA_DUCHIES } from '../data/victoria';
import type { State, StatKey } from '../types';
import { renderMap } from './map';
import { MAP_ICON_URSUS, MAP_ICON_VICTORIA, MAP_ICON_KJERAG } from '../data/mapIcons';
import { KJERAG_PORTRAITS } from '../data/portraits';
import { initLocale, t } from '../i18n/index';

function nixieDigits(n: number | string): string {
  const raw = String(n);
  return '<span class="nixie-stack"><span class="nixie-ghost" aria-hidden="true">' + String.fromCharCode(36).repeat(raw.length) + '</span><span class="nixie-live">' + raw + '</span></span>';
}

const STAT_LABEL: Record<string, string> = {
  vit: '体魄', fars: '远见', arts: '源石技艺', know: '学识',
  will: '意志', fame: '声望', wealth: '财富'
};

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
let rendered = 0;
let renderedRev = 0;
let deltaTimer: number | null = null;
  let mapKey = '';
  let overlayKey = '';
  let pendingList: import('../types').Choice[] = [];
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

  function relationMiniHtml(): string {
    if (!life) return '';
    if (life.age < RELATION_OPEN_AGE) return '<div class="rel-mini rel-mini-locked"><div class="rel-mini-head"><span>人情网</span><b>未开放</b></div><div class="rel-mini-locked-text">' + RELATION_OPEN_AGE + ' 岁后开放</div></div>';
    const all = relationNodes();
    const nodes = all.slice(0, 4);
    const esc = (s: unknown): string => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[c] as string));
    const cx = 110, cy = 76, rx = 74, ry = 50;
    let svg = '<svg viewBox="0 0 220 152" class="rel-mini-lines" aria-hidden="true">';
    const points = nodes.map((_, i) => {
      const a = (-90 + i * 360 / Math.max(1, nodes.length)) * Math.PI / 180;
      return { x: cx + Math.cos(a) * rx, y: cy + Math.sin(a) * ry };
    });
    points.forEach(p => { svg += '<line x1="' + cx + '" y1="' + cy + '" x2="' + p.x.toFixed(1) + '" y2="' + p.y.toFixed(1) + '"/>'; });
    svg += '<circle cx="' + cx + '" cy="' + cy + '" r="3"/>';
    svg += '</svg>';
    let h = '<div class="rel-mini"><div class="rel-mini-head"><span>人情网</span><b>' + all.length + ' 个关系</b></div><div class="rel-mini-stage">' + svg;
    h += '<div class="rel-mini-self" style="left:' + (cx / 2.2) + '%;top:' + (cy / 1.52) + '%">' + esc(life.name.slice(0, 1)) + '</div>';
    nodes.forEach((n, i) => {
      const x = points[i].x / 2.2, y = points[i].y / 1.52;
      h += '<div class="rel-mini-node" style="left:' + x + '%;top:' + y + '%" title="' + esc(n.name + ' · ' + n.role) + '">' + esc(n.avatar) + '<span>' + esc(n.role) + '</span></div>';
    });
    h += '</div><button type="button" class="rel-mini-open" data-rel-open>展开人情网</button></div>';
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
        <div class="row"><span>${STAT_LABEL[k]}${tag}</span><b>${shown}</b></div>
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

  const FOCUS_OPTIONS = [
    { key: 'work', label: '攒钱', desc: '工资/经商收益提高；每年财富 +2、体魄 -1' },
    { key: 'health', label: '保重', desc: '伤病/死亡检定降低；每年体魄 +2、财富 -1' },
    { key: 'craft', label: '本行', desc: '晋升更快；每年主属性 +1' },
    { key: 'quiet', label: '低调', desc: '危险事件/检定降低；每年远见 +1、声望 -1' }
  ] as const;

  function focusHtml(): string {
    if (!life || life.age < 15) return '';
    const active = FOCUS_OPTIONS.find(o => o.key === life!.focus);
    const idx = active ? FOCUS_OPTIONS.indexOf(active) : -1;
    const deg = idx < 0 ? 0 : idx * 90;
    let html = '<div class="focus-panel"><div class="focus-head"><span>年度重心</span><b>' + (active ? active.label : '未设定') + '</b></div>';
    html += '<div class="focus-dial" style="--rot:' + deg + 'deg">';
    html += '<div class="focus-ring"></div><div class="focus-knob"></div>';
    FOCUS_OPTIONS.forEach((o, i) => {
      html += '<button type="button" class="focus-stop f' + i + (o.key === life!.focus ? ' active' : '') + '" data-focus="' + o.key + '" title="' + o.desc + '">' + o.label + '</button>';
    });
    html += '<div class="focus-core">' + (active ? active.label : '选择') + '</div></div>';
    html += '<div class="focus-desc">' + (active ? active.desc : '选一个持续到下一次调整的年度方向') + '</div></div>';
    return html;
  }

  function renderHeader(): void {
    if (!life) return;
    $('#h-name').textContent = life.name;
    $('#h-age').innerHTML = nixieDigits(life.age) + ' 岁';
    $('#h-year').innerHTML = (life.campaign ? '战役 · ' : '') + nixieDigits(life.year) + ' 年 ' + nixieDigits(life.month || 1) + ' 月';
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
      lab.innerHTML = '感染 ' + nixieDigits(Math.round(life.infection)) + '%';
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
    btn.textContent = '─';
    btn.title = '收起选择框（观察进度）';
    btn.onclick = (ev) => {
      ev.stopPropagation();
      box.classList.toggle('collapsed');
      btn.textContent = box.classList.contains('collapsed') ? '□' : '─';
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
    const rows = choiceList(ev, life);
    /* 可选的排前面，置灰的排后面 */
    rows.sort((a, b) => Number(b.ok) - Number(a.ok));
    pendingList = rows.map(r => r.c);
    pendingOk = rows.map(r => r.ok);
    pendingWhy = rows.map(r => r.why);
    $('#choice-text').textContent = typeof ev.text === 'function' ? ev.text(life) : String(ev.text);
    const opts = $('#choice-opts');
    opts.innerHTML = '';
    rows.forEach((row, i) => {
      const c = row.c;
      const b = doc.createElement('button');
      if (!row.ok) b.className = 'off';
      const meta = describeChoice(c);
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
    if (minBtn) minBtn.textContent = '─';
    const selectableCount = rows.filter((row) => row.ok).length;
    const riskyCount = rows.filter((row) => row.ok && describeChoice(row.c).includes('☠')).length;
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
    const r = choose(life, i, pendingList);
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
  }

  function loop(): void {
    if (!life || finished || paused || life.pending) return;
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
      || ('S' + Date.now().toString(36) + Math.floor(Math.random() * 1e4));
    return createLife({ name: name || undefined, gender, country, seed });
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
    paused = false;
    autoRun = false;
    updateAutoButton();
    speed = 1;
    $('#log').innerHTML = '';
    $('#seedbox').textContent = 'seed · ' + s.seed;
    $('#start').classList.add('hidden');
    $('#birth').classList.add('hidden');
    $('#import').classList.add('hidden');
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
  }

  function confirmBirth(): void {
    if (!life) return;
    activateLife(life);
  }

  function replayFromData(data: any): State {
    if (!data || typeof data.seed !== 'string' || typeof data.country !== 'string') {
      throw new Error('回放缺少 seed / country');
    }
    if (!Array.isArray(data.choices)) throw new Error('回放缺少 choices');
    const s = createLife({ country: data.country, seed: data.seed, birthYear: data.birthYear });
    if (data.focus) s.focus = data.focus;
    let i = 0, guard = 0;
    while (s.alive && i < data.choices.length && guard++ < 14000) {
      const r = tick(s);
      if (r.kind !== 'event') continue;
      const list = resolveChoices(r.ev, s);
      if (!list.length) { s.pending = null; continue; }
      const want = data.choices[i];
      if (!want) break;
      if (want.id && want.id !== r.ev.id) throw new Error('回放事件不一致：期望 ' + want.id + '，实际 ' + r.ev.id);
      let idx = -1;
      if (want.choiceId) idx = list.findIndex((c, i) => (c.id || choiceIdFor(r.ev.id, i)) === want.choiceId);
      if (idx < 0) idx = list.findIndex(c => c.t === want.choice);
      if (idx < 0) throw new Error('回放选项不存在：' + r.ev.id + ' 中的「' + want.choice + '」');
      choose(s, idx, list);
      i++;
    }
    if (i !== data.choices.length) throw new Error('回放提前结束：只消费了 ' + i + '/' + data.choices.length + ' 个选择');
    return s;
  }

  function openImport(): void {
    $('#start').classList.add('hidden');
    $('#birth').classList.add('hidden');
    $('#end').classList.add('hidden');
    $('#game').classList.add('hidden');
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

  const DOSSIER_STYLES = [
    { key: 'form', name: '公民档案' },
    { key: 'telegram', name: '加密电报' },
    { key: 'news', name: '战后剪报' },
    { key: 'medical', name: '感染记录' },
    { key: 'personnel', name: '人事密档' },
    { key: 'field', name: '现场笔记' },
    { key: 'chronicle', name: '私人编年' }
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
    const picks: typeof traces = [];
    const addPick = (x: typeof traces[number]) => {
      if (picks.length >= 4) return;
      if (picks.some(y => y.eventId === x.eventId && y.choice === x.choice && y.year === x.year)) return;
      picks.push(x);
    };
    for (const x of traces) if (x.campaign) { addPick(x); break; }
    const PIVOT = /conscript|army_pick|army_rebellion|army_bloodpeak|war_front|ursus_officer|ursus_purge|blade_select|blade_trial|blade_after_empire|blade_rebel_legion|blade_chernobog|blade_1102/;
    for (const x of traces) if (!x.campaign && PIVOT.test(x.eventId)) addPick(x);
    for (let i = traces.length - 1; i >= 0; i--) addPick(traces[i]);
    for (let i = life.log.length - 1; i >= 0 && picks.length < 3; i--) {
      const x = life.log[i];
      if (x.kind === 'event' || x.kind === 'milestone') {
        addPick({ eventId: 'log', year: x.year, month: x.month, age: x.age, career: life.career, place: life.place, army: '', choice: x.text });
      }
    }
    const highlights = picks.slice(0, 4).map(x => ({ age: x.age, text: x.choice || '—' }));
    const camps = [...new Set((life.trace || []).filter(x => x.campaign).map(x => x.campaign))] as string[];
    const rels = relationNodes().slice(0, 3);
    const deathLine = life.alive ? '记录仍在继续。' : (life.deathCause || '未记录');
    const styleIndex = (() => { let h = 7; for (const c of String(life.seed)) h = (Math.imul(h, 31) + c.charCodeAt(0)) >>> 0; return h % DOSSIER_STYLES.length; })();
    const style = DOSSIER_STYLES[styleIndex];
    const choiceList = (cls: string) => highlights.length
      ? '<ul class="' + cls + '">' + highlights.map(x => '<li><b>' + x.age + ' 岁</b><span>' + esc(x.text) + '</span></li>').join('') + '</ul>'
      : '<p class="ds-muted">这一生没有留下被记录的选择。</p>';
    const relLine = rels.length ? rels.map(r => r.name + '（' + r.trust + '）').join('、') : '没有留下能被记下的人';
    const careerLine = seq.slice(0, 4).join(' → ') + (life.army ? ' · ' + life.army : '');
    const campLine = camps.length ? '亲历 ' + camps.length + ' 场战役' : '未亲历战役';
    const baseHead = '泰拉历 ' + life.birthYear + ' — ' + life.year + ' ／ ' + life.age + ' 岁';
    const no = String(Math.abs(styleIndex * 7919 + life.birthYear + life.age)).padStart(5, '0');
    let html = '';
    if (style.key === 'form') {
      html = '<div class="ds-head"><div><span>PERSONAL ARCHIVE // CIVIL RECORD</span><h3>泰拉公民档案</h3></div><b>NO.' + no + '</b></div>' +
        '<div class="ds-table">' +
        '<div><span>姓名</span><b>' + esc(life.name) + '</b></div><div><span>种族 / 性别</span><b>' + esc(life.race.n + ' / ' + life.gender) + '</b></div>' +
        '<div><span>出生</span><b>' + esc(birthPlace) + '</b></div><div><span>家庭</span><b>' + esc(family) + '</b></div>' +
        '<div><span>终局</span><b>' + esc(e.title) + '</b></div><div><span>评分</span><b>' + e.score + '</b></div></div>' +
        '<div class="ds-section"><h4>重要记录</h4>' + choiceList('ds-list') + '</div>' +
        '<div class="ds-foot"><span>' + esc(baseHead) + '</span><span>STYLE 1 / 7 · 归档</span></div>';
    } else if (style.key === 'telegram') {
      html = '<div class="ds-tg"><div class="ds-tg-head"><span>PRIORITY // 密级：内部</span><b>TELEGRAM</b></div>' +
        '<div class="ds-tg-lines">' +
        '<p>NAME: ' + esc(life.name) + '</p><p>BORN: ' + esc(birthPlace + ' / ' + life.birthYear) + '</p>' +
        '<p>CAREER: ' + esc(careerLine) + '</p><p>WAR: ' + esc(campLine) + '</p>' +
        '<p>RELATIONS: ' + esc(relLine) + '</p><p>END: ' + esc(deathLine) + '</p>' +
        '<p>EVENTS:</p>' + choiceList('ds-tg-list') +
        '</div><div class="ds-tg-foot">' + esc(baseHead) + ' ／ STYLE 2 / 7</div></div>';
    } else if (style.key === 'news') {
      html = '<div class="ds-news"><div class="ds-news-top"><span>THE TERRA DAILY · 号外</span><span>' + esc(baseHead) + '</span></div>' +
        '<h3>' + esc(e.title) + '</h3><p class="ds-news-lede">' + esc(life.name) + '，' + esc(life.race.n) + '，' + esc(family) + '。' + esc(e.text) + '</p>' +
        '<div class="ds-news-cols"><div><h4>一生</h4><p>' + esc(careerLine) + '</p><p>' + esc(campLine) + '</p><p>' + esc(relLine) + '</p></div><div><h4>要闻</h4>' + choiceList('ds-news-list') + '</div></div>' +
        '<div class="ds-foot"><span>死因 / ' + esc(deathLine) + '</span><span>STYLE 3 / 7</span></div></div>';
    } else if (style.key === 'medical') {
      html = '<div class="ds-med"><div class="ds-med-head"><span>ORIPATHY // CLINICAL RECORD</span><b>感染记录</b></div>' +
        '<div class="ds-med-id"><b>' + esc(life.name) + '</b><span>' + esc(birthPlace) + ' · ' + esc(life.race.n) + '</span></div>' +
        '<div class="ds-med-grid"><div><span>感染度</span><b>' + Math.round(life.infection) + '%</b><i style="width:' + Math.min(100, life.infection) + '%"></i></div><div><span>体魄</span><b>' + life.stats.vit + '</b></div><div><span>声望</span><b>' + life.stats.fame + '</b></div><div><span>寿数</span><b>' + life.age + '</b></div></div>' +
        '<div class="ds-section"><h4>观察记录</h4>' + choiceList('ds-med-list') + '</div>' +
        '<div class="ds-foot"><span>结论：' + esc(e.title) + '</span><span>STYLE 4 / 7</span></div></div>';
    } else if (style.key === 'personnel') {
      html = '<div class="ds-pers"><div class="ds-pers-side"><span>CONFIDENTIAL</span><b>CASE<br>' + no + '</b><span>' + esc(life.birthCountry) + '</span></div>' +
        '<div class="ds-pers-main"><div class="ds-pers-head"><b>' + esc(life.name) + '</b><span>' + esc(e.title) + '</span></div>' +
        '<dl><dt>出身</dt><dd>' + esc(birthPlace + ' / ' + family) + '</dd><dt>履历</dt><dd>' + esc(careerLine) + '</dd><dt>接触</dt><dd>' + esc(relLine) + '</dd><dt>战役</dt><dd>' + esc(campLine) + '</dd></dl>' +
        '<div class="ds-redacted">已涂销 / 未解密 / 不再追查</div><h4>行动附页</h4>' + choiceList('ds-pers-list') +
        '<div class="ds-foot"><span>' + esc(baseHead) + '</span><span>STYLE 5 / 7</span></div></div></div>';
    } else if (style.key === 'field') {
      html = '<div class="ds-field"><div class="ds-field-pin">PINNED / 现场笔记</div><div class="ds-field-title">' + esc(life.name) + ' · ' + esc(e.title) + '</div>' +
        '<div class="ds-field-meta">' + esc(birthPlace) + ' · ' + esc(careerLine) + '</div>' +
        '<div class="ds-field-notes">' + choiceList('ds-field-list') + '</div>' +
        '<div class="ds-field-tags"><span>' + esc(campLine) + '</span><span>' + esc(relLine) + '</span></div>' +
        '<div class="ds-foot"><span>' + esc(baseHead) + '</span><span>STYLE 6 / 7</span></div></div>';
    } else {
      html = '<div class="ds-chron"><div class="ds-chron-head"><span>PRIVATE CHRONICLE // 私人编年</span><b>' + esc(life.name) + '</b></div>' +
        '<div class="ds-chron-start"><b>' + life.birthYear + '</b><span>出生于 ' + esc(birthPlace) + '</span></div>' +
        (highlights.length ? highlights.map(x => '<div class="ds-chron-row"><b>' + (life.birthYear + x.age) + '</b><i></i><span><em>' + x.age + ' 岁</em>' + esc(x.text) + '</span></div>').join('') : '') +
        '<div class="ds-chron-end"><b>' + life.year + '</b><span>' + esc(e.title) + ' · ' + esc(deathLine) + '</span></div>' +
        '<div class="ds-foot"><span>' + esc(careerLine) + '</span><span>STYLE 7 / 7</span></div></div>';
    }
    box.innerHTML = '<div class="dossier-sheet ds-' + style.key + '"><div class="ds-style-label">ARCHIVE STYLE // ' + (styleIndex + 1) + ' / 7 · ' + style.name + '</div>' + html + '</div>';
  }

  function finish(): void {
    if (!life) return;
    finished = true;
    if (timer !== null) win.clearInterval(timer);
    const e = makeEnding(life);
    $('#e-rank').innerHTML = nixieDigits(e.score);
    $('#e-title').textContent = e.title;
    $('#e-text').textContent = e.text + (life.deathCause && life.deathCause !== '此后的事，史书上还没有写' ? '（死因：' + life.deathCause + '）' : '');
    $('#e-summary').textContent = e.summary || '';
    $('#e-summary-wrap').classList.toggle('hidden', !e.summary);
    $('#e-span').textContent = life.birthYear + ' — ' + life.year + '　·　' + life.birthCountry;
    $('#e-age').innerHTML = nixieDigits(life.age) + ' 岁';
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
    const data = {
      v: 1,
      seed: life.seed,
      country: life.birthCountry,
      currentCountry: life.country,
      birthYear: life.birthYear,
      name: life.name,
      gender: life.gender,
      focus: life.focus,
      choices: life.trace.filter(t => t.choice).map(t => ({ id: t.eventId, choice: t.choice, choiceId: t.choiceId }))
    };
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
        '<p class="career-note">' + (ready ? '条件已经够了，下一次年结算就会晋升。' : '资历和主属性都到位后，才会自然晋升。') + ' ' + (life.focus === 'craft' ? '「本行」重心让所需资历少 1 年。' : '切到「本行」重心可以少熬 1 年。') + '</p></div>';
    } else if (career) {
      html += '<div class="career-next"><h3>职业状态</h3><p class="career-note">' + (life.has('retired') ? '已经退休，职业进度停止。' : '已经走到本行顶端，或这是一条没有常规晋升的特殊路线。') + '</p></div>';
    }
    const pool = ((COUNTRIES[life.country] || {}).careers || []).filter(k => k !== career);
    const rows: string[] = [];
    for (const k of pool.slice(0, 8)) {
      const c = localCareer(life.country, k);
      const stages2 = c ? c.stages : (CAREERS[k] ? CAREERS[k].stages : []);
      if (!stages2.length) continue;
      const gate = c ? ' · 需 ' + (c.gate.stat === 'vit' ? '体魄' : c.gate.stat === 'will' ? '意志' : c.gate.stat === 'know' ? '学识' : c.gate.stat === 'fame' ? '声望' : c.gate.stat === 'wealth' ? '财富' : c.gate.stat) + ' ' + c.gate.min : '';
      rows.push('<div class="career-transfer"><b>' + stages2[0] + '</b>' + (c && c.local ? ' · ' + c.local : '') + gate + '</div>');
    }
    html += '<div class="career-transfers"><h3>本地可转行当</h3><div class="career-transfer-list">' + (rows.join('') || '<span class="career-empty">没有更多本地行当。</span>') + '</div></div>';
    body.innerHTML = html;
    $('#career-overlay').classList.remove('hidden');
  }

  interface RelationNode {
    id: string; name: string; role: string; avatar: string; trust: number; desc: string; portrait?: string;
  }
  let selectedRelation: RelationNode | null = null;

  function relationNodes(): RelationNode[] {
    if (!life) return [];
    const out: RelationNode[] = [];
    const kp = (key: string): string | undefined => (life.country === '谢拉格' || life.birthCountry === '谢拉格') ? KJERAG_PORTRAITS[key] : undefined;
    const trust = (base: number) => Math.max(1, Math.min(99, Math.round(base)));
    const group = (COUNTRIES[life.birthCountry] || { group: 'west' }).group || 'west';
    const famRng = mulberry32(hashSeed(String(life.seed) + ':family-members'));
    const fatherName = makeName(famRng, group, '男');
    let motherName = makeName(famRng, group, '女');
    const sibGender = famRng() < 0.5 ? '男' : '女';
    let siblingName = makeName(famRng, group, sibGender);
    /* 同一家人尽量同姓（西/北/雪原名字是“名·姓”，东国是“姓+名”）。 */
    const surname = fatherName.includes('·') ? fatherName.split('·')[1] : '';
    const keepSurname = (n: string) => surname && n.includes('·') ? n.split('·')[0] + '·' + surname : n;
    motherName = keepSurname(motherName);
    siblingName = keepSurname(siblingName);
    out.push({
      id: 'father', name: fatherName, role: '父亲', avatar: '父', portrait: kp('father'),
      trust: trust(52 + life.stats.will / 7),
      desc: '他教会你家里第一件活怎么干，也教会你哪些话不该在饭桌上问。'
    });
    out.push({
      id: 'mother', name: motherName, role: '母亲', avatar: '母', portrait: kp('mother'),
      trust: trust(62 + life.stats.will / 8),
      desc: '她总能在你开口之前，从你脸上看出你今天有没有吃亏。'
    });
    out.push({
      id: 'sibling', name: siblingName, role: sibGender === '男' ? '兄弟' : '姐妹', avatar: '亲', portrait: kp(sibGender === '男' ? 'brother' : 'sister'),
      trust: trust(48 + life.stats.will / 9),
      desc: '小时候你们抢过同一样东西，后来又一起瞒过同一件事。'
    });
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
        desc: '你们在' + camps.slice(0, 2).join('、') + '里一起走过。后来有人还在，有人只剩名字。'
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
    if (life.has('reunion')) {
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

  function showRelationDetail(n: RelationNode): void {
    selectedRelation = n;
    $('#rel-detail').textContent = n.name + ' · ' + n.role + ' · 信任 ' + n.trust + ' —— ' + n.desc;
    const b = $('#btn-rel-act') as HTMLButtonElement;
    if (!b) return;
    const used = !!(life && life.has('rel_used_' + n.id));
    b.disabled = used;
    const isFamily = ['father', 'mother', 'sibling'].includes(n.id);
    b.textContent = used ? '已经找过' : n.trust < 30 ? '去把话说开' : isFamily ? '回去看看' : n.id === 'mentor' ? '去请教' : n.id === 'comrade' ? '去喝一杯' : '去见他/她';
  }

  function relationAction(): void {
    if (!life || !selectedRelation) return;
    const n = selectedRelation;
    const key = 'rel_used_' + n.id;
    if (life.has(key)) return;
    life.flag(key);
    let line = '';
    if (n.trust < 30) {
      life.add({ will: 2, fame: -1 });
      line = '你去找了' + n.name + '。话没有说圆，但至少没有再躲。';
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
      line = '你去见了' + n.name + '。你们说了一会儿话，临走时都没有把话说死。';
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
    /* 侦探板式布局：同一个关系簇的角度相近，但半径和角度都按 seed 抖动。
       家人互在附近，引路人/学生/办事处靠另一侧，战友/对头在下方。 */
    const CLUSTER: Record<string, number> = {
      father: 205, mother: 228, sibling: 251,
      mentor: 32, patron: 48, student: 72, rhodes: 95, traveler: 120,
      informed: 272, old_reunion: 286, comrade: 306, rival: 332
    };
    const layRng = mulberry32(hashSeed(String(life.seed) + ':relation-board'));
    const points = nodes.map(n => {
      const base = CLUSTER[n.id] ?? (layRng() * 360);
      const a = (base + (layRng() * 24 - 12)) * Math.PI / 180;
      const rad = 185 + layRng() * 95;
      return { x: cx + Math.cos(a) * rad, y: cy + Math.sin(a) * rad * 0.82 };
    });
    /* 简单排斥，避免卡片叠成一团。 */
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
    let lines = '';
    points.forEach(p => { lines += '<line class="rel-lines-line" x1="' + cx + '" y1="' + cy + '" x2="' + p.x.toFixed(1) + '" y2="' + p.y.toFixed(1) + '"/>'; });
    const byId = new Map(nodes.map((n, i) => [n.id, points[i]]));
    const threads: [string, string][] = [['father', 'mother'], ['mother', 'sibling'], ['father', 'sibling'], ['mentor', 'student'], ['mentor', 'rhodes'], ['rhodes', 'traveler'], ['comrade', 'rival'], ['old_reunion', 'comrade']];
    for (const [a, b] of threads) {
      const pa = byId.get(a), pb = byId.get(b);
      if (pa && pb) lines += '<line class="rel-lines-thread" x1="' + pa.x.toFixed(1) + '" y1="' + pa.y.toFixed(1) + '" x2="' + pb.x.toFixed(1) + '" y2="' + pb.y.toFixed(1) + '"/>';
    }
    lineBox.innerHTML = lines;
    const nodeHtml = (o: { name: string; role: string; avatar: string; trust?: number; portrait?: string }, x: number, y: number, center = false, tilt = 0) => {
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
        av.appendChild(im);
      } else {
        av.textContent = o.avatar;
      }
      const nm = doc.createElement('div');
      nm.className = 'rel-name';
      nm.textContent = o.name;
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
    const center = nodeHtml({ name: life.name, role: life.careerName(), avatar: life.name.slice(0, 1) }, cx, cy, true, 0);
    box.appendChild(center);
    nodes.forEach((n, i) => {
      const el = nodeHtml(n, points[i].x, points[i].y, false, (i % 2 ? 1 : -1) * (0.35 + (i % 3) * 0.28));
      el.onclick = () => {
        for (const x of box.querySelectorAll('.rel-node.active')) x.classList.remove('active');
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
  $('#btn-relations-close').onclick = () => $('#relations-overlay').classList.add('hidden');
  $('#btn-career-route').onclick = openCareer;
  $('#btn-career-close').onclick = () => $('#career-overlay').classList.add('hidden');
  $('#btn-rel-act').onclick = relationAction;
  $('#btn-stats-mobile').onclick = () => { $('#stats').classList.toggle('mobile-open'); };
  $('#btn-map-close').onclick = () => $('#map-overlay').classList.add('hidden');
  $('#map-overlay').onclick = (e: MouseEvent) => { if (e.target === $('#map-overlay')) $('#map-overlay').classList.add('hidden'); };

  doc.addEventListener('keydown', (e: KeyboardEvent) => {
    if (e.code === 'Escape' && !$('#relations-overlay').classList.contains('hidden')) { $('#relations-overlay').classList.add('hidden'); return; }
    if (e.code === 'Escape' && !$('#career-overlay').classList.contains('hidden')) { $('#career-overlay').classList.add('hidden'); return; }
    if (e.code === 'Space' && !$('#game').classList.contains('hidden')) {
      e.preventDefault();
      $('#btn-pause').click();
    }
  });

  /* URL 参数：?seed=&name=&country=&auto=1&speed=8&ff=20 */
  const qs = new URLSearchParams(win.location.search);
  if (qs.get('seed')) ($('#f-seed') as HTMLInputElement).value = qs.get('seed')!;
  if (qs.get('name')) ($('#f-name') as HTMLInputElement).value = qs.get('name')!;
  if (qs.get('country') && (PLAYABLE_COUNTRIES as readonly string[]).includes(qs.get('country')!)) countrySel.value = qs.get('country')!;
  if (qs.get('gender')) ($('#f-gender') as HTMLSelectElement).value = qs.get('gender')!;

  if (qs.get('auto')) {
    startLife();
    confirmBirth();
    if (qs.get('speed')) setSpeed(Number(qs.get('speed')));
    let ff = Math.min(80, Math.max(0, Number(qs.get('ff')) || 0));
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
        pick(candidates[Math.floor(Math.random() * candidates.length)]);
      }
    }
    renderNew();
    renderStats();
    renderHeader();
    if (qs.get('map')) $('#btn-map').click();
  }
}
