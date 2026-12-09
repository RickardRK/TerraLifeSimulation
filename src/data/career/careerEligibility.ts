import type { State } from "../../types";
import { CAREERS } from "./careers";
import { COUNTRY_CAREER_POOLS } from "./careerPools";
import { localCareer } from "./careerTables";
import { mobilityOf } from "./careerMobility";

export type CareerEnterReason =
  | 'ok'
  | 'unknown'
  | 'retired'
  | 'special'
  | 'rare'
  | 'not-in-pool'
  | 'no-local'
  | 'estate'
  | 'place'
  | 'gate'
  | 'infected'
  | 'deserter';

export interface CareerEnterResult {
  ok: boolean;
  reason: CareerEnterReason;
}

export interface CareerEnterOptions {
  /** 显式事件入口：允许 rare（学生/学徒线）和职业迁移；默认普通择业 */
  explicit?: boolean;
  /** 没有本地表的国家允许走全局职业池 */
  allowGlobal?: boolean;
  /** 入口事件自己会迁移地点，不按当前地点过滤 */
  ignorePlace?: boolean;
  /** 保留“属性不足”入口，由 UI/req 显示不可选；用于 teen_work */
  ignoreGate?: boolean;
}

/**
 * 唯一职业入行判定。
 * 普通入口不要绕过它；明确写 career 的事件入口可以 explicit。
 */
export function canEnterCareer(s: State, id: string, opts: CareerEnterOptions = {}): CareerEnterResult {
  if (!CAREERS[id]) return { ok: false, reason: 'unknown' };
  if (s.has('retired')) return { ok: false, reason: 'retired' };

  const mobility = mobilityOf(id);
  if (mobility.kind === 'special' && !opts.explicit) return { ok: false, reason: 'special' };
  if (CAREERS[id].rare && !opts.explicit) return { ok: false, reason: 'rare' };

  const pool = COUNTRY_CAREER_POOLS[s.country];
  if (pool && !pool.includes(id)) return { ok: false, reason: 'not-in-pool' };

  const lc: any = localCareer(s.country, id);
  if (!lc) {
    if (!opts.allowGlobal) return { ok: false, reason: 'no-local' };
  } else {
    if (lc.estate && lc.estate !== s.estate) return { ok: false, reason: 'estate' };
    if (!opts.ignorePlace && lc.places && lc.places.length && !lc.places.includes(s.place)) return { ok: false, reason: 'place' };
    if (lc.gate && !opts.ignoreGate) {
      const val = (s.stats as any)[lc.gate.stat] || 0;
      if (val < lc.gate.min) return { ok: false, reason: 'gate' };
    }
  }

  if (id === '军人' && s.country === '乌萨斯' && s.infected) return { ok: false, reason: 'infected' };
  if (id === '军人' && s.has('deserter')) return { ok: false, reason: 'deserter' };

  return { ok: true, reason: 'ok' };
}
