import type { CareerChainDef } from '../../../../../../types';

/* 职业链标准元数据：国家 / 职业 / 入口 / 门禁策略。 */
export const URSUS_SOLDIER_CHAIN: CareerChainDef = {
  key: 'ursus.soldier',
  country: '乌萨斯',
  career: '军人',
  gate: 'always',
  fromYear: 0,
  entry: ['ursus_soldier_t1'],
  main: ['ursus_soldier_t2'],
  final: ['ursus_soldier_t3'],
};
