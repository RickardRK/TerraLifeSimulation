import type { CareerChainDef } from '../../../../../../types';

/* 职业链标准元数据：国家 / 职业 / 入口 / 门禁策略。 */
export const MONK_CHAIN: CareerChainDef = {
  key: 'kjerag.monk',
  country: '谢拉格',
  career: '修士',
  gate: 'after-entry',
  fromYear: 0,
  entry: ['kjerag_monk_ritual','kjerag_monk_guest','kjerag_monk_wander'],
  main: ['kjerag_monk_tier2'],
  aftermath: ['kjerag_monk_aftermath'],
  final: ['kjerag_monk_tier3'],
  late: ['kjerag_monk_saint'],
};
