import type { CareerChainDef } from '../../../../../../types';

/* 职业链标准元数据：国家 / 职业 / 入口 / 门禁策略。 */
export const WORKER_CHAIN: CareerChainDef = {
  key: 'kjerag.worker',
  country: '谢拉格',
  career: '工人',
  gate: 'after-entry',
  fromYear: 0,
  entry: ['kjerag_worker_shift'],
  main: ['kjerag_worker_tier2'],
  aftermath: ['kjerag_worker_aftermath'],
  final: ['kjerag_worker_tier3'],
};
