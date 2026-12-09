import type { EventDef } from '../../../../../../types';
import { atCareerPlace } from '../../../../../core/cond';

/* 乌萨斯职业：矿工 / ursus_miner_t3（增量链，旧 events.ts 保留） */

export const URSUS_MINER_TIER3: EventDef[] = [
{
    id: 'ursus_miner_t3', w: 6, pri: 1, once: true,
    settlement: ['town', 'wild'],
    cond: s => s.country === '乌萨斯' && s.career === '矿工' && s.careerTier >= 2
      && s.age >= (s.has('career_favored') ? 24 : 26)
      && atCareerPlace(s)
      && s.fired.has('ursus_miner_t2'),
    text: s => (s.has('career_favored') ? '上面有人点了你的名字，你比同批人早一步。' : '') + '你成了工段长。矿场把一份事故报告推到你面前：死的人已经记进名单，名字后面空着一栏，等你的签字。矿务处的人说，签了就能继续开；不签，明天井口就会停。',
    choices: [
      { t: '签，但把缺的支架和超时写进附页', r: s => { s.setCareerTier(Math.max(s.careerTier, 3)); s.add({ know: 3, will: 3, fame: 2, wealth: -1 }); return '你签了字，也在附页上写清了支架和超时。报告被退回来两次，第三次收下了。'; } },
      { t: '不签，先停井口', r: s => { s.setCareerTier(Math.max(s.careerTier, 3)); s.add({ will: 4, fame: 2, wealth: -3 }); return '你把笔放下，让人封了井口。停工令来得很快，矿场的人看你的眼神却慢了下来。'; } },
      { t: '把报告交给工人们自己看', r: s => { s.setCareerTier(Math.max(s.careerTier, 3)); s.add({ fame: 3, will: 2, wealth: -1 }); if (s.risk(0.2)) { s.add({ vit: -3 }); return '你把报告念了一遍。有人当场砸了灯；后来矿务处来了人，秩序是压下去的。'; } return '你把报告念了一遍。没有人说话，但第二天班前会上，工头第一次把支架料单也钉在了木板上。'; } }
    ]
  }
];
