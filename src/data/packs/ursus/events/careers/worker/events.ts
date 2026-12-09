import { atCareerPlace } from "../../../../../core/cond";
import type { EventDef } from '../../../../../../types';
import { atPlace, inYears } from '../../../../../core/cond';

/* 乌萨斯职业生活：工人（非晋升，不动 tier/after） */

export const URSUS_WORKER_EVENTS: EventDef[] = [
  {
    id: 'ursus_worker_shift_injury', w: 6, once: true, pri: 1,
    settlement: ['town'],
    cond: s => s.country === '乌萨斯' && s.career === '工人' && s.age >= 18
      && inYears(1090, 1103)(s)
      && atCareerPlace(s),
    text: s => '夜班换轴，谢尔盖的手被卷进了皮带。工头让人把他抬到门口，说先别报厂部，等这班干完再讲。',
    choices: [
      { t: '先停机，把谢尔盖送去诊所', r: s => { s.add({ will: 3, fame: 2, wealth: -1 }); return '你停了机，把人背到诊所。手保住了，这班的工钱扣了；第二天，工头看你的眼神很冷。'; } },
      { t: '按工头说的，先干完这班', r: s => { s.add({ wealth: 2, will: -2, fame: -1 }); return '你们干完了这班。谢尔盖的手后来没接好，厂里给他记了“操作失误”。'; } },
      { t: '把事故写在交接本上，交给下一班', r: s => { s.add({ know: 3, fame: 1, will: 1 }); return '你把事故写进交接本。下一班的人看见后停了机；工头撕了那页，但诊所还是来了人。'; } }
    ]
  },
  {
    id: 'ursus_worker_wage_1102', w: 6, once: true, pri: 1, lateOnly: true,
    settlement: ['town'],
    cond: s => s.country === '乌萨斯' && s.career === '工人' && s.age >= 18
      && inYears(1102, 1103)(s)
      && atCareerPlace(s),
    text: s => '新乌萨斯成立后，厂子接了第一批重建订单。厂部说订单款要等新政府批，工钱先发一半；车间里的人已经两个月没领全。',
    choices: [
      { t: '先干，等订单款下来', r: s => { s.add({ wealth: 2, will: 1, know: 1 }); return '你们接着干。订单款下来时已经入冬，补发的工钱只够买煤。'; } },
      { t: '和车间的人一起找厂部要说法', r: s => { s.add({ fame: 3, will: 2, wealth: -1 }); if (s.risk(0.2)) { s.add({ vit: -2 }); return '你们堵在厂部门口。厂部叫了警卫，钱没要到，先挨了一顿推搡。'; } return '你们去了厂部。厂部先结了一半，剩下的写了张欠条，盖了工会的章。'; } },
      { t: '把订单和工钱记下来，寄给公民大会', r: s => { s.add({ know: 3, fame: 2, will: 1 }); return '你把订单号、工钱和欠条抄了一份寄出去。半个月后，厂部被查了一次账。'; } }
    ]
  }
];
