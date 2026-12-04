import type { CountryPack } from '../types';
import type { State } from '../../../types';
import { URSUS_BIRTH_PLACES, URSUS_DISTRICTS, MOBILE_PLACES, DISTRICTS_DAILY } from '../../ursus';
import { RANDOM_TAG_POOL } from '../../cityProfile';
import { COUNTRY_CAREER_POOLS } from '../../careerPools';
import { ARMIES } from '../../armies';

export const URSUS_PACK: CountryPack = {
  id: 'ursus',
  name: '乌萨斯',
  playable: true,
  eventPrefix: 'ursus_',
  careerIds: [...COUNTRY_CAREER_POOLS['乌萨斯']],
  timeline: { openness: 0.3, neighbors: ['萨米','卡西米尔','莱塔尼亚','炎'] },
  campaignIds: ['zerograd_joint','chernobog','zerograd','zerograd_taint','zerograd_mutation','katorga','chernobog_civil','tulin_camp','miner_camp','blade_camp','north_mine','bloodpeak','rebellion','peterheim','katorga_wall','uka_farm','capital_coup','new_ursus_order','hilda_march','coffin_lab','forward'],
  identity: {
    rollBirth: (rng, pick, opts) => {
      let district = pick(URSUS_BIRTH_PLACES);
      if (district === '切尔诺伯格' && (opts?.birthYear || 0) >= 1097) district = '新城';
      return { district };
    },
    forcedRace: (rng, estate) => estate === '贵族' && rng() > 0.08 ? '乌萨斯' : '',
    careerStartTier: (career, estate) => career === '军人' && estate === '贵族' ? 1 : 0,
    birthTags: (rng, district) => ['某座移动城市','无名小镇'].includes(district)
      ? [RANDOM_TAG_POOL[Math.floor(rng() * RANDOM_TAG_POOL.length)]]
      : []
  },
  history: {
    normalizePlace: (s, phase) => {
      if (phase === 'early') {
        if (s.alive && !s.campaign && s.place === '泽尔格勒' && s.year < 1101 &&
            !s.has('zerograd') && !s.has('tulin') && !['图林追随者','整合运动'].includes(s.career)) {
          s.place = '乡下';
        }
        return;
      }
      if (phase === 'late') {
        if (s.alive && !s.campaign && s.place === '切尔诺伯格' &&
            (s.year > 1097 || (s.year === 1097 && s.month >= 2))) {
          s.place = '新城';
          s.settlement = 'town';
          if (!s.has('moved_chernobog')) {
            s.flag('moved_chernobog');
            s.logYear('切尔诺伯格已经不能住人。你搬到了旧城旁的新城。', 'milestone');
          }
        }
        if (s.place === '泽尔格勒' && (s.year >= 1103 || (s.year === 1102 && s.month >= 2))) s.place = '乡下';
      }
      if (phase === 'year' && s.place === '泽尔格勒' && (s.year >= 1103 || (s.year === 1102 && s.month >= 2))) s.place = '乡下';
    },
    yearWar: (s) => {
      if (s.alive && s.career === '军人' && s.year >= 1094 && s.year <= 1103) {
        const p = 0.02 + (s.year >= 1101 ? 0.03 : 0) + (s.stats.vit < 30 ? 0.02 : 0);
        if (s.chance(p)) return '阵亡于乌萨斯的战事';
      }
      return null;
    },
    assignArmy: (s) => {
      if (s.career === '军人' && !s.army && s.age >= 21) {
        const alive = ARMIES.filter(a => !a.until || s.year <= a.until);
        const a = alive[Math.floor(s.rng() * alive.length)];
        return { army: a.id, log: '军务处把你分到了' + a.id + '。' + a.desc };
      }
      return null;
    }
  },
  geography: {
    regions: [{ name: '乌萨斯', kind: 'other', places: URSUS_DISTRICTS }],
    placesAt: (year) => URSUS_DISTRICTS.filter(d => {
      if (d === '新城') return year >= 1097;
      if (d === '切尔诺伯格') return year <= 1096;
      if (d === '泽尔格勒') return year >= 1101 && year <= 1102;
      return true;
    }),
    isMobile: (place) => MOBILE_PLACES.includes(place),
    ownsPlace: (place) => URSUS_DISTRICTS.includes(place),
    foreignOwnsPlace: (place) => ['圣骏堡','切尔诺伯格','泽尔格勒','布列斯克','远北矿区','苔原','乌卡边境'].includes(place),
    dailyLines: (s) => {
      if (s.place === '泽尔格勒' && (s.year >= 1103 || (s.year === 1102 && s.month >= 2))) return ['石墙塌了一半，剩下的部分还在发烫。', '城里没有人，只有没关掉的机器在响。'];
      if (s.place === '切尔诺伯格' && s.year >= 1097) return ['废墟里没什么活物，除了人。', '风把灰吹进屋里，早上要扫一遍。'];
      if (s.place && DISTRICTS_DAILY[s.place]) return [...DISTRICTS_DAILY[s.place]];
      return [];
    },
    initialSettlement: (place) => MOBILE_PLACES.includes(place) ? 'mobile' : (place === '苔原' || !place ? 'wild' : 'town'),
    settlementOf: (place, s?: State) => {
      if (MOBILE_PLACES.includes(place) || place === '某座移动城市' || s?.settlement === 'mobile') return 'mobile';
      if (['苔原','远北矿区','乌卡边境','乡下','无名村庄'].includes(place)) return 'wild';
      if (!place) return 'wild';
      return 'town';
    }
  }
};
