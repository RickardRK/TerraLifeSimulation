/* 卡西米尔地理：首都/大骑士领与商业城，乡村按通用聚落处理。 */
export interface KzRegion { name: string; kind: 'capital' | 'other'; places: string[]; desc?: string; }
export const KZ_REGIONS: KzRegion[] = [
  { name: '卡瓦莱利亚基', kind: 'capital', places: ['卡瓦莱利亚基', '联合城'], desc: '大骑士领。竞技场、赞助商和监正会都在这里；赛期三座联合城并进来。' },
  { name: '茨沃涅克', kind: 'other', places: ['茨沃涅克'], desc: '工业与商业的城，骑士卡在这里比在竞技场里流通得更快。' },
  { name: '滴水村', kind: 'other', places: ['滴水村'], desc: '乡下村子。田不多，年轻人都往城里去。' },
  { name: '乡下', kind: 'other', places: ['乡下', '无名村庄', '无名小镇', '某座移动城市'], desc: '骑士领之外的乡野与移动城镇。' }
];
export const KZ_REGION_NAMES = KZ_REGIONS.map(r => r.name);
export const KZ_UNION_PLACES = ['联合城'];
export const KZ_UNION_YEARS = [1091,1094,1097,1100,1103];
export function kzUnionYear(year: number): boolean { return KZ_UNION_YEARS.includes(year); }
export function kzUnionActive(s: {year:number; month:number}): boolean { return kzUnionYear(s.year) && s.month >= 6; }
export const KZ_ALL_PLACES = [...new Set(KZ_REGIONS.flatMap(r => r.places))];
export const KZ_MIGRATION_PLACES = KZ_ALL_PLACES.filter(p => p !== '某座移动城市');
export const KZ_PLACE_REGION: Record<string, string> = {};
for (const r of KZ_REGIONS) for (const p of r.places) KZ_PLACE_REGION[p] = r.name;
export function kzRegionOf(place: string): string { return KZ_PLACE_REGION[place] || ''; }
export function kzSettlementOf(place: string): 'town' | 'wild' | 'mobile' | undefined {
  if (place === '某座移动城市' || place === '联合城') return 'mobile';
  if (['乡下', '无名村庄', '滴水村'].includes(place)) return 'wild';
  if (['卡瓦莱利亚基', '茨沃涅克', '无名小镇'].includes(place)) return 'town';
  return undefined;
}
