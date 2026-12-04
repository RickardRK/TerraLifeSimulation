import { COUNTRIES, PLAYABLE_COUNTRIES } from '../data/countries';
import {
  createLife, tick, choose, resolveChoices, choiceList, describeChoice, makeEnding, achievementNames
} from '../engine/index';
import { SEASONS } from '../data/misc';
import { VICTORIA_DUCHIES } from '../data/victoria';
import type { State, StatKey } from '../types';
import { renderMap } from './map';

const STAT_LABEL: Record<string, string> = {
  vit: '体魄', fars: '远见', arts: '源石技艺', know: '学识',
  will: '意志', fame: '声望', wealth: '财富'
};

export function startApp(doc: Document = document, win: Window = window): void {
  const $ = (sel: string): HTMLElement => doc.querySelector(sel) as HTMLElement;
  const $$ = (sel: string): HTMLElement[] => Array.from(doc.querySelectorAll(sel)) as HTMLElement[];

  let life: State | null = null;
  let timer: number | null = null;
  let speed = 1;
  let paused = false;
  let finished = false;
  let autoRun = false;
let rendered = 0;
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
    }).join('');
  }

  const DUCHY_NAMES = new Set(VICTORIA_DUCHIES.map(d => d.name));
  function placeLabel(p: string): string {
    return p && DUCHY_NAMES.has(p) ? p + '·某座移动城市' : p;
  }

  function renderHeader(): void {
    if (!life) return;
    $('#h-name').textContent = life.name;
    $('#h-age').textContent = life.age + ' 岁';
    $('#h-year').textContent = life.campaign ? `战役 · ${life.year} 年 ${life.month || 1} 月` : String(life.year) + ' · ' + (life.month || 1) + '月';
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
    const key = life.country + '|' + (life.place || '') + '|' + (life.district || '');
    const mapBox = $('#map-svg');
    if (mapBox) {
      if (key !== mapKey) {
        mapBox.innerHTML = renderMap(life, true);
        mapKey = key;
      }
      $('#map-year').textContent = String(life.year) + '.' + (life.month || 1);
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
        m.className = 'cm';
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
    const selectableCount = rows.filter((row) => row.ok).length;
    const riskyCount = rows.filter((row) => row.ok && describeChoice(row.c).includes('☠')).length;
    const auto = $('#choice-auto');
    auto.disabled = selectableCount === 0;
    updateAutoButton();
    $('#choice-risk').textContent = riskyCount ? `本页 ${riskyCount} 个选项可能死亡（${autoRun ? '全程自动' : '自动选择'}不规避）` : '';
    $('#choice').classList.remove('hidden');
  }

  function updateAutoButton(): void {
    const b = $('#choice-auto');
    b.textContent = autoRun ? '手动选择' : '全程自动';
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
    win.setTimeout(() => { lastDelta = {}; if (life) renderStats(); }, 1800);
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

  function startLife(): void {
    const name = ($('#f-name') as HTMLInputElement).value.trim();
    const gender = (($('#f-gender') as HTMLSelectElement).value || undefined) as '男' | '女' | undefined;
    const country = ($('#f-country') as HTMLSelectElement).value || undefined;
    const seed = ($('#f-seed') as HTMLInputElement).value.trim()
      || ('S' + Date.now().toString(36) + Math.floor(Math.random() * 1e4));

    life = createLife({ name: name || undefined, gender, country, seed });
    rendered = 0;
    mapKey = '';
    overlayKey = '';
    finished = false;
    paused = false;
    autoRun = false;
    updateAutoButton();
    speed = 1;
    $('#log').innerHTML = '';
    $('#seedbox').textContent = 'seed · ' + seed;
    $('#start').classList.add('hidden');
    $('#end').classList.add('hidden');
    $('#game').classList.remove('hidden');
    $('#btn-pause').textContent = '暂停';
    $('#btn-pause').classList.add('on');
    $$('[data-speed]').forEach(b => b.classList.toggle('on', b.dataset.speed === '1'));
    renderStats();
    renderHeader();
    renderNew();
    restartTimer();
  }

  function finish(): void {
    if (!life) return;
    finished = true;
    if (timer !== null) win.clearInterval(timer);
    const e = makeEnding(life);
    $('#e-rank').textContent = String(e.score);
    $('#e-title').textContent = e.title;
    $('#e-text').textContent = e.text + (life.deathCause && life.deathCause !== '此后的事，史书上还没有写' ? '（死因：' + life.deathCause + '）' : '');
    $('#e-summary').textContent = e.summary || '';
    $('#e-summary-wrap').classList.toggle('hidden', !e.summary);
    $('#e-span').textContent = life.birthYear + ' — ' + life.year + '　·　' + life.birthCountry;
    $('#e-age').textContent = life.age + ' 岁';
    $('#e-career').textContent = e.career;
    $('#e-fame').textContent = String(life.stats.fame);
    $('#e-rankword').textContent = e.rankText;

    /* 成就 */
    const got = achievementNames(life);
    $('#e-achv').innerHTML = got.length
      ? got.map(n => `<span class="tag">${n}</span>`).join('')
      : '<span class="none">这一生没有留下什么标签。</span>';

    const marks = life.log.filter(x => x.kind !== 'daily').slice(-16);
    $('#e-tl').innerHTML = marks
      .map(x => `<div><b>${x.age === 0 ? '出生' : x.age + '岁'}</b>${x.text}</div>`)
      .join('');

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
  $('#btn-start').onclick = startLife;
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
      choices: life.trace.filter(t => t.choice).map(t => ({ id: t.eventId, choice: t.choice }))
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

  const openMap = () => {
    if (!life) return;
    $('#map-overlay').classList.remove('hidden');
    $('#map-overlay-svg').innerHTML = renderMap(life);
    overlayKey = life.country + '|' + (life.place || '') + '|' + (life.district || '');
    $('#map-overlay-place').textContent = life.country + ' · ' + (life.place || '—') + ' · ' + life.year + '.' + (life.month || 1);
  };
  $('#map-panel').onclick = () => { if (life) $('#btn-map').click(); };
  $('#btn-map').onclick = openMap;
  $('#btn-map-mobile').onclick = openMap;
  $('#btn-map-close').onclick = () => $('#map-overlay').classList.add('hidden');
  $('#map-overlay').onclick = (e: MouseEvent) => { if (e.target === $('#map-overlay')) $('#map-overlay').classList.add('hidden'); };

  doc.addEventListener('keydown', (e: KeyboardEvent) => {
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
    if (qs.get('speed')) setSpeed(Number(qs.get('speed')));
    let ff = Math.min(80, Math.max(0, Number(qs.get('ff')) || 0));
    let guard = 0;
    while (ff > 0 && life && life.alive && !life.pending && guard++ < 400) {
      tick(life);
      ff--;
      let inner = 0;
      while (life.pending && life.alive && inner++ < 12) {
        const list = resolveChoices(life.pending, life);
        pick(Math.floor(Math.random() * list.length));
      }
    }
    renderNew();
    renderStats();
    renderHeader();
    if (qs.get('map')) $('#btn-map').click();
  }
}
