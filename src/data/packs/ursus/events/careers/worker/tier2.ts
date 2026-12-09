import type { EventDef } from '../../../../../../types';
import { atCareerPlace } from '../../../../../core/cond';

/* 乌萨斯职业链：工人（增量链，旧 events 不动） */

export const URSUS_WORKER_TIER2: EventDef[] = [
  {
    id: 'ursus_worker_t2', w: 7, pri: 1, once: true,
    settlement: ['town'],
    cond: s => s.country === '乌萨斯' && s.career === '工人' && s.careerTier >= 1
      && s.age >= (s.has('career_favored') ? 19 : 20)
      && atCareerPlace(s)
      && s.fired.has('ursus_worker_t1'),
    text: s => (s.has('career_favored') ? '上面有人点了你的名字，你比同批人早一步。' : '') + '你被提去带一条生产线。上面的军需单子压在桌上，机器的防护罩却还是旧的；工头说，先赶完这批，防护罩下个月再换。',
    choices: [
      { t: '先停机换防护罩', r: s => { s.setCareerTier(Math.max(s.careerTier, 2)); s.add({ will: 3, know: 2, wealth: -1 }); return '你停了机。军需单子误了一天，但那天没人的手被卷进去；换下来的旧罩子上有一道裂。'; } },
      { t: '先赶单子，让班组多盯着点', r: s => { s.setCareerTier(Math.max(s.careerTier, 2)); s.add({ wealth: 3, fame: 1, vit: -1 }); if (s.risk(0.25)) { s.add({ vit: -4 }); return '单子赶完了。收工前，一个临时工的手被卷了一下；上面把事故记成了他自己没站对位置。'; } return '单子赶完了。工头在上头面前提了你的名字，班组里却没人接你的话。'; } },
      { t: '把军需单和旧防护罩一起报上去', r: s => { s.setCareerTier(Math.max(s.careerTier, 2)); s.add({ know: 3, will: 2, fame: 1 }); return '你把单子和旧罩子一起送到厂部。第三天，新罩子到了；军需单子也按时交了。'; } }
    ]
  }
];
