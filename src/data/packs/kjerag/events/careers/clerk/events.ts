import { atCareerPlace } from "../../../../../core/cond";
import type { EventDef } from '../../../../../../types';
import { atPlace, inYears } from '../../../../../core/cond';

/* 谢拉格职业生活：公司职员（非晋升，不动 tier/after） */

export const CLERK_EVENTS: EventDef[] = [
  {
    id: 'kjerag_clerk_cargo_tally', w: 6, once: true, pri: 1,
    settlement: ['town'],
    cond: s => s.country === '谢拉格' && s.career === '公司职员' && s.age >= 18
      && inYears(1092, 1103)(s)
      && atCareerPlace(s),
    text: s => '月末盘库，账上多出两箱毛皮，货架上却少了一箱铁器。主管说先把数目做平，三族的印下个月再补。',
    choices: [
      { t: '照账做平，先过月结', r: s => { s.add({ wealth: 2, know: 2, will: -1 }); return '你把差额摊进损耗里，月结过了。下个月三族的印没有补，主管也没有再提。'; } },
      { t: '把差额单独记下，等三族对账', r: s => { s.add({ know: 3, will: 2, fame: 1 }); return '你另立了一页，把两箱毛皮和一箱铁器都写了进去。月底没人查，但这一页后来救过你一次。'; } },
      { t: '去货栈翻原始进货单', r: s => { s.add({ fars: 2, know: 2, vit: -1 }); return '你在货栈翻了半宿。原始单上写的是三箱铁器，卸货的人却只签了两箱；你把这张单子收进了自己的抽屉。'; } }
    ]
  },
  {
    id: 'kjerag_clerk_relief_ledger', w: 6, once: true, pri: 1, lateOnly: true,
    settlement: ['town'],
    cond: s => s.country === '谢拉格' && s.career === '公司职员' && s.age >= 18
      && inYears(1102, 1103)(s)
      && atCareerPlace(s),
    text: s => '雪崩之后，救援物资一车车进来。喀兰贸易的账、三族议会的账、维多利亚商队捐的账，三本账各记各的；有一批绷带在三个本子上都写着「已发」。',
    choices: [
      { t: '先按三本账各发各的', r: s => { s.add({ know: 2, will: 2, wealth: 1 }); return '你按三本账发了。月底对账时，那批绷带只剩一箱，谁也说不出另外两箱去了哪。'; } },
      { t: '把三本账并成一页，重盘一次', r: s => { s.add({ know: 3, fars: 2, will: -1 }); return '你把三本账并成一页，重盘到后半夜。少了两箱，但至少从那以后，每一箱都只有一个去处。'; } },
      { t: '把「已发」改成「待核」，先压住', r: s => { s.add({ will: 3, fame: 1, wealth: -1 }); return '你把三本账上的「已发」都改成「待核」。救援队骂了你两天，但没有人再从库里白拿东西。'; } }
    ]
  }
];
