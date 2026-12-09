import type { CareerChainDef } from '../../../../../../types';

/* 职业链标准元数据：国家 / 职业 / 入口 / 门禁策略。 */
export const MINER_CHAIN: CareerChainDef = {
  key: 'ursus.miner',
  country: '乌萨斯',
  career: '矿工',
  gate: 'always',
  fromYear: 0,
  entry: ['ursus_miner_t1'],
  main: ['ursus_miner_t2'],
  final: ['ursus_miner_t3'],
};
