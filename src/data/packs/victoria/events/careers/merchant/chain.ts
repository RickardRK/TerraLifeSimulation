import type { CareerChainDef } from '../../../../../../types';

/* 职业链标准元数据：国家 / 职业 / 入口 / 门禁策略。 */
export const VIC_MERCHANT_CHAIN: CareerChainDef = {
  key: 'victoria.merchant',
  country: '维多利亚',
  career: '商人',
  gate: 'after-entry',
  fromYear: 0,
  entry: ['vic_merchant_t1'],
  main: ['vic_merchant_t2'],
  final: ['vic_merchant_t3'],
};
