import { atCareerPlace } from "../../../../../core/cond";
import type { EventDef } from '../../../../../../types';
import { atPlace, inYears } from '../../../../../core/cond';

/* 谢拉格职业生活：修士（非晋升，不动 tier/after） */

export const MONK_EVENTS: EventDef[] = [
  {
    id: 'kjerag_monk_rail_funeral', w: 6, once: true, pri: 1,
    cond: s => s.country === '谢拉格' && s.career === '修士' && s.age >= 18
      && inYears(1092, 1103)(s)
      && atCareerPlace(s),
    text: s => '铁路工地送来一口薄棺，死者是牧民出身的工人，家属要按旧例在圣山脚下做一场葬礼。工地的管事说，工期紧，仪式能不能短一点。',
    choices: [
      { t: '按旧例做满，工期是工地的事', r: s => { s.add({ will: 3, fame: 1, know: 1 }); return '你把仪式做满了。工地的人没有来，家属在雪里跪到天黑；第二天，工地照常开工。'; } },
      { t: '减一半，让家属和工地都能交代', r: s => { s.add({ know: 2, will: 1, fame: 1 }); return '你把仪式减了一半。家属没有说什么，工地派来的人站在最后，也跟着念完了一段。'; } },
      { t: '先去工地看看，再决定', r: s => { s.add({ fars: 3, know: 2 }); return '你去了工地。塌方的地方已经清干净，只剩一根断掉的支架；你回来后，把仪式做满了。'; } }
    ]
  },
  {
    id: 'kjerag_monk_avalanche_memorial_1102', w: 6, once: true, pri: 1, lateOnly: true,
    cond: s => s.country === '谢拉格' && s.career === '修士' && s.age >= 18
      && inYears(1102, 1103)(s)
      && atCareerPlace(s),
    text: s => '雪崩后的第一个冬天，蔓珠院要为死者点灯。名单从山下送上来，有些名字只剩一半，有些只写着「车站那边的人」。',
    choices: [
      { t: '按名单点灯，缺的名字留空位', r: s => { s.add({ will: 3, fame: 1, know: 1 }); return '你按名单点了灯，缺名字的地方也留了灯位。那一夜，经堂里比名单上多亮了几盏。'; } },
      { t: '去车站问清每一个名字', r: s => { s.add({ know: 3, fars: 2, vit: -1 }); return '你去了车站，问了一个多月。名字补不全，但你把能问到的都刻在了木牌上。'; } },
      { t: '只点灯，不念名字', r: s => { s.add({ will: 2, fars: 1 }); return '你没有念名字，只点了灯。有人说你偷懒，也有人说，这样那些没有名字的人也能进来。'; } }
    ]
  }
];
