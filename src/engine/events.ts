import { EVENTS } from '../data/events/index';
import { EVENT_META } from '../data/meta/eventMeta';
import { MOBILE_PLACES } from '../data/world/ursus';
import { COUNTRIES } from '../data/core/countries';
import { tagsOf, RANDOM_TAG_POOL } from '../data/world/cityProfile';
import { settlementOf } from './state';
import { getPack } from '../data/packs/index';
import { careerTypeOf } from '../data/career/careerTypes';
import { CAMPAIGNS } from '../data/campaigns/index';
import { campaignPerspective } from '../data/career/perspective';
import { actorOf, rolesAllow } from '../data/core/actors';
import { STAGE_EXTRAS } from '../data/world/stageExtras';
import type { State, EventDef, Choice, LogKind } from '../types';

function lifecycleOk(e: EventDef, s: State): boolean {
  const l = e.lifecycle;
  if (!l) return true;
  const key = s.year * 12 + s.month;
  if (l.from && key < l.from[0] * 12 + l.from[1]) return false;
  if (l.to && key > l.to[0] * 12 + l.to[1]) return false;
  if (l.minAge !== undefined && s.age < l.minAge) return false;
  if (l.maxAge !== undefined && s.age > l.maxAge) return false;
  return true;
}

/* 叙事约束：'Y1103' / 'E:事件id' / 'F:标记' */
/* before 的语义和 after 相反：Y 表示「还没到那年」，E:/F: 表示「还没发生」 */
function meetsBefore(s: State, tokens: string[] | undefined): boolean {
  if (!tokens || !tokens.length) return true;
  return tokens.every(t => {
    if (t.startsWith('Y')) return s.year < Number(t.slice(1));
    if (t.startsWith('E:')) return !s.fired.has(t.slice(2));
    if (t.startsWith('F:')) return !s.flags.has(t.slice(2));
    return true;
  });
}

function meets(s: State, tokens: string[] | undefined): boolean {
  if (!tokens || !tokens.length) return true;
  return tokens.every(t => {
    if (t.startsWith('Y')) return s.year >= Number(t.slice(1));
    if (t.startsWith('E:')) return s.fired.has(t.slice(2));
    if (t.startsWith('F:')) return s.flags.has(t.slice(2));
    return true;
  });
}

/* 按国家分桶：条件里点名的国家才进这个桶，没提国家的进全局桶。
   带否定（s.country!=='X'）的事件不做分桶，宁可多扫也不漏。 */
const COUNTRY_NAMES = Object.keys(COUNTRIES);
const BUCKET = new Map<string, EventDef[]>();
const GLOBAL: EventDef[] = [];
for (const e of EVENTS) {
  /* 事件元数据由 tools/gen-event-meta.mjs 在构建期生成；不再在运行时扫 cond 源码。 */
  const named = (EVENT_META[e.id] && EVENT_META[e.id].countries) || [];
  if (!named.length) { GLOBAL.push(e); continue; }
  for (const c of named) {
    const arr = BUCKET.get(c) || [];
    arr.push(e);
    BUCKET.set(c, arr);
  }
}
/* 哪些事件的选项里会 startCampaign：同一月已经开过战役后，不再给第二条战役入口。 */
const STARTS_CAMPAIGN = new Map<EventDef, boolean>();
for (const ev of EVENTS) STARTS_CAMPAIGN.set(ev, !!(EVENT_META[ev.id] && EVENT_META[ev.id].startsCampaign));
function startsCampaign(e: EventDef): boolean {
  return STARTS_CAMPAIGN.get(e) || false;
}

/* 顺序必须与 EVENTS 原顺序一致，否则加权抽签的结果会变 */
const ORDER = new Map<EventDef, number>();
EVENTS.forEach((e, i) => ORDER.set(e, i));
const CANDIDATES = new Map<string, EventDef[]>();
for (const c of COUNTRY_NAMES) {
  const list = GLOBAL.concat(BUCKET.get(c) || []);
  list.sort((a, b) => (ORDER.get(a) as number) - (ORDER.get(b) as number));
  CANDIDATES.set(c, list);
}

/* must 事件按年份建索引：每 tick 不必扫全部事件 */
const MUST_BY_YEAR = new Map<number, EventDef[]>();
for (const e of EVENTS) {
  if (e.must === undefined) continue;
  const arr = MUST_BY_YEAR.get(e.must) || [];
  arr.push(e);
  MUST_BY_YEAR.set(e.must, arr);
}

/* D26：留学归国事件由 tick 设置的 flag 触发，必须优先于普通事件，
   否则可能拖到玩家忘记自己刚回来。事件本体在 data/events/study_abroad.ts。 */
const STUDY_RETURN_EVENT = EVENTS.find(e => e.id === 'study_abroad_homecoming') || null;

/** 选项可能是数组，也可能是按状态生成数组的函数 */
export function resolveChoices(ev: EventDef | null, s: State): Choice[] {
  if (!ev) return [];
  try {
    const list = typeof ev.choices === 'function' ? (ev.choices(s) || []) : (ev.choices || []);
    /* 条件不成立的选项直接不显示（比如人已经在伦蒂尼姆，就别再出现「去伦蒂尼姆」） */
    const roles = actorOf(s);
    const out = list.filter(c => (!c.roles || c.roles.some(r => roles.has(r))) && (ev.roles ? rolesAllow(ev.roles, s) : true) && (!c.when || c.when(s)));
    /* 兜底：条件把选项筛到只剩一条时，给一条「什么也不做」，别让玩家没有选择 */
    if (out.length < 2) {
      out.push({
        t: '先按原样过下去',
        r: (st: State) => { st.add({ will: 1, fars: 1 }); return '你没有动。日子照原样往前过，街上的人换了一批，事情也就淡了。'; }
      });
    }
    return out;
  } catch (err) {
    return [];
  }
}

/* 完整选项表：可选的与置灰的都返回，交给 UI 决定怎么画 */
export function choiceList(ev: EventDef | null, s: State): { c: Choice; ok: boolean; why: string }[] {
  const list = resolveChoices(ev, s);
  return list.map(c => ({
    c,
    ok: !c.req || !!c.req(s),
    why: (c.reqText || '你还做不到这件事。')
  }));
}

/* 选出本年事件 */
/* 世界线写到 1103 年为止：此后不再有历史事件，只有日子 */
export const LAST_EVENT_YEAR = 1103;

/* 1103 是过渡年：只放行条件里明确写死 1103 的事件（新乌萨斯已前移到 1102），其余帝国时期的日常事不再发生 */
export function careerEntryOpen(s: State, e: EventDef): boolean {
  /* 学生毕业转学者是同一段学业线，不受“换工作冷却”卡住 */
  if (e.id === 'scholar_graduation' && s.career === '学生') return !s.has('retired');
  return !e.careerEntry || (!s.has('retired') && s.year - (s.lastCareerChangeYear || 0) >= 3);
}

const VISITOR_BLOCK_ID = /(parliament|_mp($|_)|coup|tara_|reunion_|deep_pool|selfsave|royal_|army_|enlist|conscript|migration|migrate|transfer|settle|emigrat|_move($|_)|exile)/;
/* 旅行/外派期间：默认只开日常、职业、学院、商业；政治/参军/永久迁移显式 block。 */
export function visitorBlocked(s: State, e: EventDef): boolean {
  if (!s.travel && !s.assignment) return false;
  if (e.careerEntry) return true;
  return VISITOR_BLOCK_ID.test(e.id || '');
}

function lateOnly(e: EventDef): boolean {
  return !!(e.lateOnly || (EVENT_META[e.id] && EVENT_META[e.id].lateOnly));
}


/* 特殊职业的人，不再被「择业/第一份活/搬家/征兵」这类通用市民事件找上门 */
const SPECIAL_JOBS = new Set(['整合运动', '自救军', '深池', '内卫', '图林追随者', '起义矿工', '王庭军', '无胄盟']);
/* 这些是「体面人才能碰上」的机会：感染者 + 严苛政策下不刷 */
const BRIGHT_EVENTS = new Set(['promo_ceremony', 'promo_exam', 'gododdin_envoy', 'kastrel_ledger',
  'ursus_grain_deal', 'trader_house', 'child_market', 'teen_first_job']);
const HOSTILE_POLICY = new Set(['purge', 'quarantine', 'restricted']);

/* 希尔达追随者：只能跟着队伍行动，其他事件一律不刷 */
const HILDA_EVENTS = new Set(['echo_hilda', 'hilda_convoy', 'hilda_kingdom', 'hilda_leave', 'hilda_move', 'hilda_song', 'hilda_child', 'hilda_winter', 'hilda_mourn', 'hilda_search', 'hilda_march_1101', 'hilda_end_1103', 'infected_sweep',
  'body_breakdown', 'payday_feast', 'witness_death', 'arts_work']);

/* 阵营事件的白名单前缀；特殊职业只刷这些 + 少数个人事件 */
const FACTION_EVENT = /^(echo_|reunion_|tulin_|tara_|deep_pool|hilda_|miner_|student_|blade_|court_|vic_selfsave|vic_sarkaz|deep_pool_|dead_mire|fire_return|tara_nasrsha|zerograd_joint_|ursus_saint_enters|time_forward|ursus_1102_capital|ursus_black_snake|kazimierz_wuzhou_)/;
const PERSONAL_OK = new Set(['body_breakdown', 'payday_feast', 'witness_death', 'med_cost', 'ursus_tulin', 'ursus_collapse_witness',
  'old_body', 'friend_death', 'infected_checkup', 'infected_sweep', 'scholar_graduation']);

const CIVIL_EVENTS = new Set(['teen_work', 'teen_first_job', 'child_crew', 'victim_market', 'conscript', 'vic_move', 'ursus_ushop', 'ursus_shop', 'ursus_1096_call', 'ursus_1101_trouble', 'ursus_1102_call', 'vic_duke_levy', 'vic_war_news', 'vic_war_1098', 'vic_war_outbreak', 'tag_military_levy']);

export function pickEvent(s: State): EventDef | null {
  /* 1104 之后：只有日子，没有事件 */
  if (s.has('postcanon')) return null;

  /* 战役进行中：时间按天走，只出战役阶段 */
  if (s.campaign) {
    const def = CAMPAIGNS[s.campaign.id];
    const stage = def && def.stages[s.campaign.stage];
    if (!stage) { s.campaign = undefined; return null; }
    const stagePersp = campaignPerspective(def, s.career, s);
    return {
      id: 'camp_' + s.campaign.id + '_' + s.campaign.stage,
      w: 1,
      once: false,
      cond: () => true,
      text: () => (stage.textBy && stage.textBy[stagePersp]) || stage.text,
      choices: () => {
        const persp = stagePersp;
        const base = (stage.choicesBy && stage.choicesBy[persp]) || stage.choices;
        const tbl = STAGE_EXTRAS[s.campaign.id];
        const ex = tbl && (tbl[s.campaign.stage + 1] || tbl[s.campaign.stage]);
        const extra = ex && ex[persp];
        const list = extra ? [...base, extra] : base;
        const actor = actorOf(s);
        return list.filter((c: any) => !c.roles || c.roles.length === 0 || c.roles.some((r: any) => actor.has(r)));
      }
    } as EventDef;
  }
  if (s.year > LAST_EVENT_YEAR) return null;
  if (s.age < 3) return null;

  const pack = getPack(s.country);

  /* 史书上写明的事：到了那一年一定发生（按年份索引，只查这一年的） */
  const musts = MUST_BY_YEAR.get(s.year);
  if (musts) {
    for (const e of musts) {
      if (e.once && s.fired.has(e.id)) continue;
      if (visitorBlocked(s, e)) continue;
      if (s.flags.has('campaign_' + s.year + '_' + s.month) && startsCampaign(e)) continue;
      if (!lifecycleOk(e, s)) continue;
      if (pack?.eventAllowed && !pack.eventAllowed(e, s)) continue;
      if (!careerEntryOpen(s, e)) continue;
      if (e.month !== undefined && s.month !== e.month) continue;
      try { if (e.cond(s)) return e; } catch (err) { /* 条件写错就当不满足 */ }
    }
  }

  /* 留学归国：flag 由 tick 在三年期满时设置，先于普通事件结算去向。 */
  if (STUDY_RETURN_EVENT && s.has('study_abroad_returned') && !s.has('study_abroad_settled')) {
    if (!s.fired.has(STUDY_RETURN_EVENT.id) && lifecycleOk(STUDY_RETURN_EVENT, s) && STUDY_RETURN_EVENT.cond(s)) {
      return STUDY_RETURN_EVENT;
    }
  }

  /* 童年：最多两次大事，而且整体要稀疏——不该每个孩子都经历饥荒、瘟疫、火灾、战乱全套 */
  if (s.age < 13) {
    const early = s.log.filter(x => x.kind === 'event' && x.age < 13).length;
    if (early >= 2) return null;
    if (s.rng() > 0.4) return null;
  }

  /* 在移动城市里，天灾撞上来的概率低得多 */
  const mobile = pack?.geography?.isMobile
    ? pack.geography.isMobile(s.place)
    : ((s.country === '乌萨斯' && MOBILE_PLACES.includes(s.place))
      || (s.country !== '乌萨斯' && !!(COUNTRIES[s.country] || {}).mobileCity));

  /* 这两个值在本轮里不会变，只算一次 */
  const place = settlementOf(s);
  /* 当前城市的标签：有名城市手写，无名地点看出生时抽到的那个 */
  const cityTags = [...tagsOf(s.place)];
  if (!cityTags.length) {
    for (const t of RANDOM_TAG_POOL) if (s.has('tag_' + t)) cityTags.push(t);
  }

  const hostilePolicy = s.infected && HOSTILE_POLICY.has(((COUNTRIES[s.country] || {}) as any).infectedPolicy || 'mixed');
  const cands = (CANDIDATES.get(s.country) || EVENTS).filter(e => {
    /* 带 must 的事件只在它那一年出现，绝不进普通池 */
    if (e.must) return false;
    if (visitorBlocked(s, e)) return false;
    if (s.flags.has('campaign_' + s.year + '_' + s.month) && startsCampaign(e)) return false;
    if (!lifecycleOk(e, s)) return false;
    if (pack?.eventAllowed && !pack.eventAllowed(e, s)) return false;
    /* 退休后不再进入新职业；同一年也不连续择业 */
    if (!careerEntryOpen(s, e)) return false;
      /* 希尔达追随者：只刷队伍相关的事 */
    if (s.career === '希尔达追随者' && !HILDA_EVENTS.has(e.id)) return false;
    /* 特殊职业：只刷阵营事件与少数个人事件，别的都不刷 */
    if (SPECIAL_JOBS.has(s.career) && !FACTION_EVENT.test(e.id) && !PERSONAL_OK.has(e.id)) return false;
    /* 穿制服的：不再被招工、征召、工厂短工这类事找上门 */
    if (['军人','内卫'].includes(s.career) &&
        (CIVIL_EVENTS.has(e.id) || /^tag_(industry|farm|trade|noble|court)/.test(e.id))) return false;
    /* 内卫只做内卫的事：其余事件一律不刷 */
    if (s.career === '内卫' && !/^blade_|^body_breakdown$|^payday_feast$/.test(e.id)) return false;
    /* 城市标签：有标签要求的事件只在该类城市出现 */
    if (e.cityTags && !e.cityTags.some((t: string) => cityTags.includes(t))) return false;
    /* 城市黑名单：城市带这些标签就不出现 */
    if (e.notTags && e.notTags.some((t: string) => cityTags.includes(t))) return false;
    /* 指定城市：按地名前缀匹配（组合地名取前缀） */
    if (e.cities) {
      const base = s.place.indexOf('·') === -1 ? s.place : s.place.slice(0, s.place.indexOf('·'));
      if (!e.cities.includes(base)) return false;
    }
    /* 季节限制 */
    if (e.season && !e.season.includes(s.season)) return false;
    /* 聚落类型限制：移动城市里不会有倒塌的院墙 */
    if (e.settlement && !e.settlement.includes(place)) return false;
    /* 指定了月份的事件，只在那个月出现 */
    if (e.month !== undefined && s.month !== e.month) return false;

    /* 1103 年只剩过渡性的那几件事 */
    if (s.year === 1103 && !lateOnly(e)) return false;

    /* 职业限定：精确职业或大类 */
    if (e.jobs && !e.jobs.includes(s.career)) return false;
    if (e.types && !e.types.includes(careerTypeOf(s.career || '流民'))) return false;

    /* 叙事顺序：前一件还没发生，就不该轮到这里 */
    if (!meets(s, e.after)) return false;
    if (!meetsBefore(s, e.before)) return false;

    /* 气候限制：拉特兰不会下雪 */
    if (e.climate) {
      const cl = (COUNTRIES[s.country] || {}).climate || 'temperate';
      if (!e.climate.includes(cl)) return false;
    }
    if (e.once && s.fired.has(e.id)) return false;
    /* 可重复事件有冷却，避免同一件事年年找上门 */
    const last = s.firedAge[e.id];
    /* 内卫的日常轮值事件本来就少，拉长冷却，宁可多出几个空月，也别连续看到同一张面具。 */
    const repeatCooldown = e.cooldown !== undefined ? e.cooldown : (s.career === '内卫' && /^blade_/.test(e.id) ? 15 : 9);
    if (!e.once && last !== undefined && s.age - last < repeatCooldown) return false;
    try { return !!e.cond(s); } catch (err) { return false; }
  });
  if (!cands.length) return null;

  /* 招牌事件：出身地×职业绑定的那些优先出现 */
  const pri = cands.filter(e => e.pri);
  if (pri.length && s.rng() < 0.20) {   /* 每个月 */
    return pri[Math.floor(s.rng() * pri.length)];
  }

  if (s.rng() > 0.18) return null;   // 大多数月份是平淡的

  /* 番号对口：同一个集团军的战役，撞上的概率高三倍 */
  const effW = (e: EventDef): number => {
    let w = e.w;
    /* 感染者 + 严苛政策：用权重代替 filter 里抽随机数，避免污染主 RNG 流 */
    if (hostilePolicy && BRIGHT_EVENTS.has(e.id)) w *= 0.3;
    if (e.army && s.army && e.army.includes(s.army)) w *= 3;
    /* 自己行当的事更容易遇上 */
    if (e.jobs && e.jobs.includes(s.career)) w *= 2.5;
    if (e.disaster && mobile) w *= 0.1;   // 移动城市会自己挪开
    return w;
  };

  const total = cands.reduce((a, e) => a + effW(e), 0);
  let r = s.rng() * total;
  for (const e of cands) {
    r -= effW(e);
    if (r <= 0) return e;
  }
  return cands[cands.length - 1];
}

export function choiceIdFor(eventId: string, index: number): string {
  return eventId + '#' + index;
}

export function choose(s: State, idx: number, list?: Choice[]): { text: string; dead: boolean } | null {
  const ev = s.pending;
  if (!ev) return null;
  /* 动态选项的列表里含随机（比如洗牌），必须用渲染时那一份，
     否则「看见的是军人、点下去变成工人」 */
  const opts = (list && list.length) ? list : resolveChoices(ev, s);
  const ch = opts[idx];
  if (!ch) return null;
  /* 置灰的选项点了也不生效 */
  if (ch.req && !ch.req(s)) return null;
  s.pending = null;
  const tr = s.trace[s.trace.length - 1];
  if (tr && tr.eventId === ev.id && !tr.choice) {
    tr.choices = opts.map(c => c.t);
    tr.choiceIds = opts.map((c, i) => c.id || choiceIdFor(ev.id, i));
    tr.choiceId = ch.id || choiceIdFor(ev.id, idx);
    tr.choice = ch.t;
  }
  s.logYear('▸ ' + ch.t, 'choice');
  const camp = s.campaign;
  let campaignEnded = false;
  if (camp) {
    const def = CAMPAIGNS[camp.id];
    camp.stage++;
    if (!def || camp.stage >= def.stages.length) {
      campaignEnded = true;
      const spent = camp.day || 1;
      /* 战役阶段已经讲过这段历史；把覆盖月份记下来，避免收尾补录时重复播本国时间线。 */
      const startM = camp.startedYear * 12 + camp.startedMonth - 1;
      const endM = s.year * 12 + s.month - 1;
      for (let m = startM; m <= endM; m++) s.flags.add('tlskip_' + Math.floor(m / 12) + '_' + (m % 12 + 1));
      s.campaign = undefined;
      /* 战役按天算，收尾时把用掉的天数折算成月份，别让时间凭空跳走 */
      s.skipMonths = (s.skipMonths || 0) + Math.max(0, Math.round(spent / 30));
      /* 感染者线：感染太重的人，在泽尔格勒会开始变异 */
      if (camp.id === 'zerograd_taint' && s.alive && s.infected && s.infection >= 60 && !s.has('zt_mutated')) {
        s.flags.add('zt_mutated');
        s.startCampaign('zerograd_mutation');
      }
      try { def?.onEnd?.(s); } catch (err) { /* 收尾失败不影响主流程 */ }
    }
  }
  let result = '';
  const prevEventId = (s as any)._currentEventId;
  (s as any)._currentEventId = ev.id;
  try { result = ch.r(s) || ''; } catch (err) { result = '（……）'; }
  finally { (s as any)._currentEventId = prevEventId; }
  s.logYear(result, 'choice' as LogKind);
  if (campaignEnded) s.logYear('战役结束了。', 'milestone');
  if (s.campaign && (s.campaign as any).entry) (s.campaign as any).entry = false;
  return { text: result, dead: !s.alive };
}

/* ── 选项效果预览：从选项函数源码里反推 ── */
const STAT_CN: Record<string, string> = {
  vit: '体魄', fars: '远见', arts: '源石技艺', know: '学识',
  will: '意志', fame: '声望', wealth: '财富'
};

/* 选项的预付费代价：只认显式 cost，不从结果里的财富增减反推。 */
export function choiceWealthCost(ch: Choice): number {
  return ch && typeof ch.cost === 'number' && ch.cost > 0 ? ch.cost : 0;
}

/* 声望折算信用：20 点声望 ≈ 1 点可透支。 */
export function creditOf(s: State): number {
  return Math.max(0, Math.floor((s.stats.fame || 0) / 20));
}

export function describeChoice(ch: Choice, s?: State): string {
  if (!ch || typeof ch.r !== 'function') return '';
  let src = '';
  try { src = ch.r.toString(); } catch (e) { return ''; }

  const seen: Record<string, { v: number; cond: boolean }[]> = {};
  const re = /\.add\(\{([^}]*)\}\)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(src))) {
    /* depth > 1 说明这次 add 在 if / else 分支里 */
    let depth = 0;
    for (let i = 0; i < m.index; i++) {
      if (src[i] === '{') depth++;
      else if (src[i] === '}') depth--;
    }
    const cond = depth > 1;
    const pairs = m[1].match(/(vit|fars|arts|know|will|fame|wealth)\s*:\s*(-?\d+)/g) || [];
    for (const p of pairs) {
      const [k, v] = p.split(':');
      (seen[k.trim()] = seen[k.trim()] || []).push({ v: parseInt(v, 10), cond });
    }
  }

  const bits: string[] = [];
  const vague = !!s && s.stats.fars < 30;
  if (vague) {
    const vals = Object.values(seen).flat().map(x => x.v);
    const hasPlus = vals.some(v => v > 0);
    const hasMinus = vals.some(v => v < 0);
    if (hasPlus && hasMinus) bits.push('有得有失（远见不足 30）');
    else if (hasPlus) bits.push('似乎有利（远见不足 30）');
    else if (hasMinus) bits.push('似乎有代价（远见不足 30）');
  } else {
    for (const k of Object.keys(seen)) {
      const arr = seen[k];
      const vals = [...new Set(arr.map(x => x.v))];
      const mark = arr.some(x => x.cond) ? '?' : '';
      if (vals.length === 1) {
        const v = vals[0];
        if (v === 0) continue;
        bits.push(mark + STAT_CN[k] + (v > 0 ? '+' : '') + v);
      } else {
        const min = Math.min(...vals), max = Math.max(...vals);
        if (min === max) { bits.push(mark + STAT_CN[k] + (min > 0 ? '+' : '') + min); continue; }
        bits.push(mark + STAT_CN[k] + (min >= 0 ? '+' : '') + min + '~' + (max > 0 ? '+' : '') + max);
      }
    }
  }

  const ch1 = /s\.chance\(([0-9.]+)\)/.exec(src);
  if (ch1) bits.push('⚠ ' + Math.round(parseFloat(ch1[1]) * 100) + '% 出岔子');
  if (/\.die\(/.test(src)) bits.push('☠ 可能死');
  const cost = choiceWealthCost(ch);
  if (s && cost > 0 && s.stats.wealth < cost && s.stats.wealth + creditOf(s) >= cost) bits.push('可凭声望赊账');

  return bits.join(' · ');
}
