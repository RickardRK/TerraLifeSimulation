import type { CountryPack } from './types';
import { KJERAG_PACK } from './kjerag/index';
import { URSUS_PACK } from './ursus/index';
import { VICTORIA_PACK } from './victoria/index';
import { KAZIMIERZ_PACK } from './kazimierz/index';

export type { CountryPack } from './types';

export const PACKS: Record<string, CountryPack> = {
  '谢拉格': KJERAG_PACK,
  '乌萨斯': URSUS_PACK,
  '维多利亚': VICTORIA_PACK,
  '卡西米尔': KAZIMIERZ_PACK
};

export function getPack(country: string): CountryPack | undefined {
  return PACKS[country];
}

/** 地名属于哪个国家 pack；没有归 pack 的地名返回 undefined。 */
export function placeOwner(place: string, currentCountry?: string): string | undefined {
  if (!place) return undefined;
  /* 先看当前国家自己的地名：乡下/无名村庄这种通用名可能被多个 pack 声明 */
  if (currentCountry) {
    const current = PACKS[currentCountry];
    if (current?.geography?.ownsPlace?.(place)) return currentCountry;
  }
  for (const [country, pack] of Object.entries(PACKS)) {
    if (country === currentCountry) continue;
    if (pack.geography?.foreignOwnsPlace?.(place)) return country;
  }
  return undefined;
}
