import type { CareerChainDef } from '../../../../../../types';

/* 职业链标准元数据：国家 / 职业 / 入口 / 门禁策略。 */
export const URSUS_WORKER_CHAIN: CareerChainDef = {
  key: 'ursus.worker',
  country: '乌萨斯',
  career: '工人',
  gate: 'always',
  fromYear: 0,
  entry: ['ursus_worker_t1'],
  main: ['ursus_worker_t2'],
  final: ['ursus_worker_t3'],
};
