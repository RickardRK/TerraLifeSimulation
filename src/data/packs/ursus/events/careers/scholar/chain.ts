import type { CareerChainDef } from '../../../../../../types';

/* 职业链标准元数据：国家 / 职业 / 入口 / 门禁策略。 */
export const URSUS_SCHOLAR_CHAIN: CareerChainDef = {
  key: 'ursus.scholar',
  country: '乌萨斯',
  career: '学者',
  gate: 'always',
  fromYear: 0,
  entry: ['ursus_scholar_t1'],
  main: ['ursus_scholar_t2'],
  final: ['ursus_scholar_t3'],
};
