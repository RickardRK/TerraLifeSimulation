import type { CareerChainDef } from '../../../../../../types';

/* 职业链标准元数据：国家 / 职业 / 入口 / 门禁策略。 */
export const VIC_SCHOLAR_CHAIN: CareerChainDef = {
  key: 'victoria.scholar',
  country: '维多利亚',
  career: '学者',
  gate: 'after-entry',
  fromYear: 0,
  entry: ['vic_scholar_t1'],
  main: ['vic_scholar_t2'],
  final: ['vic_scholar_t3'],
};
