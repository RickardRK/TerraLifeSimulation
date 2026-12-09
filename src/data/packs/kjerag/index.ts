import { KJ_REGIONS, KJ_ALL_PLACES, KJ_REGION_NAMES, KJ_MIGRATION_PLACES, KJ_PLACE_SETTLEMENT, rollKjeragIdentity } from '../../world/kjerag';
import type { CountryPack } from '../types';

export const KJERAG_PACK: CountryPack = {
  id: 'kjerag',
  name: '谢拉格',
  playable: true,
  eventPrefix: 'kjerag_',
  identity: {
    rollBirth: (rng, pick) => rollKjeragIdentity(rng, pick),
    /* 谢拉格贵族从家族安排入职时高一级：只给 tier1，不做 T2，避免跳过 T1 的 after 链。 */
    careerStartTier: (career, estate) => estate === '贵族' && ['牧民','猎人','工人','商人','修士','卫士','公司职员'].includes(career) ? 1 : 0
  },
  geography: {
    regions: KJ_REGIONS.map(r => ({ name: r.name, kind: r.kind, family: r.family, places: r.places, desc: r.desc })),
    ownsPlace: (place) => [...KJ_REGION_NAMES, ...KJ_ALL_PLACES].includes(place),
    exilePlace: '无名村庄',
    placesAt: () => [...new Set([...KJ_REGION_NAMES, ...KJ_ALL_PLACES])],
    migrationPlaces: () => [...KJ_MIGRATION_PLACES],
    initialSettlement: (place) => KJ_PLACE_SETTLEMENT[place] || 'wild',
    settlementOf: (place) =>
      KJ_PLACE_SETTLEMENT[place] ||
      (KJ_REGION_NAMES.includes(place) ? (place === '图里卡姆' ? 'town' : 'wild') : undefined),
    dailyLines: (s) => s.settlement === 'wild' ? [
      '风从雪线那边刮过来，带着碎冰，打在脸上像细针。',
      '雪把路盖住了，没人知道下面踩的是石头还是空洞。',
      '山里的夜长，火堆边的人说话都压得很低。'
    ] : []
  },
  careerIds: ['牧民','猎人','工人','商人','修士','卫士','公司职员'],
  siteBoundCareers: ['商人','公司职员','卫士'],
  timeline: {
    openness: 0.2,
    neighbors: ['维多利亚','哥伦比亚','卡西米尔','莱塔尼亚'],
    infoHush: { untilYear: 1100, perYear: 1, normalPerYear: 2, text: [
      '山口的商队带来消息：山外又出了些事，商队说得不细。',
      '商队从山口回来，只说外面在换旗，别的没敢多讲。',
      '山外来的货迟了半个月。押货的人说，路上在查证件。',
      '图里卡姆的货栈传了几句山外的话，没人能说全。',
      '山口的雪化得比往年早。商队说，山外的事也化开了。'
    ] }
  },
  campaignIds: ['kjerag_assembly', 'kjerag_silverlake', 'kjerag_catastrophe'],
  eventAllowed: (e, s) => {
    /* 谢拉格没有可移动城市；通用天灾事件一律不刷，本地只保留雪崩。 */
    if (e.disaster) return false;
    /* 通用职业日常带乌萨斯工头/黑货口吻，谢拉格用本地职业线替换。 */
    if (e.id === 'career_shift' || e.id === 'career_deal') return false;
    /* 谢拉格没有巡街市井/公开药摊，通用集市骗子不进本地池 */
    if (e.id === 'market_shark') return false;
    return true;
  }
};
