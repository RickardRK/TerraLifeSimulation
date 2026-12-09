import type { CareerChainDef } from '../../../../../../types';

/* 职业链标准元数据：国家 / 职业 / 入口 / 门禁策略。 */
export const MERCHANT_CHAIN: CareerChainDef = {
  key: 'kjerag.merchant',
  country: '谢拉格',
  career: '商人',
  gate: 'after-entry',
  fromYear: 0,
  entry: ['kjerag_merchant_ledger'],
  main: ['kjerag_merchant_tier2'],
  aftermath: ['kjerag_merchant_aftermath'],
  final: ['kjerag_merchant_tier3'],
  late: ['kjerag_merchant_tier3_late'],
};
