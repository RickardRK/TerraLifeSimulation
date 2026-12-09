import type { CareerChainDef } from '../../../../../../types';

/* 职业链标准元数据：国家 / 职业 / 入口 / 门禁策略。 */
export const GUARD_CHAIN: CareerChainDef = {
  key: 'kjerag.guard',
  country: '谢拉格',
  career: '卫士',
  gate: 'after-entry',
  fromYear: 0,
  entry: ['kjerag_guard_watch'],
  main: ['kjerag_guard_tier2'],
  aftermath: ['kjerag_guard_aftermath'],
  final: ['kjerag_guard_tier3'],
  late: ['kjerag_guard_tier3_late','kjerag_guard_snow_ghost','kjerag_guard_snow_ghost_late'],
};
