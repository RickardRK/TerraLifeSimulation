import { atCareerPlace } from "../../../../../core/cond";
import type { EventDef } from '../../../../../../types';
import { atPlace, inYears } from '../../../../../core/cond';

/* 谢拉格职业生活：商人（非晋升，不动 tier/after） */

export const MERCHANT_EVENTS: EventDef[] = [
  {
    id: 'kjerag_merchant_pass_toll', w: 6, once: true, pri: 1,
    settlement: ['town', 'wild'],
    cond: s => s.country === '谢拉格' && s.career === '商人' && s.age >= 18
      && inYears(1092, 1103)(s)
      && atCareerPlace(s),
    text: s => '山口新设了一道卡，收的是「修路捐」。旧例里商队只交三族的份子，现在卡上的人说，那是旧账，新账按车算。',
    choices: [
      { t: '按车交，先把货送过去', r: s => { s.add({ wealth: 2, will: 1, fame: -1 }); return '你交了钱。货当天就过了卡，账上多出一笔「重建捐」，没有人给你收据。'; } },
      { t: '拿旧例和卡上的人争', r: s => { s.add({ will: 3, fame: 2, wealth: -1 }); if (s.risk(0.2)) { s.add({ wealth: -2 }); return '你争到天黑也没争出结果，货在卡上多压了两天，最后照交。'; } return '你把旧例一条条念出来。卡上的人没有全认，但少收了你一车。'; } },
      { t: '绕旧道走，避开新卡', r: s => { s.add({ fars: 3, wealth: 1, will: 1 }); if (s.risk(0.25)) { s.add({ vit: -2, wealth: -2 }); return '旧道塌了半截，车轴断了一根，货到得比卡上还晚。'; } return '旧道难走，但没有人收捐。你到图里卡姆时，天还没有亮。'; } }
    ]
  },
  {
    id: 'kjerag_merchant_wool_price_1102', w: 6, once: true, pri: 1, lateOnly: true,
    settlement: ['town', 'wild'],
    cond: s => s.country === '谢拉格' && s.career === '商人' && s.age >= 18
      && inYears(1102, 1103)(s)
      && atCareerPlace(s),
    text: s => '雪崩之后，喀兰贸易把牧绒的收购价定在城里的新价上。牧民把绒送到货栈，问为什么比去年低了两成；管事的回答只有一句：今年都这个价。',
    choices: [
      { t: '按新价收，转手卖给喀兰贸易', r: s => { s.add({ wealth: 3, know: 1, fame: -1 }); return '你按新价收了绒，又按喀兰贸易的价卖了出去。差价刚好够你换一辆新车。'; } },
      { t: '按去年的价收，自己少赚一点', r: s => { s.add({ wealth: 1, fame: 3, will: 2 }); return '你按去年的价收了绒。牧民没有道谢，只是把最好的那包留给了你；喀兰贸易的管事知道后，没有再给你新单。'; } },
      { t: '把两边的价都写给牧民看', r: s => { s.add({ know: 3, fame: 2, wealth: -1 }); return '你把城里的新价和自己的收购价都摊在桌上。牧民看了很久，最后只问：明年还收不收？'; } }
    ]
  }
];
