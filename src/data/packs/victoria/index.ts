import type { CountryPack } from '../types';
import { COUNTRIES } from '../../core/countries';
import { RANDOM_TAG_POOL } from '../../world/cityProfile';
import { COUNTRY_CAREER_POOLS } from '../../career/careerPools';
import { VICTORIA_PLACES, VICTORIA_ALL_PLACES, VICTORIA_DAILY, regionOf } from '../../world/victoria';

const DUCHY_BIAS: Record<string, number> = {
  '开斯特': 1, '卡文迪许': 1, '坎伯兰': 1,
  '高多汀': 0, '温德米尔': 0, '威灵顿': 0, '斯塔福德': 0,
  '乡下': -1, '无名村庄': -1, '无名小镇': 0, '某座移动城市': 0
};

export const VICTORIA_PACK: CountryPack = {
  id: 'victoria',
  name: '维多利亚',
  playable: true,
  eventPrefix: 'vic_',
  careerIds: [...COUNTRY_CAREER_POOLS['维多利亚']],
  timeline: { openness: 0.65, neighbors: ['谢拉格','莱塔尼亚'] },
  campaignIds: ['small_hill','small_hill_siege','reunion_londinium_camp','small_hill_deep','royal_tomb','ghost_hat','steam_knight','parliament_vote','londinium_joint','steam_armor','londinium_after','tara_rise','karatown','tara_home','tara_coup','deep_pool_camp','sarkaz_retreat','londinium_1099'],
  identity: {
    rollBirth: (rng, pick, opts) => {
      /* 保留旧行为：有外部 place 时先落到“乡下”，随后由 createLife 覆盖；
         没有 place 才抽 VICTORIA_PLACES。 */
      if (opts?.place) return { district: '乡下' };
      return { district: VICTORIA_PLACES[Math.floor(rng() * VICTORIA_PLACES.length)] };
    },
    birthTags: (rng, district) => (district === '某座移动城市' || district.endsWith('·某座移动城市') || district.endsWith('·无名小镇'))
      ? [RANDOM_TAG_POOL[Math.floor(rng() * RANDOM_TAG_POOL.length)]]
      : []
  },
  /* 纳斯尔纱是塔拉首府：全国政治/公爵/伦蒂尼姆事件不在这里刷，保留塔拉、深池和通用日常事件。 */
  eventAllowed: (e, s) => {
    if (s.place !== '纳斯尔纱') return true;
    const src = e.id + ' ' + e.cond.toString() + ' ' + (typeof e.text === 'function' ? e.text.toString() : String(e.text || ''));
    const local = /纳斯尔纱|塔拉|深池|还火|守灵|夏末节/.test(src);
    if (local) return true;
    const national = /伦蒂尼姆|公爵|议会|王庭|高多汀|开斯特|温德米尔|威灵顿|斯塔福德|卡文迪许|坎伯兰|首善|中央/.test(src);
    return !national;
  },
  history: {
    monthlyWar: (s) => {
      if (s.alive && s.career === '军人' && s.year === 1098 && s.month >= 7 && s.month <= 10) {
        const p = 0.04 + (s.stats.vit < 30 ? 0.02 : 0);
        if (s.chance(p)) return '阵亡于维多利亚的战事';
      }
      return null;
    },
    assignArmy: (s) => {
      if (s.career === '军人' && !s.army && s.age >= 21) {
        return { army: '城防军', log: '城防军的册子把你补了进去。你没有选公爵，先守着这座城。' };
      }
      return null;
    }
  },
  geography: {
    regions: [{ name: '维多利亚', kind: 'other', places: COUNTRIES['维多利亚'].places || [] }],
    placesAt: () => [...VICTORIA_ALL_PLACES],
    migrationPlaces: () => [...VICTORIA_ALL_PLACES],
    initialSettlement: (place) => (place === '某座移动城市' || place.endsWith('·某座移动城市')) ? 'mobile' : (['乡下','无名村庄'].includes(place) || place.endsWith('·乡下') || place.endsWith('·无名村庄') ? 'wild' : 'town'),
    settlementOf: (place) => (place === '某座移动城市' || place.endsWith('·某座移动城市')) ? 'mobile' : (['乡下','无名村庄'].includes(place) ? 'wild' : 'town'),
    wealthBias: (district) => DUCHY_BIAS[district] || 0,
    isMobile: () => true,
    ownsPlace: (place) => !!place && (place.includes('·') || (COUNTRIES['维多利亚'].places || []).includes(place)),
    foreignOwnsPlace: (place) => !!place && place.includes('·'),
    dailyLines: (s) => {
      if (!s.place) return [];
      const region = regionOf(s.place);
      return VICTORIA_DAILY[region] ? [...VICTORIA_DAILY[region]] : [];
    }
  }
};
