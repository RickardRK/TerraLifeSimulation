import type { EventDef } from '../../../../../../types';
import { atCareerPlace } from '../../../../../core/cond';

/* 乌萨斯职业链：工人（增量链，旧 events 不动） */

export const URSUS_WORKER_TIER3: EventDef[] = [
  {
    id: 'ursus_worker_t3', w: 6, pri: 1, once: true,
    settlement: ['town'],
    cond: s => s.country === '乌萨斯' && s.career === '工人' && s.careerTier >= 2
      && s.age >= (s.has('career_favored') ? 24 : 26)
      && atCareerPlace(s)
      && s.fired.has('ursus_worker_t2'),
    text: s => (s.has('career_favored') ? '上面有人点了你的名字，你比同批人早一步。' : '') + '你成了车间主管。厂部把一张新的军需单压下来，工期比上一次短三成；车间里的机器还是那几台，老工人也还是那几个。',
    choices: [
      { t: '按实际产能接单，把工期顶回去', r: s => { s.setCareerTier(Math.max(s.careerTier, 3)); s.add({ know: 4, will: 3, fame: 2, wealth: -1 }); return '你把车间的实际产能列成表送上去。厂部没有全认，但工期松了十天；那十天里，机器没有再连轴转。'; } },
      { t: '接单，把夜班和临时工都加上', r: s => { s.setCareerTier(Math.max(s.careerTier, 3)); s.add({ wealth: 4, fame: 2, will: -2 }); if (s.risk(0.3)) { s.add({ vit: -4 }); return '单子交了。交货那天，车间里倒下了两个人；厂部把这一笔记成了“个人体质问题”。'; } return '单子交了。厂部给你记了一功，车间里的人却在背后叫你“新工头”。'; } },
      { t: '把工期和工钱一起报给厂部', r: s => { s.setCareerTier(Math.max(s.careerTier, 3)); s.add({ will: 3, know: 2, fame: 1 }); return '你把工期和加班工钱一起报上去。厂部拖了半个月才回，工钱补了一半，工期没有改。'; } }
    ]
  }
];
