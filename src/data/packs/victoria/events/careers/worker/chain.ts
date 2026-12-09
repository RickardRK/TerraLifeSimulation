import type { CareerChainDef } from '../../../../../../types';

/* 职业链标准元数据：国家 / 职业 / 入口 / 门禁策略。 */
export const VIC_WORKER_CHAIN: CareerChainDef = {
  key: 'victoria.worker',
  country: '维多利亚',
  career: '工人',
  gate: 'after-entry',
  fromYear: 0,
  entry: ['vic_worker_t1'],
  main: ['vic_worker_t2'],
  final: ['vic_worker_t3'],
};
