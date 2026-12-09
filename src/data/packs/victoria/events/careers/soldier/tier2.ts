import type { EventDef } from '../../../../../../types';
import { atCareerPlace } from '../../../../../core/cond';
import { victoriaEra } from '../../../../../world/victoria';

/* 维多利亚职业：军人 / vic_soldier_t2（T2 上士；旧 events.ts 保留，不并入本文件） */

export const VIC_SOLDIER_TIER2: EventDef[] = [
  {
    id: 'vic_soldier_t2', w: 7, pri: 1, once: true, after: ['E:vic_soldier_t1'],
    cond: s => s.country === '维多利亚' && s.career === '军人' && s.careerTier >= 1 && s.age >= 20
      && atCareerPlace(s),
    text: s => {
      const era = victoriaEra(s);
      const force = era === 'crown' ? '王军' : era === 'interregnum' ? '公爵军' : era === 'war' ? '城防军' : '新军';
      return s.estate === '贵族'
        ? '家里跟' + force + '的营里打过招呼，你领了一个班。领界上的哨卡要查一队逃难的人，他们说是从塔拉过来的，证件在路上被雨泡烂了。营里的命令是：没有证件的一律扣下。'
        : '你在' + force + '带一个班。领界上的哨卡要查一队逃难的人，他们说是从塔拉过来的，证件在路上被雨泡烂了。营里的命令是：没有证件的一律扣下。';
    },
    choices: [
      { t: '按命令扣下', r: s => { s.flag('vic_soldier_t2'); s.setCareerTier(Math.max(s.careerTier, 2)); s.add({ will: 2, fame: 1, vit: 1 }); if (s.chance(0.2)) { s.add({ will: -1 }); return '人扣下了，关在旧仓房里。夜里有人哭，哨兵换了两班，没有一个人去问为什么。'; } return '人扣下了。第二天文书来登记，一家一家写名字，写到天黑才写完。'; } },
      { t: '把一家老小放过去，名字不记', r: s => { s.flag('vic_soldier_t2'); s.setCareerTier(Math.max(s.careerTier, 2)); s.add({ fame: 2, will: 3 }); if (s.chance(0.3)) { s.add({ fame: -2, wealth: -1 }); return '有人看见了，报了上去。你被罚了半年的饷，班里的人没有问，只是换哨时多站你半步。'; } return '你把他们放过了哨卡。那个当爹的回头朝你点了一下，就带着人走进雨里。'; } },
      { t: '不放，把口粮分给他们，等上面的人来', r: s => { s.flag('vic_soldier_t2'); s.setCareerTier(Math.max(s.careerTier, 2)); s.add({ will: 2, know: 1, fame: 1, wealth: -1 }); if (s.chance(0.2)) { s.add({ vit: -2 }); return '上面三天没来人。第四天营官亲自到了，把人带走，也把你关了一天禁闭。'; } return '上面来人了，登记完把人收进了城外的棚子。你的口粮分出去一半，那个冬天你瘦了一圈。'; } }
    ]
  }
];
