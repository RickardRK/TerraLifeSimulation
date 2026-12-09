import type { CareerChainDef } from '../../../../../../types';

/* 职业链标准元数据：国家 / 职业 / 入口 / 门禁策略。 */
export const CLERK_CHAIN: CareerChainDef = {
  key: 'kjerag.clerk',
  country: '谢拉格',
  career: '公司职员',
  gate: 'after-entry',
  fromYear: 1090,
  entry: ['kjerag_clerk_ledger'],
  main: ['kjerag_clerk_tier2'],
  aftermath: ['kjerag_clerk_aftermath'],
  final: ['kjerag_clerk_tier3'],
  late: ['kjerag_clerk_tier3_late'],
};
