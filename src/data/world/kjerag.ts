/* 谢拉格身份与地理：三大家族为主，非家族/山民为辅。
   canon：图里卡姆是最大城市与对外关口（实质首都），希瓦艾什/佩尔罗契/布朗陶三族领地，
   圣山/蔓珠院是宗教中心，不是第四家族领地。 */
export type KjeragFamily = '希瓦艾什' | '佩尔罗契' | '布朗陶' | '山民' | '';

export interface KjeragRegion {
  name: string;
  kind: 'capital' | 'family' | 'mountain';
  family?: KjeragFamily;
  places: string[];
  /** 出生/定居点（排除圣山、蔓珠院这类非居住地） */
  birthPlaces?: string[];
  desc: string;
}

export const KJ_FAMILIES: { key: KjeragFamily; name: string; desc: string }[] = [
  { key: '希瓦艾什', name: '希瓦艾什家', desc: '铁路、工厂与图里卡姆。恩希欧迪斯把谢拉格往外面推。' },
  { key: '佩尔罗契', name: '佩尔罗契家', desc: '北部的平原、溪地与大半湖区，三族中面积最大；旧军与圣山护卫也归他们。' },
  { key: '布朗陶', name: '布朗陶家', desc: '西部林地与毛皮是底子，货栈和账本是手段。菈塔托丝知道每一车货从哪来。' },
  { key: '山民', name: '山民', desc: '雪线以上的猎人、向导和在三族以外的人。' }
];

export const KJ_REGIONS: KjeragRegion[] = [
  { name: '图里卡姆', kind: 'capital', places: ['图里卡姆', '图里卡姆工业区', '图里卡姆关口'], birthPlaces: ['图里卡姆', '图里卡姆工业区', '图里卡姆关口'], desc: '谢拉格最大的城市、唯一对外关口与喀兰贸易总部；地处希瓦艾什领地东南部，三族都在这里有铺面。' },
  { name: '希瓦艾什领地', kind: 'family', family: '希瓦艾什', places: ['谷地', '矿区', '银心湖', '布里格关口'], birthPlaces: ['谷地', '矿区', '银心湖'], desc: '东南部的谷地与矿区，铁路与工厂最密；谷地和矿区的统辖权是 1097 年议会的焦点。' },
  { name: '佩尔罗契领地', kind: 'family', family: '佩尔罗契', places: ['佩尔罗契山麓', '佩尔罗契平原', '溪地', '佩尔罗契湖区', '圣山', '蔓珠院', '弗根山', '三号站台'], birthPlaces: ['佩尔罗契山麓', '佩尔罗契平原', '溪地', '佩尔罗契湖区', '弗根山'], desc: '北部的平原、溪地与大半湖区，三族中面积最大；圣山与蔓珠院在此，佩尔罗契家提供护卫。' },
  { name: '布朗陶领地', kind: 'family', family: '布朗陶', places: ['布朗陶林地', '布朗陶货栈', '科林斯镇', '布朗陶湖畔'], birthPlaces: ['布朗陶林地', '布朗陶货栈', '科林斯镇', '布朗陶湖畔'], desc: '西部林地与毛皮是底子，货栈和账本是手段；货从这儿进，账也从这儿过。' },
  { name: '山区', kind: 'mountain', places: ['雪线猎村', '猎场', '无名村庄', '无名小镇'], desc: '雪线以上。山民、猎人和传说中的山雪鬼都在这片山里。' }
];

export const KJ_REGION_NAMES = KJ_REGIONS.map(r => r.name);
export const KJ_ALL_PLACES = [...new Set(KJ_REGIONS.flatMap(r => r.places))];
export const KJ_PLACE_REGION: Record<string, string> = Object.fromEntries(
  KJ_REGIONS.flatMap(r => r.places.map(p => [p, r.name] as [string, string]))
);

/* 贵族换职业时的地点约束：自家领地、公共城/山区、圣山蔓珠院可用；其他家族领地不行。 */
export function nobleCareerPlaceAllowed(family: string, place: string): boolean {
  if (!['希瓦艾什', '佩尔罗契', '布朗陶'].includes(family)) return true;
  if (place === family + '领地') return true;
  if (KJ_SACRED_PLACES.includes(place)) return true;
  if (['图里卡姆', '图里卡姆工业区', '图里卡姆关口', '三号站台', '山区', '雪线猎村', '猎场', '无名村庄', '无名小镇', '乡下', '猎场'].includes(place)) return true;
  const region = KJ_PLACE_REGION[place];
  return !region || region === family + '领地';
}
/** 区域名也可作为地点；查询时把区域名映射回自身。 */
export function kjRegionOf(place: string): string {
  if (KJ_PLACE_REGION[place]) return KJ_PLACE_REGION[place];
  if (KJ_REGION_NAMES.includes(place)) return place;
  return '';
}

export const KJ_PLACE_SETTLEMENT: Record<string, 'town' | 'wild'> = {
  '图里卡姆': 'town', '图里卡姆工业区': 'town', '图里卡姆关口': 'town', '三号站台': 'town',
  '谷地': 'wild', '矿区': 'wild', '银心湖': 'wild',
  '佩尔罗契山麓': 'wild', '佩尔罗契平原': 'wild', '溪地': 'wild', '佩尔罗契湖区': 'wild', '弗根山': 'wild',
  '圣山': 'wild', '蔓珠院': 'wild',
  '布朗陶林地': 'wild', '布朗陶货栈': 'town', '布里格关口': 'town', '科林斯镇': 'town', '布朗陶湖畔': 'wild',
  '雪线猎村': 'wild', '猎场': 'wild', '无名村庄': 'wild', '无名小镇': 'town'
};

/** 圣山/蔓珠院是宗教圣地，不作为出生点或普通迁移目的地。 */
export const KJ_SACRED_PLACES = ['圣山', '蔓珠院'];
export const KJ_MIGRATION_PLACES = [...new Set([
  ...KJ_REGION_NAMES,
  ...KJ_ALL_PLACES.filter(p => !KJ_SACRED_PLACES.includes(p))
])];

export interface KjeragIdentity {
  family: KjeragFamily;
  estate: '贵族' | '平民' | '贫民';
  wealthLevel: number;
  district: string;
  place: string;
}

/* 三大家族 70%，山民 30%。
   家族出身不等于贵族：依附民/佃户/工匠占多数，嫡系旁支才是贵族。
   出生点只取居住地，圣山/蔓珠院由事件进入，不作为随机出生地。 */
export function rollKjeragIdentity(rng: () => number, pick: <T>(a: T[]) => T): KjeragIdentity {
  const roll = rng();
  let family: KjeragFamily;
  if (roll < 0.24) family = '希瓦艾什';
  else if (roll < 0.47) family = '佩尔罗契';
  else if (roll < 0.70) family = '布朗陶';
  else family = '山民';

  if (family === '山民') {
    const r = KJ_REGIONS.find(x => x.kind === 'mountain')!;
    return { family, estate: '平民', wealthLevel: 0 + Math.floor(rng() * 3), district: r.name, place: pick(r.birthPlaces || r.places) };
  }

  const home = KJ_REGIONS.find(r => r.family === family)!;
  const capital = KJ_REGIONS.find(r => r.kind === 'capital')!;
  const r = rng() < 0.25 ? capital : home;
  const tier = rng();
  let estate: KjeragIdentity['estate'];
  let wealthLevel: number;
  if (tier < 0.12) {
    estate = '贵族';
    wealthLevel = 5 + Math.floor(rng() * 4);
  } else if (tier < 0.85) {
    estate = '平民';
    wealthLevel = 1 + Math.floor(rng() * 3);
  } else {
    estate = '贫民';
    wealthLevel = 0;
  }
  return { family, estate, wealthLevel, district: r.name, place: pick(r.birthPlaces || r.places) };
}

export function kjeragFamilyLabel(family: string): string {
  return family ? (family === '山民' ? '山民' : family + '家') : '山民';
}
