import type { CareerChainDef } from '../../../../../../types';

/* 职业链标准元数据：国家 / 职业 / 入口 / 门禁策略。 */
export const HERDER_CHAIN: CareerChainDef = {
  key: 'kjerag.herder',
  country: '谢拉格',
  career: '牧民',
  gate: 'after-entry',
  fromYear: 0,
  entry: ['kjerag_herder_snowline'],
  main: ['kjerag_herder_tier2'],
  aftermath: ['kjerag_herder_aftermath'],
  final: ['kjerag_herder_tier3'],
};
