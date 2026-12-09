import type { EventDef } from '../../../../../../types';
import { atCareerPlace } from '../../../../../core/cond';

/* 乌萨斯职业链：军人（增量链，旧 events 不动） */

export const URSUS_SOLDIER_TIER2: EventDef[] = [
  {
    id: 'ursus_soldier_t2', w: 7, pri: 1, once: true,
    settlement: ['town', 'wild'],
    cond: s => s.country === '乌萨斯' && s.career === '军人' && s.careerTier >= 1
      && s.age >= (s.has('career_favored') ? 19 : 20)
      && atCareerPlace(s)
      && s.fired.has('ursus_soldier_t1'),
    text: s => (s.has('career_favored') ? '上面有人点了你的名字，你比同批人早一步。' : '') + '你被提为班里的老兵。夜里巡逻，新兵踩断了冰面；前面是命令要求守住的路，后面是掉进河里的新兵。',
    choices: [
      { t: '先救人，再回去补巡逻', r: s => { s.setCareerTier(Math.max(s.careerTier, 2)); s.add({ will: 3, fame: 2, vit: -2 }); return '你把新兵拖了上来，巡逻缺了一段。上面记了你一笔，班里的人却开始跟着你走。'; } },
      { t: '按命令守路，让别人去救', r: s => { s.setCareerTier(Math.max(s.careerTier, 2)); s.add({ know: 2, will: -1, vit: 1 }); return '你守住了路。新兵被后面的人捞了上来，但从那天起，他不再叫你老兵。'; } },
      { t: '带全班一起下水找人', r: s => { s.setCareerTier(Math.max(s.careerTier, 2)); s.add({ fame: 3, will: 2, vit: -3 }); if (s.risk(0.25)) { s.add({ vit: -4 }); return '全班下了水。人找到了，你也冻坏了半条腿；巡逻的事，上面没有再提。'; } return '全班下了水。人找到了，巡逻也补上了；上面没有表扬，也没有追究。'; } }
    ]
  }
];
