import { clamp, promotionYears } from '../util';
import { CAREERS } from '../data/career/careers';
import { localCareer } from '../data/career/careerTables';
import { TIMELINE } from '../data/core/timeline';
import { CAMPAIGNS } from '../data/campaigns/index';
import { COUNTRIES } from '../data/core/countries';
import { cityDifficulty } from '../data/world/cityProfile';
import { getPack, placeOwner } from '../data/packs/index';
import { campaignPerspective } from '../data/career/perspective';
import { dailyLine, flavorEffect, settlementOf, isSpecialCareer } from './state';
import { pickEvent } from './events';
import { checkAchievements } from './achievements';
import type { State, TickResult } from '../types';

/* 这些行当绑死在地方上：换座城，资历就得重新攒 */
const SITE_BOUND = ['矿工', '工人', '文官', '农人', '渔民', '研究员', '医者', '牧民', '猎人', '修士'];
const FREE_MOVE = ['商人', '工匠', '信使', '镖师', '流民', '拾荒', '佣兵', '匪徒'];

const FLAVOR_CN                         = { vit: '体魄', will: '意志', wealth: '财富', fame: '声望', know: '学识', fars: '远见', arts: '源石技艺' };


                                                  

function checkDeath(s       )          {
  /* 内卫是改造过的：不患矿石病，也不会死于急病/意外这类普通死因；只可能倒在任务里或意志坍缩 */
  const blade = s.career === '内卫';
  if (!blade && s.infection >= 100) { s.die('矿石病走到了最后一步'); return !s.alive; }
  if (s.stats.vit <= 0) { s.die('身体先垮了'); return !s.alive; }
  if (s.age >= s.lifespan) { s.die('寿终'); return !s.alive; }
  if (blade) return false;

  const d = s.danger();
  let p = 0.002 + (d - 1) * 0.0025;
  if (['矿工', '佣兵', '军人', '匪徒', '渔民', '猎人'].includes(s.career)) p += 0.005;
  if (s.infected) p += 0.004;
  if (s.age > 60) p += (s.age - 60) * 0.002;
  if (s.stats.vit < 15) p += 0.02;
  if (s.rng() < p) {
    /* 幼儿重病：给一次缓冲，留下 flag，后续事件里再处理；不直接无选择地判死。 */
    if (s.age < 6 && ['乌萨斯','维多利亚','谢拉格'].includes(s.country) && !s.has('child_illness')) {
      s.flag('child_illness');
      s.logYear('你病得很重。家里连夜去找药，有人去请了医，也有人只是坐在床边守着。', 'milestone');
      return false;
    }
    let causes = s.age < 12
      ? ['一场没来由的急病', '一次意外']
      : s.age < 30
        ? ['一场没来由的急病', '一次意外', '天灾边缘的余波']
        : ['一场没来由的急病', '一次意外', '荒野里的劫匪', '天灾边缘的余波', '旧伤复发'];
    /* 谢拉格在 1101.12 之前没有天灾：这段年代只可能死于雪崩、失温或普通事故。 */
    if (s.country === '谢拉格' && (s.year < 1101 || (s.year === 1101 && s.month < 12))) {
      causes = s.age < 30
        ? ['一场没来由的急病', '一次雪崩', '失温', '一次意外']
        : ['一场没来由的急病', '一次雪崩', '失温', '一次意外', '旧伤复发'];
    }
    s.die(causes[Math.floor(s.rng() * causes.length)]);
    return !s.alive;
  }
  return false;
}

/** 推进一个季度 */

/* 世界线写入：按条目的年月补写；某月过去了还没写的，下一次调用时补上 */
/* 世界线正文里的「N月N日」参与同月排序，避免 24 日排在 8 日之前。 */
const CN_DIGIT                         = { 一:1, 二:2, 三:3, 四:4, 五:5, 六:6, 七:7, 八:8, 九:9, 十:10 };
function cnNumber(x        )         {
  if (/^\d+$/.test(x)) return Number(x);
  if (x === '十') return 10;
  if (x.startsWith('十')) return 10 + (CN_DIGIT[x[1]] || 0);
  if (x.endsWith('十')) return (CN_DIGIT[x[0]] || 0) * 10;
  if (x.includes('十')) return (CN_DIGIT[x[0]] || 0) * 10 + (CN_DIGIT[x[2]] || 0);
  return CN_DIGIT[x] || 0;
}
function textDay(text        )         {
  const clean = text.replace(/^\d{4}\s*年：/, '');
  const m = clean.match(/^(?:(?:[一二三四五六七八九十]+|\d+)月)?((?:[一二三四五六七八九十]+|\d+)日)/);
  return m ? cnNumber(m[1]) : 1;
}

export function logWorld(s       )       {
  const done = (i        , y        ) => s.has('tl' + i + '_' + y);
                                                                                                                                
  const due        = [];
  for (let i = 0; i < TIMELINE.length; i++) {
    const tl = TIMELINE[i];
    if (tl.y > s.year) continue;
    if (tl.y === s.year && tl.m && tl.m > s.month) continue;
    /* 没写月份的年度事件不要在该年年初就提前补进日志，等到十二月 */
    if (tl.y === s.year && !tl.m && s.month < 12) continue;
    if (tl.y < s.birthYear) continue;
    if (tl.personal) continue;
    if (done(i, tl.y)) continue;
    const own = !!(tl.c && tl.c.includes(s.country));
    /* 战役阶段已经承担本国历史正文；此时再播本国时间线会重复温德米尔/撤军等消息。 */
    if (s.campaign && own) { s.flags.add('tl' + i + '_' + tl.y); continue; }
    const month = tl.m || (tl.y < s.year ? 12 : (s.month || 1));
    if (own && s.has('tlskip_' + tl.y + '_' + month)) { s.flags.add('tl' + i + '_' + tl.y); continue; }
    const age = Math.max(0, tl.y - s.birthYear);
    const body = own ? tl.t : (tl.alt || tl.t);
    const text = (tl.y === s.year ? '' : tl.y + ' 年：') + body;
    due.push({ i, tl, own, month, day: textDay(text), age, text });
  }
  if (!due.length) return;

  /* 重要度：只用于给「别的国家」挑几条，不改变本国视角 */
  const important = (x     ) => /战争|独立|政变|陷落|撤军|登基|被杀|刺杀|王冠|建国|废除|天灾|起义|革命|条约|合并|分裂|元首|皇帝|国王/.test(x.tl.t);
  const hash = (x     ) => {
    let h = 2166136261;
    const src = s.seed + ':' + x.i + ':' + x.tl.y + ':' + x.month;
    for (let i = 0; i < src.length; i++) h = Math.imul(h ^ src.charCodeAt(i), 16777619);
    return h >>> 0;
  };

  const picked        = [];
  const own = due.filter(x => x.own);
  picked.push(...own);
  /* 非本国：按国家开放度控制年度上限；邻国事件优先于远方大事。
     scope=local 只在own国播；regional 只给邻国；global 给所有人。
     缺 scope 时：有 c 且不在邻国表内，只有重要事件才当作 global。 */
  const pack = getPack(s.country);
  const infoOpen = pack?.timeline?.openness ?? 0.2;
  const neighbors = pack?.timeline?.neighbors ?? [];
  const FOREIGN_PER_CALL = 3;
  const FOREIGN_PER_YEAR = Math.max(3, Math.min(7, Math.round(3 + infoOpen * 5)));
  const near = (x     ) => !!(x.tl.c && x.tl.c.some(c => neighbors.includes(c)));
  const foreignVisible = (x     )          => {
    const scope = x.tl.scope;
    if (scope === 'local') return false;
    if (scope === 'regional') return near(x);
    if (scope === 'global') return true;
    if (x.tl.c && !near(x) && !important(x)) return false;
    return true;
  };
  if (s.worldTlYear !== s.year) { s.worldTlYear = s.year; s.worldTlForeign = 0; }
  let foreignLeft = Math.max(0, FOREIGN_PER_YEAR - (s.worldTlForeign || 0));
  const foreignDue = due.filter(x => !x.own && foreignVisible(x));
  const hush = pack?.timeline?.infoHush;
  const hushed = !!hush && s.year < hush.untilYear;
  if (hushed) {
    /* 封闭国家：重要/邻国消息照常播报几条，其余压成一条模糊商队消息。 */
    const normalPerYear = Math.max(1, hush .normalPerYear ?? 1);
    const normal = foreignDue
      .filter(x => near(x) || important(x))
      .sort((a, b) => (near(b) ? 1 : 0) - (near(a) ? 1 : 0) || (important(b) ? 1 : 0) - (important(a) ? 1 : 0) || hash(a) - hash(b))
      .slice(0, Math.min(normalPerYear, foreignLeft));
    picked.push(...normal);
    foreignLeft -= normal.length;
    s.worldTlForeign = (s.worldTlForeign || 0) + normal.length;
    const rest = foreignDue.filter(x => !normal.includes(x));
    if (rest.length && !s.has('info_hush_' + s.year)) {
      s.flag('info_hush_' + s.year);
      const d = rest[0];
      picked.push({
        ...d,
        text: (d.tl.y === s.year ? '' : d.tl.y + ' 年：') + (Array.isArray(hush.text) ? hush.text[s.year % hush.text.length] : (hush.text || '山外传来一些模糊的消息。'))
      });
    }
  } else {
    const groups = new Map               ();
    for (const x of foreignDue) {
      const k = String(x.tl.y);
      (groups.get(k) || groups.set(k, []).get(k)).push(x);
    }
    for (const arr of groups.values()) {
      if (!arr.length || foreignLeft <= 0) continue;
      arr.sort((a, b) => (near(b) ? 1 : 0) - (near(a) ? 1 : 0) || (important(b) ? 1 : 0) - (important(a) ? 1 : 0) || hash(a) - hash(b));
      const take = Math.min(FOREIGN_PER_CALL, arr.length, foreignLeft);
      picked.push(...arr.slice(0, take));
      foreignLeft -= take;
      s.worldTlForeign = (s.worldTlForeign || 0) + take;
    }
  }

  /* 所有到期条目都标记为已读；没被选中的别国消息以后也不再补。 */
  for (const x of due) s.flag('tl' + x.i + '_' + x.tl.y);

  /* 按年月插入；同月保留重要条目在前。 */
  picked.sort((a, b) => (a.tl.y * 12 + a.month) - (b.tl.y * 12 + b.month) || a.day - b.day || (important(a) ? -1 : 1));
  for (const x of picked) {
    const entry = {
      age: x.age,
      year: x.tl.y,
      season: Math.floor((x.month - 1) / 3),
      month: x.month,
      day: x.day,
      text: x.text,
      kind: x.own ? 'worldSelf' : 'world'
    }                        ;
    const key = x.tl.y * 12 + x.month;
    let at = s.log.findIndex(y => (y.year * 12 + y.month) > key || ((y.year * 12 + y.month) === key && (y.day || 1) > x.day));
    if (at < 0) at = s.log.length;
    if (at < s.log.length) s.logRev++;
    s.log.splice(at, 0, entry);
  }
}

/* 战役阶段正文常以「十月」「十二月八日」开头。战役按天推进时，
   如果阶段文本已经跳到后面的月份，日志标签也要跟着跳，不能整场都标开局月。 */
function stageMonth(text        )         {
  const CN                         = { 一:1, 二:2, 三:3, 四:4, 五:5, 六:6, 七:7, 八:8, 九:9, 十:10, 十一:11, 十二:12 };
  let m = text.match(/^(十二|十一|十|九|八|七|六|五|四|三|二|一)月/);
  if (!m) m = text.match(/(十二|十一|十|九|八|七|六|五|四|三|二|一)月/);
  if (m) return CN[m[1]];
  const n = text.match(/^(\d{1,2})月/);
  return n ? Number(n[1]) : 0;
}

export function tick(s       )             {
  if (!s.alive) return { kind: 'dead' };
  if (s.pending) return { kind: 'pending' };
  /* D25 Phase C：旅行/外派到期，回原国家与地点。 */
  if (s.travel && s.year >= s.travel.untilYear) {
    const t = s.travel;
    s.country = t.homeCountry; s.place = t.homePlace;
    s.travel = undefined;
    if (s.familyStatus === 'suspended') s.familyStatus = 'retained';
    /* 注意：D25 的学者讲学也用 kind='study'，只有 D26 留学（入行时留了 host 标记）才走归国分支。 */
    if (t.kind === 'study' && (s.has('study_abroad_ursus') || s.has('study_abroad_victoria'))) {
      /* D26：无学校国家留学三年期满。归国去向交给 study_abroad_homecoming 决定，这里先落 flag。 */
      s.flags.add('study_abroad_returned');
      s.flags.add('foreign_education');
      s.logYear('三年学满。你从' + t.hostCountry + '回到' + t.homeCountry + '，行李里多了一箱书。', 'event');
    } else {
      s.logYear('你结束了在' + t.hostCountry + '的旅居，回到' + t.homeCountry + '。', 'event');
    }
  }
  if (s.assignment && s.year >= s.assignment.untilYear && !s.campaign) {
    const a = s.assignment;
    s.country = a.homeCountry; s.place = a.homePlace;
    s.assignment = undefined;
    s.logYear('外派期满，你从' + a.hostCountry + '回到' + a.homeCountry + '的原部队。', 'event');
    s.flag('assignment_returned');
  }

  /* 地点可能被事件改过；聚落类型必须跟着当前地点走，否则会刷出城市场景 */
  const settledNow = settlementOf(s);
  if (settledNow) s.settlement = settledNow;

  /* 换了国家，原来的军职和官职就不作数了 */
  if (!s.travel && !s.assignment && s.career && s.careerCountry && s.careerCountry !== s.country &&
      ['军人', '文官', '议员', '骑士', '铳骑', '卫士', '藩士', '镖师', '王庭侍从', '公证人'].includes(s.career)) {
    const before = s.career;
    const oldCountry = s.careerCountry;
    s.career = '';
    s.careerTier = 0;
    s.army = '';
    s.setCareer(before === '军人' || before === '骑士' ? '佣兵' : '流民', 0);
    s.logYear('离开了' + oldCountry + '，你的' + before + '身份不再作数。', 'milestone');
  }

  /* 加入整合运动的人，职业就是整合运动；除非已经脱队 */
  if (s.has('reunion') && s.year < 1103 && !s.has('left_reunion') &&
      s.career !== '整合运动' && s.career !== '图林追随者' && s.career !== '流民' && s.career !== '内卫') {
    s.leaveCareer();
    s.setCareer('整合运动', 0);
  }

  /* 深池与王庭军是 1098 年的编制：1099 年起不再存在（没走解散事件的兜底） */
  if (s.alive && ['深池', '王庭军'].includes(s.career) && s.year >= 1099) {
    const before = s.career;
    s.leaveCareer();
    s.setCareer('流民', 0);
    s.logYear(before + '的编制没有了。你把徽记收进箱底，开始用别的名字找活。', 'milestone');
  }

  /* 国家历史/地理：由 CountryPack 接管（乌萨斯泽尔格勒等） */
  getPack(s.country)?.history?.normalizePlace?.(s, 'early');

  /* 换了城市：绑地方的差事要从头做起（调令除外） */
  const packSiteBound = getPack(s.country)?.siteBoundCareers || [];
  if (s.alive && s.career && (SITE_BOUND.includes(s.career) || packSiteBound.includes(s.career)) && s.prevPlace && s.place !== s.prevPlace) {
    if (s.has('transferred')) {
      s.flags.delete('transferred');
    } else {
      const lost = s.careerTier > 0 ? 1 : 0;
      const justEntered = s.careerSince >= s.year;
      if (s.careerTier > 0) s.careerTier--;
      s.careerSince = s.year;
      if (!justEntered) s.logYear('换了地方，' + s.career + '这行的资历得重新攒' + (lost ? '，你掉了一档。' : '。'), 'milestone');
    }
  }
  if (s.alive) s.prevPlace = s.place;

  getPack(s.country)?.history?.normalizePlace?.(s, 'late');

  /* 整合运动的人不可能住进首都 */
  if (s.has('reunion') && s.place === '圣骏堡') s.place = '乡下';

  /* 换了国家：地名归属从 pack 取，别让乌萨斯人住在维多利亚的公爵领里 */
  const owner = placeOwner(s.place, s.country);
  if (owner && owner !== s.country) s.place = '乡下';
  /* 地点空了：落回乡下，别留一个空字符串 */
  if (s.alive && !s.place) s.place = '乡下';

  /* 战役期间按天推进。世界线先不在阶段前插入：
     阶段正文本身就在讲这段时间，先插会与正文重复，甚至把“结束”排在“开始”前；
     战役结束后下一次正常 tick 会一次性补录。 */
  if (s.campaign) {
    s.campaign.day++;
    const campDef = CAMPAIGNS[s.campaign.id];
    /* 战役期间的日常风险：暴露、伤病、力竭。谢拉格的仪式/政治战役不产生源石暴露。 */
    if (s.alive && s.campaign) {
      const day = s.campaign.day;
      const dmg = s.chance(0.06) ? 1 : 0;
      if (dmg) {
        s.add({ vit: -1 });
        const exposure = campDef?.dailyExposure ?? 2;
        if (exposure > 0) s.expose(exposure);
        s.logYear(campDef?.dailyTone === 'quiet'
          ? (day % 3 === 0 ? '议事到深夜，油灯换了两回。' : '有人在廊下把雪抖下来。')
          : (day % 3 === 0 ? '又有一个人倒下，你们把他抬到墙根后面。' : '烟一直没有散，嗓子像塞了把沙子。'), 'daily');
      }
      if (s.stats.vit <= 6 && s.chance(0.15)) {
        s.die('死在战役里，力竭');
      }
    }
    const r = pickEvent(s);
    if (!r) return { kind: 'none' };
    /* 战役的正文也要进日志 */
    const def = CAMPAIGNS[s.campaign.id];
    const stage = def && def.stages[s.campaign.stage];
    s.trace.push({
      eventId: r.id,
      year: s.year,
      month: s.month,
      age: s.age,
      career: s.career,
      place: s.place,
      settlement: settlementOf(s),
      army: s.army,
      campaign: s.campaign.id
    });
    if (stage) {
      const stageText = (stage.textBy && stage.textBy[campaignPerspective(def, s.career, s)]) || stage.text;
      const sm = stageMonth(stageText);
      if (sm) {
        /* 卡托加跨年：12 月底开战，1 月 3 日才破墙。 */
        if (sm < s.month && s.month === 12 && ['katorga', 'chernobog_civil'].includes(s.campaign.id)) {
          s.year++;
          s.age = s.year - s.birthYear;
          s.month = sm;
          s.season = Math.floor((sm - 1) / 3);
        } else if (sm > s.month) {
          s.month = sm;
          s.season = Math.floor((sm - 1) / 3);
        }
      }
      s.logYear(stageText, 'event');
    }
    s.pending = r;
    return { kind: 'event', ev: r };
  }

  s.month = (s.month % 12) + 1;
  s.season = Math.floor((s.month - 1) / 3);
  const newYear = s.month === 1;
  logWorld(s);

  if (newYear) {
    s.age++;
    s.year = s.birthYear + s.age;
    if (!s.countryHistory) s.countryHistory = [s.birthCountry];
    if (s.lastStampCountry !== s.country) {
      if (!s.countryHistory.includes(s.country)) s.countryHistory.push(s.country);
      s.lastStampCountry = s.country;
    }
    if ([15, 25, 35, 45, 55].includes(s.age)) {
      if (!s.statTimeline) s.statTimeline = [];
      s.statTimeline.push({ age: s.age, stats: { ...s.stats } });
    }

    /* 年号变化后立刻检查消失的城市 */
    getPack(s.country)?.history?.normalizePlace?.(s, 'year');

    /* 过了编年史的最后一页：这一生到此为止 */
    if (s.year >= 1104 && !s.flags.has('postcanon')) {
      s.flags.add('postcanon');
      s.logYear('此后的事，史书上还没有写。你没有死，只是编年史到这里为止。', 'milestone');
      s.alive = false;
      s.deathCause = '此后的事，史书上还没有写';
      return { kind: 'death' };
    }

    /* 军人在战时的阵亡风险：由 pack 的历史规则决定 */
    {
      const cause = getPack(s.country)?.history?.yearWar?.(s);
      if (cause) {
        s.logYear('你所在的部队被派上前线。名单贴出来的时候，有人开始收东西。', 'event');
        s.die(cause);
        return { kind: 'death' };
      }
    }

    /* 内卫：意志撑不住就会坍缩 */
    if (s.alive && s.career === '内卫' && s.stats.will < 35) {
      const p = (35 - s.stats.will) * 0.012;
      if (s.chance(p)) { s.die('意志坍缩'); }
      else if (s.stats.will < 25) s.logYear('你开始分不清哪个声音是自己的。', 'event');
    }

    /* 环境越差、感染政策越严，矿石病的年感染风险越高 */
    if (s.alive && !s.infected && s.age >= 6 && s.career !== '内卫') {
      const diff = cityDifficulty(s.place);
      const pol = (COUNTRIES[s.country] || {}).infectedPolicy || 'mixed';
      const polMul = pol === 'purge' ? 1.6 : pol === 'quarantine' ? 1.3 : pol === 'open' ? 0.5 : 1;
      const p = Math.max(0, (diff - 0.85) * 0.006 * polMul);
      if (p > 0 && s.chance(p)) {
        s.infect(8);
        s.logYear('你开始咳嗽。医生说这片地方的空气里有东西。', 'event');
      }
    }

    /* 手头宽裕的人吃得比旁人好一点：每年有机会把体魄养回来 */
    if (s.alive && s.stats.wealth >= 6 && s.age < 55 && s.stats.vit < 80 && s.chance(0.35)) {
      s.add({ vit: 1 });
    }

    /* 意志高位会磨：年纪上来以后，硬撑的那股劲会往下掉 */
    if (s.alive && s.stats.will >= 80 && s.age >= 30 && s.chance(0.5)) {
      s.add({ will: -1 });
    }
    if (s.alive && s.stats.will >= 92 && s.chance(0.3)) {
      s.add({ will: -1 });
    }

    /* 一年一次的身体与处境变化 */
    if (s.age > 40 && s.age % 3 === 0) s.add({ vit: -1 });
    if (s.age > 60 && s.age % 2 === 0) s.add({ vit: -1 });
    /* 感染者的源石技艺会慢慢长出来 */
    if (s.infected && s.stats.arts < 95 && s.age >= 14) {
      s.add({ arts: 1 });
    }
    if (s.infected && s.career !== '内卫') {
      /* 源石技艺越高，越能把感染压住一点 */
      const artsHelp = s.stats.arts >= 70 ? 1 : 0;
      const slow = Math.max(0, (s.has('rhodes') ? 1 : (s.stats.wealth >= 3 ? 1 : 2)) - artsHelp);
      s.infection = clamp(s.infection + slow + Math.floor(s.rng() * 2), 0, 100);

      /* 感染爆发：25/40/60 三档。60 以后每年还有持续恶化风险。
         官方口径里能撑过 60 的已经是少数，所以 60 这一档明显更凶。 */
      let burst = 0;
      for (const th of [25, 40, 60]) {
        if (s.infection >= th && !s.has('infection_burst_' + th)) {
          s.flag('infection_burst_' + th);
          burst = th;
        }
      }
      if (burst) {
        const texts                         = {
          25: '体检报告上第一次出现「源石结晶沉积」。医生把声音放得很低，让你半年后再来。',
          40: '你咳出一小块带血的结晶。医生看了一眼，把病历翻到背面去写。',
          60: '感染爆发了。你烧了七天，退烧时连指甲都发黑。诊所的人说，能熬过这一关的，不多。'
        };
        s.logYear(texts[burst], 'event');
        const deathP = burst >= 60 ? 0.35 : burst >= 40 ? 0.18 : 0.08;
        if (s.chance(deathP)) {
          s.die('矿石病急性发作');
          if (!s.alive) return { kind: 'death', cause: s.deathCause };
        }
        s.add({ vit: burst >= 60 ? -3 : burst >= 40 ? -2 : -1 });
      } else if (s.infection >= 60) {
        /* 撑过 60 不是通关：之后每年都可能急性恶化。 */
        const p = 0.05 + (s.infection - 60) * 0.003;
        if (s.chance(p)) {
          s.logYear('这一年感染反复发作，你咳得直不起腰。', 'event');
          s.die('矿石病急性发作');
          if (!s.alive) return { kind: 'death', cause: s.deathCause };
        }
      }
    }
    if (s.career && s.rng() < 0.55) {
      const st = (CAREERS[s.career] || { stat: '' }).stat;
      if (st) s.add({ [st]: 1 });
    }
    /* 1103 年战事结束：游击、匪帮这些战时的身份收束掉 */
    if (s.year >= 1103 && ['游击队员', '整合运动', '匪徒'].includes(s.career)) {
      const before = s.career;
      s.leaveCareer();
      s.setCareer('流民', 0);
      s.logYear('战事结束了。' + (before === '游击队员' ? '游击队散了，你交回了那盏矿灯。' : '队伍散了，你回到了没有名分的日子里。'), 'milestone');
    }

    /* 在行当里待够年头、本事也够，就自然往上走一格 */
    if (s.career && s.careerTier < 3 && s.age >= 20) {
      const need = promotionYears(s.careerTier, s.seed + ':' + s.career + ':' + s.careerSince, isSpecialCareer(s.career));
      const years = s.year - s.careerSince;
      const lc = localCareer(s.country, s.career);
      const statOk = !lc || (s.stats[lc.stat] || 0) >= [0, lc.gate.min - 5, lc.gate.min + 10, lc.gate.min + 25][s.careerTier + 1];
      if (years >= need && statOk) {
        const before = s.careerName();
        s.careerTier++;
        s.careerSince = s.year;
        s.logYear('在' + ((lc && lc.local) || s.career) + '这一行待了' + years + '年，你升了一级：' + before + ' → ' + s.careerName(), 'milestone');
      }
    }

    /* 军人不能没有番号：由 pack 的军队分配规则决定 */
    {
      const assigned = getPack(s.country)?.history?.assignArmy?.(s);
      if (assigned) {
        s.army = assigned.army;
        s.logYear(assigned.log, 'milestone');
      }
    }

    /* 工资：等级越高越多，但要扣生活开销 */
    if (s.career) {
      const lc = localCareer(s.country, s.career);
      const pay = lc ? lc.pay[s.careerTier] : ((CAREERS[s.career] || {}).pay || 1);
      const upkeep = 1 + (s.careerTier >= 2 ? 1 : 0);
      const net = pay - upkeep;
      if (net !== 0) s.add({ wealth: net });
    } else if (s.stats.wealth > 8) {
      s.add({ wealth: 1 });        // 无业但有钱：利息
    }
    if (s.stats.wealth < 0) s.add({ wealth: 1 });   // 还债

    /* 负债会伤名声：每年最多掉 1 点，不会直接清零 */
    const debtKey = 'debt_fame_' + Math.floor(s.year / 3);
    if (s.stats.wealth < 0 && s.stats.fame > 0 && !s.has(debtKey)) {
      s.flag(debtKey);
      s.stats.fame = Math.max(0, s.stats.fame - 1);
      const debtLines = [
        '你欠着钱，名字在周围传开了。声望 -1。',
        '债主又找上门。你把能拿出的都拿了出来，声望 -1。',
        '欠条还在别人手里。街上有人开始绕着你走，声望 -1。'
      ];
      s.logYear(debtLines[s.year % debtLines.length], 'event');
    }

    /* 成就：数值达标就记一笔（每年结算一次） */
    checkAchievements(s);

    /* 死亡判定也是一年一次 */
    if (checkDeath(s)) return { kind: 'death', cause: s.deathCause };
  }

  /* 维多利亚战事：按月结算，由 pack 的历史规则决定 */
  {
    const cause = getPack(s.country)?.history?.monthlyWar?.(s);
    if (cause) {
      s.logYear('你所在的部队被派上前线。名单贴出来的时候，有人开始收东西。', 'event');
      s.die(cause);
      return { kind: 'death' };
    }
  }

  /* 战役刚结束：把用掉的天数当作「在路上」，这一段不刷事件 */
  if (s.skipMonths && s.skipMonths > 0) {
    s.skipMonths--;
    /* 平滑时间也要真的过月份：否则世界线会整段漏掉 */
    s.month = (s.month % 12) + 1;
    s.season = Math.floor((s.month - 1) / 3);
    if (s.month === 1) {
      s.age++;
      s.year = s.birthYear + s.age;
    }
    logWorld(s);
    s.logYear('这一段时间都在路上。', 'daily');
    return { kind: 'daily', line: '这一段时间都在路上。' };
  }

  /* 事件：每个季度都可能发生 */
  const ev = pickEvent(s);
  if (ev) {
    s.fired.add(ev.id);
    s.trace.push({
      eventId: ev.id,
      year: s.year,
      month: s.month,
      age: s.age,
      career: s.career,
      place: s.place,
      settlement: settlementOf(s),
      army: s.army,
      campaign: s.campaign && s.campaign.id
    });
    s.firedAge[ev.id] = s.age;
    if (!s.eventUses) s.eventUses = {};
    s.eventUses[ev.id] = (s.eventUses[ev.id] || 0) + 1;
    s.pending = ev;
    let et = '';
    try { et = typeof ev.text === 'function' ? ev.text(s) : ev.text; } catch (err) { et = ''; }
    if (et) s.logYear(et, 'event');
    /* 自动播报事件：不弹选项，直接结算 */
    if (ev.auto) {
      try { ev.auto(s); } catch (err) { /* 坏效果不拖垮整局 */ }
      s.pending = null;
      if (!s.alive) return { kind: 'death', cause: s.deathCause || '意外' };
      return { kind: 'daily', line: et };
    }
    return { kind: 'event', ev };
  }

  /* 日常句一年只写一条，否则日志会被四个季度灌满 */
  if (!newYear) return { kind: 'daily', line: '' };

  const raw = dailyLine(s);
  let line = raw;
  /* 日常句的细微影响：只对活着的人生效，幅度很小，并在句尾标出来 */
  if (s.alive) {
    const fx = flavorEffect(raw);
    const parts = Object.entries(fx).filter(([, v]) => v !== 0).map(([k, v]) => FLAVOR_CN[k] + (v > 0 ? ' +' : ' -') + Math.abs(v));
    if (parts.length) {
      s.add(Object.fromEntries(Object.entries(fx).filter(([, v]) => v !== 0))                          );
      line = raw + '（' + parts.join('、') + '）';
    }
  }
  s.logYear(line, 'daily');
  return { kind: 'daily', line };
}