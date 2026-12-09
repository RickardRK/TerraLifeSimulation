import { URSUS_CAREER_REUNION } from './reunion/events';
import { URSUS_CAREER_TULIN } from './tulin/events';
import { URSUS_CAREER_HILDA } from './hilda/events';
import { URSUS_CAREER_SOLDIER } from './soldier/events';
import { URSUS_CAREER_BLADE } from './blade/events';
import { URSUS_CAREER_MINER } from './miner/events';
import { URSUS_MINER_TIER1 } from './miner/tier1';
import { URSUS_MINER_TIER2 } from './miner/tier2';
import { URSUS_MINER_TIER3 } from './miner/tier3';
import { URSUS_FARMER_TIER1 } from './farmer/tier1';
import { URSUS_FARMER_TIER2 } from './farmer/tier2';
import { URSUS_FARMER_TIER3 } from './farmer/tier3';
import { URSUS_FARMER_EVENTS } from './farmer/events';
import { URSUS_FARMER_CHAIN } from './farmer/chain';
import { URSUS_WORKER_TIER1 } from './worker/tier1';
import { URSUS_WORKER_TIER2 } from './worker/tier2';
import { URSUS_WORKER_TIER3 } from './worker/tier3';
import { URSUS_WORKER_EVENTS } from './worker/events';
import { URSUS_OFFICIAL_TIER1 } from './official/tier1';
import { URSUS_OFFICIAL_TIER2 } from './official/tier2';
import { URSUS_OFFICIAL_TIER3 } from './official/tier3';
import { URSUS_OFFICIAL_CHAIN } from './official/chain';
import { URSUS_MERCHANT_TIER1 } from './merchant/tier1';
import { URSUS_MERCHANT_TIER2 } from './merchant/tier2';
import { URSUS_MERCHANT_TIER3 } from './merchant/tier3';
import { URSUS_MERCHANT_CHAIN } from './merchant/chain';
import { URSUS_SOLDIER_TIER1 } from './soldier/tier1';
import { URSUS_SOLDIER_TIER2 } from './soldier/tier2';
import { URSUS_SOLDIER_TIER3 } from './soldier/tier3';
import { URSUS_SOLDIER_CHAIN } from './soldier/chain';
import { URSUS_SCHOLAR_TIER1 } from './scholar/tier1';
import { URSUS_SCHOLAR_TIER2 } from './scholar/tier2';
import { URSUS_SCHOLAR_TIER3 } from './scholar/tier3';
import { URSUS_SCHOLAR_CHAIN } from './scholar/chain';
import { URSUS_WORKER_CHAIN } from './worker/chain';
import { MINER_CHAIN } from './miner/chain';
import { URSUS_CAREER_STRIKE_MINER } from './strike_miner/events';
import { URSUS_CAREER_MERCHANT } from './merchant/events';
import { URSUS_CAREER_OFFICIAL } from './official/events';
import { URSUS_CAREER_STUDENT } from './student/events';

export const URSUS_CAREER_CHAINS = { miner: MINER_CHAIN, farmer: URSUS_FARMER_CHAIN, worker: URSUS_WORKER_CHAIN, official: URSUS_OFFICIAL_CHAIN, merchant: URSUS_MERCHANT_CHAIN, soldier: URSUS_SOLDIER_CHAIN, scholar: URSUS_SCHOLAR_CHAIN };

export const URSUS_EVENTS_CAREERS = [
  ...URSUS_CAREER_REUNION,
  ...URSUS_CAREER_TULIN,
  ...URSUS_CAREER_HILDA,
  ...URSUS_CAREER_SOLDIER,
  ...URSUS_CAREER_BLADE,
  ...URSUS_CAREER_MINER,
  ...URSUS_MINER_TIER1,
  ...URSUS_MINER_TIER2,
  ...URSUS_MINER_TIER3,
  ...URSUS_FARMER_TIER1,
  ...URSUS_FARMER_TIER2,
  ...URSUS_FARMER_TIER3,
  ...URSUS_FARMER_EVENTS,
  ...URSUS_WORKER_TIER1,
  ...URSUS_WORKER_TIER2,
  ...URSUS_WORKER_TIER3,
  ...URSUS_WORKER_EVENTS,
  ...URSUS_OFFICIAL_TIER1,
  ...URSUS_OFFICIAL_TIER2,
  ...URSUS_OFFICIAL_TIER3,
  ...URSUS_MERCHANT_TIER1,
  ...URSUS_MERCHANT_TIER2,
  ...URSUS_MERCHANT_TIER3,
  ...URSUS_SOLDIER_TIER1,
  ...URSUS_SOLDIER_TIER2,
  ...URSUS_SOLDIER_TIER3,
  ...URSUS_SCHOLAR_TIER1,
  ...URSUS_SCHOLAR_TIER2,
  ...URSUS_SCHOLAR_TIER3,
  ...URSUS_CAREER_STRIKE_MINER,
  ...URSUS_CAREER_MERCHANT,
  ...URSUS_CAREER_OFFICIAL,
  ...URSUS_CAREER_STUDENT,
];
