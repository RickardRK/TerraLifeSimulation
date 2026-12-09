import type { CareerChainDef } from '../../../../../../types';

/* 职业链标准元数据：国家 / 职业 / 入口 / 门禁策略。 */
export const HUNTER_CHAIN: CareerChainDef = {
  key: 'kjerag.hunter',
  country: '谢拉格',
  career: '猎人',
  gate: 'after-entry',
  fromYear: 0,
  entry: ['kjerag_hunter_tracks'],
  main: ['kjerag_hunter_tier2'],
  aftermath: ['kjerag_hunter_aftermath'],
  final: ['kjerag_hunter_tier3'],
};
