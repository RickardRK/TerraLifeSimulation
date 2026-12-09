import type { CareerChainDef } from '../../../../../../types';

/* 职业链标准元数据：国家 / 职业 / 入口 / 门禁策略。 */
export const URSUS_FARMER_CHAIN: CareerChainDef = {
  key: 'ursus.farmer',
  country: '乌萨斯',
  career: '农人',
  gate: 'always',
  fromYear: 0,
  entry: ['ursus_farmer_t1'],
  main: ['ursus_farmer_t2'],
  final: ['ursus_farmer_t3'],
};
