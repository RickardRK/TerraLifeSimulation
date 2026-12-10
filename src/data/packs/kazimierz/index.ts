import { KZ_REGIONS, KZ_ALL_PLACES, KZ_REGION_NAMES, KZ_MIGRATION_PLACES, kzSettlementOf, KZ_UNION_PLACES, kzUnionYear } from '../../world/kazimierz';
import type { CountryPack } from '../types';

export const KAZIMIERZ_PACK: CountryPack = {
  id: 'kazimierz',
  name: '卡西米尔',
  playable: true,
  eventPrefix: 'kazimierz_',
  identity: {
    rollBirth: (rng, pick) => {
      const r = rng();
      const place = r < 0.45 ? '卡瓦莱利亚基' : r < 0.7 ? '茨沃涅克' : r < 0.86 ? '滴水村' : pick(['乡下','无名村庄','无名小镇']);
      const e = rng();
      const estate = e < 0.12 ? '贵族' : e < 0.25 ? '贫民' : '平民';
      return { district: place, place, estate, wealthLevel: estate === '贵族' ? 4 + Math.floor(rng() * 3) : Math.floor(rng() * 3) };
    }
  },
  geography: {
    regions: KZ_REGIONS.map(r => ({ name: r.name, kind: r.kind, places: r.places, desc: r.desc })),
    ownsPlace: (place) => [...KZ_REGION_NAMES, ...KZ_ALL_PLACES].includes(place),
    exilePlace: '滴水村',
    placesAt: (year) => [...new Set([...KZ_REGION_NAMES, ...KZ_ALL_PLACES])].filter(p => p !== '联合城' || kzUnionYear(year)),
    migrationPlaces: () => KZ_MIGRATION_PLACES.filter(p => !KZ_UNION_PLACES.includes(p)),
    initialSettlement: (place) => kzSettlementOf(place) || 'town',
    settlementOf: (place) => kzSettlementOf(place),
    dailyLines: (s) => s.settlement === 'wild' ? [
      '田埂上有人在练步，木剑敲在石头上，声音传得很远。',
      '村口的告示换了一张，上面写着哪家骑士领又加了税。',
      '风从骑士领的方向吹过来，带着尘土和一点铁锈味。'
    ] : []
  },
  careerIds: ['骑士','军人','公司职员','竞技经纪','农人','记者'],
  siteBoundCareers: ['公司职员','竞技经纪','农人','记者','骑士','军人','发言人'],
  campaignIds: [],
  timeline: {
    openness: 0.4,
    neighbors: ['乌萨斯','维多利亚','谢拉格','莱塔尼亚','哥伦比亚']
  },
  eventAllowed: (e, s) => {
    if (e.id === 'career_shift' || e.id === 'career_deal') return false;
    return true;
  }
};
