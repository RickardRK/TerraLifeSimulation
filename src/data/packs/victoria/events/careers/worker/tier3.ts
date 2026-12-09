import type { EventDef } from '../../../../../../types';
import { atCareerPlace } from '../../../../../core/cond';
import { victoriaEra } from '../../../../../world/victoria';

/* 维多利亚职业：工人 / vic_worker_t3（T3 工会干事；旧 events.ts 保留，不并入本文件） */

export const VIC_WORKER_TIER3: EventDef[] = [
  {
    id: 'vic_worker_t3', w: 6, pri: 1, once: true, after: ['E:vic_worker_t2'],
    cond: s => s.country === '维多利亚' && s.career === '工人' && s.careerTier >= 2 && s.has('vic_worker_t2') && s.age >= 26
      && atCareerPlace(s),
    text: s => {
      if ((victoriaEra(s) === 'crown' || victoriaEra(s) === 'interregnum')) return s.estate === '贵族'
        ? '公爵的管事要进厂查工钱账。厂主知道你是替家里来的，先把你叫进办公室，桌上放着一份名单——上次停工时签过名的人都在上面。'
        : '公爵的管事要进厂查工钱账，厂主先把你叫进办公室，桌上放着一份名单——上次停工时签过名的人都在上面。';
      const who = victoriaEra(s) === 'republic' ? '新议会的调查组' : '议会';
      if (s.estate === '贵族') return who + '要进厂查工钱账。厂主知道你是替家里来的，先把你叫进办公室，桌上放着一份名单——上次停工时签过名的人都在上面。';
      return who + '要进厂查工钱账，厂主先把你叫进办公室，桌上放着一份名单——上次停工时签过名的人都在上面。';
    },
    choices: [
      { t: '把名单交给来查的人，让厂里自己解释', r: s => { s.setCareerTier(Math.max(s.careerTier, 3)); s.add({ fame: 3, will: 2, wealth: -2 }); if (s.chance(0.3)) { s.add({ fame: -2 }); return '查账的人来了又走，带走几本册子。厂里没倒，只是新贴出来的招工单上，多了几个你以为不会再见到的名字。'; } return '查账的人把名单带走了。厂主后来在走廊里遇见你，什么也没说，只点了下头。'; } },
      { t: '把名单收起来，先跟厂主换一个不加班的季', r: s => { s.setCareerTier(Math.max(s.careerTier, 3)); s.add({ know: 2, wealth: 2, fame: -2 }); return '那一季真的没有加过夜班。签过名的人陆续拿回了工牌，只是有人问你：名单去哪儿了。'; } },
      { t: '站在厂门口，把名单上的名字一个一个念出来', r: s => { s.setCareerTier(Math.max(s.careerTier, 3)); s.add({ fame: 4, will: 1, vit: -2, wealth: -1 }); if (s.chance(0.25)) { s.add({ vit: -3 }); return '念到一半，护厂队从侧门出来。人群散得比你想的快，你被推在墙上，还是把最后一个名字念完了。'; } return '你把名字念完。念到最后一个时，厂门里面也有人跟着念。厂主在楼上把窗关上了。'; } }
    ]
  }
];
