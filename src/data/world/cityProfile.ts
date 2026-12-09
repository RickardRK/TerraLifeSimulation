/* 城市档案：一个地方「有多难活」「是什么脾气」「出生在这里起手如何」。
   这三件事原本分散在 cityTrouble.ts / cityTags.ts / victoria.ts，现在合并到这里。
   乌萨斯与维多利亚都已经填好；其他国家未列出的地名按默认值处理。 */
import type { StatKey } from '../../types';

export interface CityProfile {
  /** 生活难度：越低越安稳 */
  difficulty: number;
  /** 城市标签：决定能刷哪些「标签事件」 */
  tags: string[];
  /** 出身加成 */
  mods?: Partial<Record<StatKey, number>>;
}

const D = 1.0;

export const CITY_PROFILES: Record<string, CityProfile> = {
  /* ───────── 乌萨斯 ───────── */
  '圣骏堡': { difficulty: 0.95, tags: ['court', 'military'], mods: { know: 1, fame: 1 } },
  '切尔诺伯格': { difficulty: 1.25, tags: ['industry'], mods: { vit: 1 } },
  '新城': { difficulty: 1.05, tags: ['industry'], mods: { vit: 1 } },
  '布列斯克': { difficulty: 0.95, tags: ['trade'], mods: { wealth: 1 } },
  '远北矿区': { difficulty: 1.35, tags: ['industry', 'frontier'], mods: { vit: 2 } },
  '泽尔格勒': { difficulty: 1.1, tags: ['industry'], mods: { know: 1 } },
  '苔原': { difficulty: 1.4, tags: ['frontier'], mods: { vit: 2 } },
  '乌卡边境': { difficulty: 1.3, tags: ['frontier'], mods: { vit: 1, will: 1 } },
  '乡下': { difficulty: 0.9, tags: ['farm'], mods: { vit: 1 } },
  '无名村庄': { difficulty: 0.9, tags: ['farm'], mods: { vit: 1 } },
  '无名小镇': { difficulty: 0.95, tags: [], mods: { fars: 1 } },
  '某座移动城市': { difficulty: 1.05, tags: [], mods: { know: 1 } },

  /* ───────── 维多利亚 ───────── */
  '伦蒂尼姆': { difficulty: 1.05, tags: ['court', 'trade'], mods: { know: 1, wealth: 1 } },
  '小丘郡': { difficulty: 0.95, tags: ['industry', 'farm'], mods: { vit: 1 } },
  '卡拉顿': { difficulty: 1.15, tags: ['industry'], mods: { vit: 1 } },
  '港口城': { difficulty: 1.0, tags: ['trade'], mods: { wealth: 1 } },
  '开斯特': { difficulty: 1.0, tags: ['trade'], mods: { wealth: 1, know: 1 } },
  '高多汀': { difficulty: 1.05, tags: ['industry'], mods: { know: 1, vit: 1 } },
  '温德米尔': { difficulty: 1.1, tags: ['military'], mods: { vit: 2 } },
  '威灵顿': { difficulty: 1.05, tags: ['military'], mods: { vit: 1, will: 2 } },
  '卡文迪许': { difficulty: 1.0, tags: ['noble'], mods: { fame: 2 } },
  '坎伯兰': { difficulty: 1.0, tags: ['noble'], mods: { know: 1, fame: 1 } },
  '斯塔福德': { difficulty: 1.1, tags: ['military'], mods: { vit: 1, will: 1 } },
  '纳斯尔纱': { difficulty: 1.05, tags: ['farm'], mods: { fame: 1 } },

  /* ───────── 卡西米尔 ───────── */
  '卡瓦莱利亚基': { difficulty: 0.95, tags: ['court', 'trade', 'noble'], mods: { fame: 1, wealth: 1 } },
  '茨沃涅克': { difficulty: 1.05, tags: ['trade', 'industry'], mods: { know: 1, wealth: 1 } },
  '滴水村': { difficulty: 1.3, tags: ['frontier', 'farm'], mods: { vit: 1, will: 1 } }
};

/** 无名地点出生时随机抽的标签（荒地不抽） */
export const RANDOM_TAG_POOL = ['trade', 'industry', 'military', 'farm'];

/** 感染者政策对「感染者本人」的额外难度 */
export const POLICY_PRESSURE: Record<string, number> = {
  purge: 1.2,
  quarantine: 1.1,
  restricted: 1.05,
  mixed: 1.0,
  insurance: 0.9,
  open: 0.85
};

function baseOf(place: string): string {
  const i = place.indexOf('·');
  return i === -1 ? place : place.slice(0, i);
}

/** 「温德米尔·某座移动城市」按领地名取档案 */
export function profileOf(place: string): CityProfile | undefined {
  return CITY_PROFILES[baseOf(place)];
}

export function cityDifficulty(place: string, _country?: string): number {
  const p = profileOf(place);
  return p ? p.difficulty : D;
}

export function tagsOf(place: string): string[] {
  const p = profileOf(place);
  return p && p.tags ? p.tags : [];
}

export function birthMods(place: string): Partial<Record<StatKey, number>> {
  const p = profileOf(place);
  return (p && p.mods) || {};
}

/** 已经登记过的地名（哪怕标签为空）不再随机抽标签 */
export function isNamedPlace(place: string): boolean {
  return baseOf(place) in CITY_PROFILES;
}

export function policyPressure(policy: string | undefined, infected: boolean): number {
  if (!infected) return 1;
  return POLICY_PRESSURE[policy || 'mixed'] || 1;
}
