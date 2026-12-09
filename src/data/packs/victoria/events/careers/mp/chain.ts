import type { CareerChainDef } from '../../../../../../types';

/* 职业链标准元数据：国家 / 职业 / 入口 / 门禁策略。 */
export const VIC_MP_CHAIN: CareerChainDef = {
  key: 'victoria.mp',
  country: '维多利亚',
  career: '议员',
  gate: 'after-entry',
  fromYear: 0,
  entry: ['vic_mp_t1'],
  main: ['vic_mp_t2'],
  final: ['vic_mp_t3'],
};
