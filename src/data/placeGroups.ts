/* U/V/K 常用地点组：首都、大城市、地区。事件和 cities 字段共用。 */
import { URSUS_REGIONS } from './world/ursus';
import { VICTORIA_REGIONS, VICTORIA_NAMED_CITIES, VICTORIA_DUCHY_PREFIXES, VICTORIA_DUCHY_PLACES } from './world/victoria';
import { KJ_REGIONS } from './world/kjerag';
import { KZ_REGIONS } from './world/kazimierz';
const U = Object.fromEntries(URSUS_REGIONS.map(r => [r.name, r.places]));
const V = Object.fromEntries(VICTORIA_REGIONS.map(r => [r.name, r.places]));
const K = Object.fromEntries(KJ_REGIONS.map(r => [r.name, r.places]));
const KZ = Object.fromEntries(KZ_REGIONS.map(r => [r.name, r.places]));
export const PLACE_GROUPS = {
  '乌萨斯': {
    capital: U['圣骏堡'],
    major: ['圣骏堡','切尔诺伯格','新城'],
    industrial: ['圣骏堡','切尔诺伯格','新城','泽尔格勒','布列斯克'],
    frontier: U['乌卡边境'],
    north: [...U['远北矿区'], ...U['苔原']],
    rural: U['乡野']
  },
  '维多利亚': {
    capital: V['伦蒂尼姆'],
    namedCities: VICTORIA_NAMED_CITIES,
    duchyPrefixes: VICTORIA_DUCHY_PREFIXES,
    tara: ['小丘郡', '纳斯尔纱'],
    rural: VICTORIA_DUCHY_PLACES.filter(p => p.endsWith('·乡下') || p.endsWith('·无名村庄'))
  },
  '谢拉格': {
    capital: K['图里卡姆'],
    major: KJ_REGIONS.filter(r => r.kind === 'family').flatMap(r => r.places),
    rural: K['山区']
  },
  '卡西米尔': {
    capital: KZ['卡瓦莱利亚基'],
    major: [...KZ['卡瓦莱利亚基'], ...KZ['茨沃涅克']],
    rural: KZ['乡下']
  }
};
