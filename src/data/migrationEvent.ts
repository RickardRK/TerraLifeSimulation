import type { EventDef, State } from "../types";
import { migrationPlacesAt } from "./misc";
import { KJ_PLACE_SETTLEMENT } from "./kjerag";
import { localCareer } from './careerTables';

/* 统一迁移事件：国内随机两个目的地 + 留在原地 + 可选跨国。
   所有国家复用同一套文本/选项生成，避免乌萨斯和维多利亚各写一份。 */
export interface MigrationAbroad {
  country: string;
  place: string;
  settlement: 'town' | 'wild' | 'mobile';
  label: string;
  text: string;
  /** 可选路线/中转说明 */
  transit?: string;
}

export function settlementForPlace(country: string, place: string): 'town' | 'wild' | 'mobile' {
  if (place === '某座移动城市' || place.endsWith('·某座移动城市')) return 'mobile';
  if (country === '乌萨斯') {
    if (place === '圣骏堡' || place === '切尔诺伯格') return 'mobile';
    if (['苔原', '远北矿区', '乌卡边境', '乡下', '无名村庄'].includes(place)) return 'wild';
    return 'town';
  }
  if (country === '维多利亚') {
    if (['乡下', '无名村庄'].includes(place)) return 'wild';
    return 'town';
  }
  if (country === '谢拉格') return KJ_PLACE_SETTLEMENT[place] || 'wild';
  return 'town';
}

function stableIndex(seed: string): number {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) { h ^= seed.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}

export function makeMigrationEvent(opts: {
  id: string;
  country: string;
  age?: number;
  excludeCareers?: string[];
  abroad?: MigrationAbroad;
  abroads?: MigrationAbroad[];
  destinations?: string[];
  priorityDestinations?: string[];
  cooldownYears?: number;
  minYear?: number;
  excludeAfter?: Record<string, number>;
  placeFallback?: string;
}): EventDef {
  return {
    id: opts.id,
    w: 6,
    once: false,
    cond: s => s.country === opts.country &&
      s.age >= (opts.age ?? 18) &&
      !(opts.excludeCareers ?? ['军人', '内卫']).includes(s.career) &&
      s.year - (s.lastMoveYear || 0) >= (opts.cooldownYears ?? 3) &&
      s.year >= (opts.minYear ?? 0),
    text: s => s.place
      ? `你在${s.place}住了很久。有人劝你换个地方：这里还能待，但看得见的活越来越少。`
      : `你在${opts.country}境内漂着，还没找到能待下去的地方。`,
    choices: s => {
      const all = (opts.destinations ?? migrationPlacesAt(opts.country, s.year))
        .filter(d => d !== s.place && !(d === '泽尔格勒' && s.year === 1102 && s.month >= 2) && !(opts.excludeAfter && opts.excludeAfter[d] && s.year >= opts.excludeAfter[d]));
      /* 谢拉格：搬家后仍要能触发本职业 T1，过滤掉该职业不认的落点。 */
      const lc: any = s.country === '谢拉格' ? localCareer(s.country, s.career) : null;
      const valid = lc?.places?.length ? all.filter(d => lc.places.includes(d)) : all;
      const pool = valid.length ? valid : (s.country === '谢拉格' && lc?.places?.length ? [] : [opts.placeFallback ?? '乡下']);
      const picked: string[] = [];
      /* 可选的优先目的地（例如维多利亚的塔拉城市） */
      for (const d of (opts.priorityDestinations ?? [])) {
        if (pool.includes(d) && picked.length === 0) picked.push(d);
      }
      for (let i = 0; i < 2 && pool.length && picked.length < 2; i++) {
        const candidates = pool.filter(x => !picked.includes(x));
        if (!candidates.length) break;
        const idx = stableIndex(s.seed + '|' + opts.id + '|' + s.year + '|' + s.month + '|' + s.place + '|' + i);
        const take = candidates[idx % candidates.length];
        picked.push(take);
      }
      const out = [
        { t: '留在原地，哪儿也不去', r: (st: State) => { st.lastMoveYear = st.year; st.add({ will: 2 }); return '你留下了。第二年，劝你的那个人走了。'; } },
        ...picked.map((p, i) => ({
          t: '搬到' + p,
          r: (st: State) => {
            st.district = '';
            st.place = p;
            st.settlement = settlementForPlace(opts.country, p);
            st.lastMoveYear = st.year;
            st.flag('moved');
            st.add({ wealth: -2, will: 2, [i === 0 ? 'fars' : 'know']: 1 });
            return '你搬到了' + p + '。新地方的规矩要重新学一遍。';
          }
        }))
      ];
      const abroads = opts.abroads ?? (opts.abroad ? [opts.abroad] : []);
      const BOUND = ['军人','文官','议员','骑士','铳骑','卫士','藩士','镖师','王庭侍从','公证人','修士'];
      for (const ab of abroads) {
        out.push({
          t: '干脆出国，去' + ab.label,
          r: (st: State) => {
            const oldCareer = st.career;
            st.country = ab.country;
            st.district = '';
            st.place = ab.place;
            st.settlement = ab.settlement;
            st.lastMoveYear = st.year;
            st.flag('moved');
            if (oldCareer && BOUND.includes(oldCareer)) {
              st.leaveCareer();
              st.setCareer(oldCareer === '军人' || oldCareer === '骑士' ? '佣兵' : '流民', 0);
              st.logYear('你离开了原来的国家，' + oldCareer + '的身份不再作数。', 'milestone');
            } else if (oldCareer) {
              st.careerCountry = ab.country;
            }
            st.add({ wealth: -3, will: 3, fame: -1 });
            return (ab.transit ? ab.transit + ' ' : '') + ab.text;
          }
        });
      }
      return out;
    }
  };
}
