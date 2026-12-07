import { hashSeed, mulberry32 } from './rng';
import { clamp } from '../util';
import { RACES } from '../data/races';
import { COUNTRIES, PLAYABLE_COUNTRIES } from '../data/countries';
import { CAREERS } from '../data/careers';
import { localCareer } from '../data/careerTables';
import { NAME_POOL } from '../data/names';
import { WORLD_EGGS, TAG_DAILY } from '../data/misc';
import { getPack } from '../data/packs/index';
import { cityDifficulty, policyPressure, tagsOf, birthMods, RANDOM_TAG_POOL, isNamedPlace } from '../data/cityProfile';
import { OPENERS, campaignPerspective } from '../data/perspective';
import { CAMPAIGNS } from '../data/campaigns/index';
import { TIMELINE } from '../data/timeline';
import { WANDERERS, SETTLEMENT_DAILY, DAILY_BABY, DAILY_YOUNG, DAILY_ADULT, DAILY_OLD, DAILY_WORLD, SEASON_DAILY } from '../data/misc';
import type { State, Race, Country, LifeOptions, StatKey, Stats } from '../types';

/* 按国家的聚落构成抽一个 */
export function rollSettlement(rng: () => number, country: string): 'mobile' | 'town' | 'wild' {
  const c = COUNTRIES[country];
  const mix = (c && c.settlements) || null;
  if (!mix) return c && c.mobileCity ? 'mobile' : 'town';
  const total = Object.values(mix).reduce((a, b) => a + (b || 0), 0);
  let r = rng() * total;
  for (const k of Object.keys(mix) as Array<'mobile' | 'town' | 'wild'>) {
    r -= mix[k] || 0;
    if (r <= 0) return k;
  }
  return 'town';
}

/* 此刻这个人待的地方属于哪一类 */
export function settlementOf(s: State): 'mobile' | 'town' | 'wild' {
  const pack = getPack(s.country);
  if (pack?.geography?.settlementOf) {
    const v = pack.geography.settlementOf(s.place, s);
    if (v) return v;
  }
  /* 地名本身就说明了聚落类型：别让「乡下」抽到移动城市的日常 */
  const place = s.place;
  if (place.endsWith('·某座移动城市')) return 'mobile';
  if (['乡下', '无名村庄', '苔原', '乌卡边境', '远北矿区', '海边的镇子', '雪原', '山口', '营地', '矿镇', '沙里的镇子', '海底的城'].includes(place)) return 'wild';
  if (place.endsWith('·无名小镇')) return 'town';
  return s.settlement;
}

export function countryDanger(c: string): number {
  return (COUNTRIES[c] || { danger: 3 }).danger;
}

/* 出身地决定常见的种族：本地人为绝对主体，只有开放地区才有较多外来者。
   封闭社会（阿戈尔、卡兹戴尔）几乎没有异族。 */
export function pickRace(rng: () => number, country: Country): Race {
  const w = country.races;
  const open = typeof country.open === 'number' ? country.open : 0.15;
  if (w && rng() >= open) {
    const keys = Object.keys(w);
    let total = 0;
    for (const k of keys) total += w[k];
    let r = rng() * total;
    for (const k of keys) {
      r -= w[k];
      if (r <= 0) {
        const f = RACES.find(x => x.n === k);
        if (f) return f;
      }
    }
  }
  const n = WANDERERS[Math.floor(rng() * WANDERERS.length)];
  return RACES.find(x => x.n === n) || RACES[Math.floor(rng() * RACES.length)];
}

export function makeName(rng: () => number, group: string, gender: '男' | '女', withPatronymic = false): string {
  const pool = NAME_POOL[group] || NAME_POOL.west;
  const g = gender === '女' ? pool.female : pool.male;
  const given = g[Math.floor(rng() * g.length)];
  const famPool = gender === '女' && pool.familyFemale ? pool.familyFemale : pool.family;
  const fam = famPool[Math.floor(rng() * famPool.length)];
  if (group === 'east') return fam + given;
  if (withPatronymic && pool.patronymic && pool.male.length) {
    /* 不额外消耗主 RNG：父称只按姓名做稳定散列，避免改变既有种子的行为流。 */
    let hseed = 0;
    for (const ch of given + '·' + fam) hseed = (hseed * 31 + ch.charCodeAt(0)) | 0;
    const father = pool.male[Math.abs(hseed) % pool.male.length];
    const forms = pool.patronymic[father];
    if (forms) return given + '·' + (gender === '女' ? forms[1] : forms[0]) + '·' + fam;
  }
  return given + '·' + fam;
}

function birthText(s: State): string {
  const w = s.stats.wealth;
  const wealthWord =
    w <= 0 ? '几乎一无所有' :
    w <= 2 ? '勉强糊口' :
    w <= 4 ? '寻常人家' :
    w <= 6 ? '还算殷实' :
    w <= 8 ? '体面' : '很有家底';
  const familyLine = s.family
    ? (s.family === '山民'
      ? '你家在雪线以上的山民聚落。'
      : s.estate === '贵族'
        ? (s.district === '图里卡姆'
          ? `家里属于${s.family}家这一边。`
          : `家里是${s.family}家的旁支。`)
        : (s.district === '图里卡姆'
          ? `家里依附于${s.family}家。`
          : `家里依附于${s.family}家。`))
    : '';
  const raceBrief = (s.race.d || '').split('。')[0] + '。';
  return `${s.year} 年，你出生在${s.birthCountry}${s.district ? '的' + s.district : ''}。${raceBrief}家里${wealthWord}。` +
    familyLine +
    (s.estate === '贵族' && !s.family ? '你的姓氏很旧，庄园在城外。' : '');
}

/* 特殊职业：一旦进入，普通转职事件不能覆盖 */
const SPECIAL_CAREERS = ['整合运动', '图林追随者', '起义矿工', '学生', '内卫', '自救军', '深池', '希尔达追随者', '王庭军'];


/* 日常句的细微影响：按词性给 ±1（很少 ±2），不给就不给 */
const FLAVOR: [RegExp, Record<string, number>][] = [
  [/病了|受伤|发烧|咳|疼|冻|塌了|烧穿了|烧了|摔|染了病/, { vit: -1 }],
  [/搬|挖|扛|爬|修缮|干活|走了半天|站了一天|清路/, { vit: 1 }],
  [/帮他|帮她把|送他|守着|教他|分他|扶|救|忍住|没有开口/, { will: 1 }],
  [/吵架|骂|被偷|罚|退回来|没考上|把你卖了|斗/, { will: -1 }],
  [/卖了|工钱|捡到|赚|多给|生意|放了一回粮|换成/, { wealth: 1 }],
  [/涨价|贵|税|付了|赔|欠|收成不好|扣了/, { wealth: -1 }],
  [/孩子|喜|娶|新生|暖和|晒太阳|娶媳妇/, { fame: 1 }]
];

export function flavorEffect(text: string): Record<string, number> {
  const out: Record<string, number> = {};
  let total = 0;
  for (const [re, fx] of FLAVOR) {
    if (!re.test(text)) continue;
    for (const [k, v] of Object.entries(fx)) {
      if (total >= 2) break;
      out[k] = (out[k] || 0) + (v as number);
      total += Math.abs(v as number);
    }
  }
  return out;
}

/* 非乌萨斯国家没有细分地区，但也要有个落脚点 */
const DEFAULT_PLACES: Record<string, string> = {
  '卡西米尔': '乡下', '维多利亚': '乡下', '拉特兰': '城里', '莱塔尼亚': '乡下',
  '哥伦比亚': '乡下', '伊比利亚': '海边的镇子', '阿戈尔': '海底的城', '东': '乡下',
  '炎': '乡下', '叙拉古': '乡下', '萨尔贡': '沙里的镇子', '萨米': '雪原',
  '谢拉格': '无名村庄', '卡兹戴尔': '乡下', '雷姆必拓': '矿镇', '玻利瓦尔': '乡下', '荒地': '营地'
};

export function createLife(opts: LifeOptions = {}): State {
  const seed = opts.seed || String(Date.now() + Math.random());
  const rng = mulberry32(hashSeed(seed));

  const pick = <T>(arr: T[]): T => arr[Math.floor(rng() * arr.length)];
  const rnd = (a: number, b: number): number => a + Math.floor(rng() * (b - a + 1));

  const countryName = opts.country && COUNTRIES[opts.country]
    ? opts.country
    : pick(PLAYABLE_COUNTRIES as unknown as string[]);
  const country = COUNTRIES[countryName];

  const gender: '男' | '女' = opts.gender || (rng() < 0.5 ? '男' : '女');

  /* 国家身份/出身由 CountryPack 提供；没有 pack 的国家仍走旧默认。 */
  const pack = getPack(countryName);
  const birth = pack?.identity?.rollBirth
    ? pack.identity.rollBirth(rng, pick, { birthYear: opts.birthYear, place: opts.place })
    : null;
  let district = birth?.district || DEFAULT_PLACES[countryName] || '乡下';
  let kjeragFamily = birth?.family || '';
  let kjeragEstate: '贵族'|'平民'|'贫民' = birth?.estate || '平民';
  let kjeragWealth = birth?.wealthLevel || 0;
  let kjeragPlace = birth?.place || '';

  /* 外部指定的地点优先 */
  if (opts.place) district = opts.place;

  /* 家庭底子：0-5（决定起始财富与部分事件） */
  let wealthLevel = rng() < 0.15 ? 0 : (rng() < 0.55 ? rnd(1, 2) : rnd(3, 5));
  if (pack?.geography?.wealthBias) wealthLevel = Math.max(0, Math.min(5, wealthLevel + pack.geography.wealthBias(district)));
  let estate: State['estate'] = wealthLevel >= 5 ? '贵族' : (wealthLevel <= 1 ? '贫民' : '平民');
  if (birth?.wealthLevel !== undefined) wealthLevel = kjeragWealth;
  if (birth?.estate) estate = kjeragEstate;

  /* 乌萨斯的贵族几乎只有乌萨斯族血统，混血是极少数 */
  const forcedRace = pack?.identity?.forcedRace ? pack.identity.forcedRace(rng, estate) : '';

  const race = opts.race
    ? (RACES.find(r => r.n === opts.race) || pickRace(rng, country))
    : (forcedRace ? (RACES.find(r => r.n === forcedRace) as Race) : pickRace(rng, country));

  /* 初始属性：五维是能力，声望与财富是社会量，从 0 起 */
  /* 无名聚落：随机抽一个城市标签（乡下/村庄由档案固定为 farm） */
  const randomTags = pack?.identity?.birthTags ? pack.identity.birthTags(rng, district) : [];

  const stats = {} as Stats;
  const baseKeys: StatKey[] = ['vit', 'fars', 'arts', 'know', 'will'];
  for (const k of baseKeys) stats[k] = k === 'will' || k === 'fars'
    ? 18 + Math.floor(rng() * 15)   // 意志/远见单独更低：年轻人还没被雪境磨硬
    : 30 + Math.floor(rng() * 18);
  for (const k of Object.keys(race.m) as StatKey[]) {
    if (baseKeys.includes(k)) stats[k] += race.m[k] as number;
  }
  for (const k of Object.keys(country.mods) as StatKey[]) {
    if (baseKeys.includes(k)) stats[k] += country.mods[k] as number;
  }
  for (const k of baseKeys) stats[k] = clamp(stats[k], 5, 92);
  stats.fame = clamp((race.m.fame || 0) + (country.mods.fame || 0) + Math.floor(rng() * 4), 0, 30);
  stats.wealth = clamp(wealthLevel + (country.mods.wealth || 0), -3, 12);

  /* 出身地加成：有档案的城市都有自己的起手数值（乌萨斯 / 维多利亚） */
  {
    const mods = birthMods(district);
    for (const k of Object.keys(mods) as StatKey[]) stats[k] += (mods as any)[k] || 0;
  }

  const s: State = {
    seed, rng, pick, rnd,
    name: opts.name || makeName(rng, country.group, gender, country.group === 'north' && estate === '贵族'),
    gender,
    country: countryName,
    birthCountry: countryName,
    countryHistory: [countryName],
    lastStampCountry: countryName,
    district,
    birthDistrict: district,
    place: opts.place || birth?.place || district,
    countryGroup: country.group,
    race,
    family: kjeragFamily,
    age: 0,
    birthYear: opts.birthYear || rnd(1044, 1090),
    year: 0,
    season: 0,
    month: 1,
    settlement: 'town',
    stats,
    statTimeline: [],
    infection: 0,
    infected: false,
    career: '',
    retiredFrom: '',
    careerTier: 0,
    careerSince: 0,
    lastCareerChangeYear: 0,
    lastMoveYear: 0,
    careerCountry: '',
    army: '',
    flags: new Set<string>([...randomTags.map(t => 'tag_' + t)]),
    fired: new Set<string>(),
    achievements: [],
    firedAge: {},
    log: [],
    logRev: 0,
    worldTlYear: 0,
    worldTlForeign: 0,
    trace: [],
    alive: true,
    deathCause: '',
    pending: null,
    estate,
    wealthLevel,
    lifespan: 0,

    chance: (p: number) => rng() < p,
    danger: () => {
      /* 国家底子 × 城市难度 × 感染者政策（只对感染者本人加压） */
      const base = countryDanger(s.country) * cityDifficulty(s.place, s.country);
      const pol = (COUNTRIES[s.country] || {}).infectedPolicy || 'mixed';
      let d = base * policyPressure(pol, s.infected);
      return d;
    },
    has: (k: string) => s.flags.has(k),
    flag: (k: string) => { s.flags.add(k); },
    add: (o: Partial<Stats>) => {
      for (const k of Object.keys(o) as StatKey[]) {
        let v = o[k] as number;
        /* 意志涨得太快了：所有正向意志加成按七折算（向下取整，至少 1） */
        if (k === 'will' && v > 1) v = Math.max(1, Math.round(v * 0.7));
        /* 谢拉格不是文书社会：非公司职员的学识增长减半，避免人人都是读书人 */
        if (k === 'know' && v > 1 && s.country === '谢拉格' && s.career !== '公司职员') v = Math.max(1, Math.floor(v / 2));
        if (k === 'wealth') s.stats.wealth = clamp(s.stats.wealth + v, -9, 40);
        else s.stats[k] = clamp((s.stats[k] || 0) + v, 0, 99);
      }
    },
    /* 内卫是改造过的，矿石病对他们不成立 */
    infect: (n: number) => {
      if (s.career === '内卫') return;
      const first = !s.infected;
      s.infected = true;
      s.infection = clamp(s.infection + n, 0, 100);
      if (first) {
        const text = s.country === '谢拉格'
          ? '你开始咳嗽，手上长了硬硬的东西，不知道是什么。'
          : '你开始咳嗽，手背上出现第一颗结晶。';
        s.logYear(text, 'milestone');
      }
    },
    /* 环境暴露：本身不是「确诊」，只有一定概率真的感染上 */
    expose: (n: number, p?: number) => {
      if (s.career === '内卫') return; /* 内卫不会感染矿石病 */
      /* 军人与内卫有防护装具，暴露打折 */
      let chance = p === undefined ? 0.55 : p;
      if (s.career === '军人') { n = Math.max(1, Math.round(n * 0.6)); chance *= 0.6; }
      if (!s.infected && s.rng() > chance) return;
      s.infect(n);
    },
    cure: (n: number) => { s.infection = clamp(s.infection - n, 0, 100); },
    leaveCareer: () => {
      /* 皇帝的刀没有「辞职」：内卫只能被收走或用坏，主动脱离一律无效 */
      if (s.career === '内卫') return;
      if (s.career) s.careerLeft = s.career;
      s.career = '';
      s.careerTier = 0;
      s.army = '';
      s.careerSince = s.year;
    },

    retireBlade: () => {
      if (s.career !== '内卫') return;
      s.career = '';
      s.careerTier = 0;
      s.army = '';
      s.careerSince = s.year;
      s.flags.add('blade_retired');
    },
    setCareer: (key: string, tier?: number) => {
      /* 退休后不再进入新职业；战争/事件也不能把退休者重新拉回编制 */
      if (s.has('retired')) return;
      if (!CAREERS[key]) return;
      /* 特殊职业可以转出，但不能用一条普通转职悄悄覆盖；内卫是唯一例外。 */
      if (SPECIAL_CAREERS.includes(s.career) && s.career !== key) {
        if (s.career === '内卫') return;
        s.careerLeft = s.career;
        s.career = '';
        s.careerTier = 0;
        s.army = '';
        s.careerSince = s.year;
      }
      /* 还在特殊职业里：普通转职一律无效，必须先 leaveCareer() */
      if (SPECIAL_CAREERS.includes(s.career) && s.career !== key) return;
      const syncCareerPlace = () => {
        if (s.country === '谢拉格' && s.place) {
          const lc: any = localCareer(s.country, s.career);
          if (lc?.places?.length && !lc.places.includes(s.place)) {
            s.place = lc.places[0];
            s.district = '';
          }
        }
      };
      /* 同一行当重复调用：不把等级打回去（否则会出现「升了两次跑单帮」） */
      if (s.career === key) {
        if (tier !== undefined && tier > s.careerTier) s.careerTier = tier;
        syncCareerPlace();
        return;
      }
      /* 离开军队就不再挂番号：流民不该显示「第七集团军」 */
      if (key !== '军人') s.army = '';
      /* 重新入伍，逃兵的记录就不再挂在身份上（日志里还在） */
      if (key === '军人') s.flags.delete('deserter');
      if (s.career !== key) {
        s.careerCountry = s.country;
        const before = s.career || s.careerLeft;
        s.careerSince = s.year;
        if (before && before !== key) s.logYear(`你转行了：${before} → ${key}`, 'milestone');
        s.careerLeft = undefined;
      }
      let t = tier === undefined ? 0 : tier;
      /* 国家身份加成：如乌萨斯贵族进军中序列从军官候补起 */
      const startTier = getPack(s.country)?.identity?.careerStartTier?.(key, s.estate) || 0;
      if (t === 0 && startTier > 0) t = startTier;
      s.career = key;
      s.careerTier = t;
      s.lastCareerChangeYear = s.year;
      syncCareerPlace();
      /* 成为内卫：旧感染被压住（tick 不再推进、也不会病死），但不抹掉感染标记——保持「感染不可逆」的存档一致性 */
    },
    setCareerIfEmpty: (key: string, tier?: number) => { if (!s.career) s.setCareer(key, tier); },
    setCareerTier: (tier: number) => {
      if (!s.career) return;
      const t = Math.max(0, Math.min(3, Math.floor(tier)));
      if (t === s.careerTier) return;
      s.careerTier = t;
      s.careerSince = s.year;
    },
    promote: (force?: boolean) => {
      if (s.careerTier >= 3) return false;
      if (CAREERS[s.career] && CAREERS[s.career].flat) return false;
      if (force) { s.careerTier++; return true; }
      if (CAREERS[s.career] && CAREERS[s.career].flat) return false;
      /* 十八岁之前不给出「正式」头衔：见习就是见习 */
      if (s.careerTier === 0 && s.age < 18) return false;
      /* 年限闸门：同一档至少要待够 6*(tier+1) 年 */
      const step = SPECIAL_CAREERS.includes(s.career) ? 4 : 6;
      if (s.year - s.careerSince < step * (s.careerTier + 1)) return false;
      /* 等级越高，主属性要求越高：属性是闸门，不是工资 */
      const lc = localCareer(s.country, s.career);
      if (lc) {
        const need = [0, lc.gate.min - 5, lc.gate.min + 10, lc.gate.min + 25][s.careerTier + 1];
        if ((s.stats[lc.stat] || 0) < need) return false;
      }
      s.careerTier++;
      return true;
    },
    exile: () => {
      s.flags.add('exiled');
      /* exile 是「被赶走/躲一阵」的本地流离，不负责跨国。
         跨国只能走 ursus_move / victoria_move 这类明确写边境的选择。 */
      const exilePlace = getPack(s.country)?.geography?.exilePlace;
      if (exilePlace) {
        /* 有 pack 的国家自己决定流离落脚点；district 是出生地，不抹掉。 */
        s.place = exilePlace;
        s.settlement = 'wild';
      } else {
        s.place = '乡下';
        s.district = '';
        s.settlement = rollSettlement(rng, s.country);
      }
    },
    die: (cause?: string, noSave?: boolean) => {
      if (!s.alive) return;
      /* 身板硬的人，有一两次能从鬼门关爬回来；明确写死的结局不能救。 */
      const saves = (s as any)._saves || 0;
      if (!noSave && saves < 3 && s.stats.vit >= 40 && !/此后的事|阵亡|急病|老死|测试|处决/.test(cause || '') && s.rng() < 0.45) {
        (s as any)._saves = saves + 1;
        s.add({ vit: -6, will: -1 });
        s.logYear('你活下来了，但落下了病根。', 'event');
        return;
      }
      s.alive = false;
      s.deathCause = cause || '不明';
      s.logYear('你死了。' + (s.deathCause ? '死因：' + s.deathCause : ''), 'milestone');
    },
    /* 危险判定：体魄与源石技艺越高，越不容易死 */
    risk: (p: number) => {
      /* 体魄与技艺都算数：普通人 0 减免，老兵能减到 45% */
      const skill = s.stats.vit * 0.7 + s.stats.arts * 0.6;
      const cut = Math.min(0.45, Math.max(0, (skill - 45) / 110));
      const mul = s.campaign && s.campaignIntensity ? s.campaignIntensity : 1;
      return s.rng() < p * (1 - cut) * mul;
    },

    startCampaign: (id: string) => {
      const priorMonth = s.month;
      const priorYear = s.year;
      /* 战役有固定的年份与月份：启动时对齐到它自己的月份，但绝不把时间往回拨。 */
      const cdef = CAMPAIGNS[id];
      if (cdef && cdef.year && cdef.month >= 1 && cdef.month <= 12) {
        const target = cdef.year * 12 + cdef.month - 1;
        const current = s.year * 12 + s.month - 1;
        if (current > target) {
          s.logYear('你到的时候，这件事已经过去了。', 'milestone');
          return;
        }
        if (current < target) {
          s.year = cdef.year;
          s.month = cdef.month;
          s.age = s.year - s.birthYear;
        }
      }
      /* 同一月只允许开一场战役：防止塔拉双线/泽尔格勒多线这类重叠。
         zerograd_mutation 是 zerograd_taint 结束后的同一场战役延续，例外放行。 */
      const monthKey = 'campaign_' + s.year + '_' + s.month;
      if (s.flags.has(monthKey) && id !== 'zerograd_mutation') return;
      /* 烈度 1–5 → 死亡系数 0.85–1.45 */
      s.campaignIntensity = 0.8 + 0.1 * ((cdef && cdef.intensity) || 2);
      s.campaign = { id, stage: 0, day: 0, startedYear: s.year, startedMonth: s.month, entry: true } as any;
      s.flags.add('fought_' + s.year);
      s.flags.add(monthKey);
      /* 战役可能把月份回拨到该战役的史实月：把刚触发的入口日志也改到那个月，
         否则日志会出现 6 月入口→2 月战役的倒序标签。 */
      if (priorMonth !== s.month || priorYear !== s.year) {
        let moved = 0;
        for (let i = s.log.length - 1; i >= 0 && moved < 2; i--) {
          const e = s.log[i];
          if (e.year === priorYear && e.month === priorMonth && (e.kind === 'event' || e.kind === 'choice')) {
            e.year = s.year;
            e.month = s.month;
            e.season = Math.floor((s.month - 1) / 3);
            moved++;
          }
        }
      }
      s.log.sort((a, b) => (a.year * 12 + a.month) - (b.year * 12 + b.month));
      s.logRev++;
      const op = OPENERS[id];
      const opText = op && op[campaignPerspective(cdef, s.career, s)];
      if (opText) s.logYear(opText, 'milestone');
    },

    careerProgress: () => {
      if (s.has('retired')) return null;
      if (!s.career) return null;
      const lc = localCareer(s.country, s.career);
      const need = (SPECIAL_CAREERS.includes(s.career) ? 4 : 6) * (s.careerTier + 1);
      const years = Math.max(0, s.year - s.careerSince);
      const statKey = lc ? lc.stat : 'will';
      const needStat = lc ? [0, lc.gate.min - 5, lc.gate.min + 10, lc.gate.min + 25][Math.min(3, s.careerTier + 1)] : 0;
      const have = s.stats[statKey] || 0;
      return { tier: s.careerTier, years, need, statKey, needStat, have, next: lc ? lc.stages[Math.min(3, s.careerTier + 1)] : '' };
    },

    careerName: () => {
      if (s.has('retired')) return '退休';
      if (!s.career) return '无业';
      if (s.career === '图林追随者' && s.stats.will >= 95) return '伊凡·图林';
      const lc = localCareer(s.country, s.career);
      if (lc) return lc.stages[s.careerTier];
      const c = CAREERS[s.career];
      if (c && c.flat) return c.stages[0];
      return c ? c.stages[s.careerTier] : s.career;
    },
    logYear: (text: string, kind?: State['log'][number]['kind']) => {
      /* 战役期间按天推进：日志前标出第几天，否则一屏全是同一个月 */
      const inCampaign = s.campaign && !(s.campaign as any).entry;
      const body = inCampaign && kind !== 'milestone' && kind !== 'world' ? '（第' + s.campaign.day + '阶段）' + text : text;
      const entry = { age: s.age, year: s.year, season: s.season, month: s.month, text: body, kind: kind || 'daily' };
      const key = s.year * 12 + s.month;
      const at = s.log.findIndex(x => x.year * 12 + x.month > key);
      if (at < 0) s.log.push(entry);
      else { s.log.splice(at, 0, entry); s.logRev++; }
    }
  };

  s.year = s.birthYear;
  const initialSettlement = pack?.geography?.initialSettlement?.(s.place);
  s.settlement = initialSettlement || rollSettlement(rng, s.country);
  if (s.estate === '贵族') {
    s.stats.fame = clamp(s.stats.fame + 8, 0, 99);
    s.stats.wealth += 2;
  }
  s.lifespan = clamp(58 + (race.life || 0) + rnd(-6, 16) + Math.floor(s.wealthLevel * 1.5), 40, 96);

  s.logYear(birthText(s), 'birth');
  if (s.birthYear < TIMELINE[0].y) {
    s.logYear('编年史从 ' + TIMELINE[0].y + ' 年才有可靠记录。在那之前，世界只留下零散传闻；在那之前，你的生活还不会和编年史交叉。', 'world');
  }

  /* 出生前那几年的世道：给孩子一个「你来的时候世界是什么样」的开头。
     只保留本国/邻国/global 条目；不要让谢拉格孩子出生前满耳都是乌萨斯内战。 */
  const birthPack = getPack(countryName);
  const birthNeighbors = birthPack?.timeline?.neighbors || [];
  const preReach = (x: typeof TIMELINE[number]): boolean => {
    if (x.personal) return false;
    if (!x.c) return true;
    if (x.c.includes(countryName)) return true;
    if (x.scope === 'global') return true;
    if (x.scope === 'local') return false;
    if (x.scope === 'regional') return x.c.some(c => birthNeighbors.includes(c));
    return x.c.some(c => birthNeighbors.includes(c));
  };
  const pre = TIMELINE.filter(t => t.y < s.birthYear && t.y >= s.birthYear - 3 && preReach(t))
    .sort((a, b) => a.y - b.y)
    .slice(-3);
  for (const t of pre) {
    const text = (t.c && !t.c.includes(s.country)) ? (t.alt || t.t) : t.t;
    s.logYear('你出生前那几年：' + text, 'world');
  }
  return s;
}

/* 日常句 */
export function dailyLine(s: State): string {
  /* 彩蛋：年份对得上时，偶尔听到一句和世界大事有关的闲话 */
  if (s.rng() < 0.02) {
    const pool = WORLD_EGGS.filter(e => e.y === s.year && (!e.c || e.c.includes(s.country)));
    if (pool.length) return pool[Math.floor(s.rng() * pool.length)].t;
  }

  const pool: string[] = [];
  const baby = s.age <= 3;
  const child = s.age <= 5;
  if (baby) pool.push(...DAILY_BABY);
  else if (s.age <= 12) {
    const young = s.country === '谢拉格' ? DAILY_YOUNG.filter(d => !/源石虫/.test(d)) : DAILY_YOUNG;
    pool.push(...young);
  }
  else if (s.age <= 50) {
    const adult = s.country === '谢拉格' ? DAILY_ADULT.filter(d => !/雨|发霉/.test(d)) : DAILY_ADULT;
    pool.push(...adult);
  }
  else pool.push(...DAILY_OLD);
  /* 幼儿不该看到「纠察查证件」「矿上念名单」这类事 */
  if (!child) for (const d of (COUNTRIES[s.country] || { daily: [] }).daily) pool.push(d);
  /* 乌萨斯：当前地区有自己的说法 */
  const climateSet = SEASON_DAILY[(COUNTRIES[s.country] || {}).climate || 'temperate'] || SEASON_DAILY.temperate;
  if (!child) for (const d of (climateSet[s.season] || [])) pool.push(d);
  if (!child) {
    const extras = getPack(s.country)?.geography?.dailyLines?.(s) || [];
    for (const d of extras) pool.push(d);
  }
  /* 城市标签的日常句：同类城市有同类的一天。幼儿不读城市标签，避免 1 岁看到港口/账房/征兵。 */
  if (!child) {
    /* tagsOf 返回的是 CITY_PROFILES 里的共享数组，必须拷贝再 push（否则跨局污染） */
    const cityTags = [...tagsOf(s.place)];
    for (const t of RANDOM_TAG_POOL) if (s.has('tag_' + t)) cityTags.push(t);
    for (const tag of cityTags) for (const d of (TAG_DAILY[tag] || [])) pool.push(d);
  }

  if (!child && s.age >= 13) {
    const settle = settlementOf(s);
    const lines = (SETTLEMENT_DAILY[settle] || []);
    /* 荒野不排面包队：把城市味太重的句子挡掉 */
    const urban = /面包|排队|街区|巷子|码头|路灯|电车|告示|账房/;
    for (const d of lines) {
      if (settle === 'wild' && urban.test(d)) continue;
      /* 谢拉格没有沙漠：荒野句里别出现沙和帐篷 */
      if (settle === 'wild' && (s.country === '谢拉格' || s.country === '乌萨斯') && /沙|帐篷/.test(d)) continue;
      pool.push(d);
    }
    /* 国家日常句同理 */
    if (settle === 'wild') {
      for (let i = pool.length - 1; i >= 0; i--) {
        if (urban.test(pool[i]) && !/村|田|地|雪|风/.test(pool[i])) pool.splice(i, 1);
      }
    }
    if (s.rng() < 0.45) {
    const world = s.country === '谢拉格' ? DAILY_WORLD.filter(d => !/报纸|官仓|传单|勘探队/.test(d)) : DAILY_WORLD;
    pool.push(...world);
  }
  }

  let line = pool[Math.floor(s.rng() * pool.length)];
  s._recent = s._recent || [];
  let guard = 0;
  while (s._recent.includes(line) && guard++ < 20) {
    line = pool[Math.floor(s.rng() * pool.length)];
  }
  s._recent.push(line);
  if (s._recent.length > 16) s._recent.shift();
  return line;
}
