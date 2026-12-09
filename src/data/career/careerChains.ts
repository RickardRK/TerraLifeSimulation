import type { CareerChainDef, State } from '../../types';
import { MINER_CHAIN } from '../packs/ursus/events/careers/miner/chain';
import { URSUS_FARMER_CHAIN } from '../packs/ursus/events/careers/farmer/chain';
import { URSUS_WORKER_CHAIN } from '../packs/ursus/events/careers/worker/chain';
import { URSUS_OFFICIAL_CHAIN } from '../packs/ursus/events/careers/official/chain';
import { URSUS_MERCHANT_CHAIN } from '../packs/ursus/events/careers/merchant/chain';
import { URSUS_SOLDIER_CHAIN } from '../packs/ursus/events/careers/soldier/chain';
import { URSUS_SCHOLAR_CHAIN } from '../packs/ursus/events/careers/scholar/chain';
import { VIC_WORKER_CHAIN } from '../packs/victoria/events/careers/worker/chain';
import { VIC_FARMER_CHAIN } from '../packs/victoria/events/careers/farmer/chain';
import { VIC_SCHOLAR_CHAIN } from '../packs/victoria/events/careers/scholar/chain';
import { VIC_MERCHANT_CHAIN } from '../packs/victoria/events/careers/merchant/chain';
import { VIC_SOLDIER_CHAIN } from '../packs/victoria/events/careers/soldier/chain';
import { VIC_MP_CHAIN } from '../packs/victoria/events/careers/mp/chain';
import { CLERK_CHAIN } from '../packs/kjerag/events/careers/clerk/chain';
import { GUARD_CHAIN } from '../packs/kjerag/events/careers/guard/chain';
import { HERDER_CHAIN } from '../packs/kjerag/events/careers/herder/chain';
import { HUNTER_CHAIN } from '../packs/kjerag/events/careers/hunter/chain';
import { MERCHANT_CHAIN } from '../packs/kjerag/events/careers/merchant/chain';
import { MONK_CHAIN } from '../packs/kjerag/events/careers/monk/chain';
import { WORKER_CHAIN } from '../packs/kjerag/events/careers/worker/chain';

/** 唯一职业链注册表：通用晋升只认这里，不再按职业名全局判断。 */
export const CAREER_CHAINS: CareerChainDef[] = [
  MINER_CHAIN, URSUS_FARMER_CHAIN, URSUS_WORKER_CHAIN, URSUS_OFFICIAL_CHAIN, URSUS_MERCHANT_CHAIN, URSUS_SOLDIER_CHAIN, URSUS_SCHOLAR_CHAIN,
  VIC_WORKER_CHAIN, VIC_FARMER_CHAIN, VIC_SCHOLAR_CHAIN, VIC_MERCHANT_CHAIN, VIC_SOLDIER_CHAIN, VIC_MP_CHAIN,
  CLERK_CHAIN, GUARD_CHAIN, HERDER_CHAIN, HUNTER_CHAIN, MERCHANT_CHAIN, MONK_CHAIN, WORKER_CHAIN,
];

export function chainOf(country: string, career: string): CareerChainDef | null {
  return CAREER_CHAINS.find(c => c.country === country && c.career === career) || null;
}

export function careerChainActive(s: Pick<State, 'country' | 'careerCountry' | 'year' | 'career' | 'fired'>): boolean {
  const chain = chainOf(s.careerCountry || s.country, s.career);
  if (!chain) return false;
  if (chain.gate === 'always') return true;
  if (chain.fromYear && s.year < chain.fromYear) return false;
  return chain.entry.some(id => s.fired.has(id));
}
