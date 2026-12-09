import type { EventDef, Settlement, State } from "../../types";

export interface PackBirth {
  district: string;
  place?: string;
  family?: string;
  estate?: State['estate'];
  wealthLevel?: number;
  /** 该出身地允许的随机城市标签 */
  tags?: string[];
}

export interface PackBirthOptions {
  birthYear?: number;
  place?: string;
}

export interface PackRegion {
  name: string;
  kind: 'capital' | 'family' | 'mountain' | 'other';
  family?: string;
  places: string[];
  desc?: string;
}

export interface PackIdentityDef {
  rollBirth: (rng: () => number, pick: <T>(arr: T[]) => T, opts?: PackBirthOptions) => PackBirth;
  /** 在旧 createLife 的同一时机消费随机城市标签，保持 RNG 顺序 */
  birthTags?: (rng: () => number, district: string) => string[];
  /** 例如“乌萨斯贵族几乎只有乌萨斯族”，必须在该国原有的 RNG 时机调用 */
  forcedRace?: (rng: () => number, estate: State['estate']) => string;
  /** 某些身份进入职业时的起始等级（如乌萨斯贵族军人） */
  careerStartTier?: (career: string, estate: State['estate']) => number;
  familyLine?: (s: State) => string;
}

export interface PackGeographyDef {
  regions: PackRegion[];
  placesAt: (year: number) => string[];
  /** 临时/迁移可用地点；没有则回退 placesAt */
  migrationPlaces?: () => string[];
  /** 返回 undefined 时由通用地名规则兜底 */
  settlementOf?: (place: string, s?: State) => Settlement | undefined;
  /** 初始出生聚落；没有则由旧 rollSettlement 兜底 */
  initialSettlement?: (place: string) => Settlement;
  /** 流离时的默认落脚点；没有则由旧 exile 逻辑兜底 */
  exilePlace?: string;
  /** 该地是否按移动城市处理（天灾权重） */
  isMobile?: (place: string) => boolean;
  /** 这个地名是否属于本国 pack（用于跨国迁移后的地点归一化） */
  ownsPlace?: (place: string) => boolean;
  /** 跨国归一化用的“外国地名”：必须和旧 tick 规则一致 */
  foreignOwnsPlace?: (place: string) => boolean;
  /** 地区专属日常句；只对成年/非幼儿调用 */
  dailyLines?: (s: State) => string[];
  /** 维多利亚式领地财富修正；返回 0 表示无修正 */
  wealthBias?: (district: string) => number;
}

export interface PackHistoryDef {
  /** 月推进时的地点归一化；phase 保证调用顺序与旧 tick 一致 */
  normalizePlace?: (s: State, phase: 'early' | 'late' | 'year') => void;
  /** 年度战争风险：返回死因，null 表示没死 */
  yearWar?: (s: State) => string | null;
  /** 月度战争风险（维多利亚 1098） */
  monthlyWar?: (s: State) => string | null;
  /** 21 岁军人补番号；返回 null 表示这个国家不需要 */
  assignArmy?: (s: State) => { army: string; log: string } | null;
}

export interface CountryPack {
  id: string;
  /** 中文国名，与 COUNTRIES key 一致 */
  name: string;
  playable: boolean;
  identity?: PackIdentityDef;
  geography?: PackGeographyDef;
  careerIds?: string[];
  /** 该国额外的地方绑定职业：换地点时掉一档，避免职业线随迁移静默哑火 */
  siteBoundCareers?: string[];
  campaignIds?: string[];
  /** 世界线信息可达性：开放度与仅对邻国加权的邻国表 */
  timeline?: {
    openness: number;
    neighbors?: string[];
    /** 信息封锁期：在该年份之前，外国世界线最多每年播报 perYear 条模糊消息。 */
    infoHush?: { untilYear: number; perYear: number; normalPerYear?: number; text?: string | string[] };
  };
  /** pack 的事件 id 前缀，用于检查归属 */
  eventPrefix?: string;
  /** 可选：该国特化的事件准入规则（通用事件也会经过） */
  eventAllowed?: (e: EventDef, s: State) => boolean;
  history?: PackHistoryDef;
}
