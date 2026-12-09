import type { CareerChainDef } from '../../../../../../types';

/* 职业链标准元数据：国家 / 职业 / 入口 / 门禁策略。 */
export const VIC_FARMER_CHAIN: CareerChainDef = {
  key: 'victoria.farmer',
  country: '维多利亚',
  career: '农人',
  gate: 'after-entry',
  fromYear: 0,
  entry: ['vic_farmer_t1'],
  main: ['vic_farmer_t2'],
  final: ['vic_farmer_t3'],
};
