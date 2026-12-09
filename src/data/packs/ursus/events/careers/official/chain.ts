import type { CareerChainDef } from '../../../../../../types';

/* 职业链标准元数据：国家 / 职业 / 入口 / 门禁策略。 */
export const URSUS_OFFICIAL_CHAIN: CareerChainDef = {
  key: 'ursus.official',
  country: '乌萨斯',
  career: '文官',
  gate: 'always',
  fromYear: 0,
  entry: ['ursus_official_t1'],
  main: ['ursus_official_t2'],
  final: ['ursus_official_t3'],
};
