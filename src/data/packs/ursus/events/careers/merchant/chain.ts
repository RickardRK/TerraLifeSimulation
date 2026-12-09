import type { CareerChainDef } from '../../../../../../types';

/* 职业链标准元数据：国家 / 职业 / 入口 / 门禁策略。 */
export const URSUS_MERCHANT_CHAIN: CareerChainDef = {
  key: 'ursus.merchant',
  country: '乌萨斯',
  career: '商人',
  gate: 'always',
  fromYear: 0,
  entry: ['ursus_merchant_t1'],
  main: ['ursus_merchant_t2'],
  final: ['ursus_merchant_t3'],
};
