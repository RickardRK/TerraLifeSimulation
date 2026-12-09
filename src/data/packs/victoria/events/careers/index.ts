import { VIC_CAREER_SOLDIER } from './soldier/events';
import { VIC_CAREER_WORKER } from './worker/events';
import { VIC_CAREER_MP } from './mp/events';
import { VIC_CAREER_DEEP_POOL } from './deep_pool/events';
import { VIC_CAREER_SELFSAVE } from './selfsave/events';
import { VIC_CAREER_COURT } from './court/events';
import { VIC_CAREER_REUNION } from './reunion/events';
import { VIC_CAREER_STUDENT } from './student/events';
import { VIC_MP_TIER1 } from './mp/tier1';
import { VIC_MP_TIER2 } from './mp/tier2';
import { VIC_MP_TIER3 } from './mp/tier3';
import { VIC_MP_CHAIN } from './mp/chain';
import { VIC_SOLDIER_TIER1 } from './soldier/tier1';
import { VIC_SOLDIER_TIER2 } from './soldier/tier2';
import { VIC_SOLDIER_TIER3 } from './soldier/tier3';
import { VIC_SOLDIER_CHAIN } from './soldier/chain';
import { VIC_MERCHANT_TIER1 } from './merchant/tier1';
import { VIC_MERCHANT_TIER2 } from './merchant/tier2';
import { VIC_MERCHANT_TIER3 } from './merchant/tier3';
import { VIC_MERCHANT_CHAIN } from './merchant/chain';
import { VIC_SCHOLAR_TIER1 } from './scholar/tier1';
import { VIC_SCHOLAR_TIER2 } from './scholar/tier2';
import { VIC_SCHOLAR_TIER3 } from './scholar/tier3';
import { VIC_SCHOLAR_CHAIN } from './scholar/chain';
import { VIC_FARMER_TIER1 } from './farmer/tier1';
import { VIC_FARMER_TIER2 } from './farmer/tier2';
import { VIC_FARMER_TIER3 } from './farmer/tier3';
import { VIC_FARMER_CHAIN } from './farmer/chain';
import { VIC_WORKER_TIER1 } from './worker/tier1';
import { VIC_WORKER_TIER2 } from './worker/tier2';
import { VIC_WORKER_TIER3 } from './worker/tier3';
import { VIC_WORKER_CHAIN } from './worker/chain';

const VIC_CAREER_CHAINS = {
  worker: VIC_WORKER_CHAIN,
  farmer: VIC_FARMER_CHAIN,
  scholar: VIC_SCHOLAR_CHAIN,
  merchant: VIC_MERCHANT_CHAIN,
  soldier: VIC_SOLDIER_CHAIN,
  mp: VIC_MP_CHAIN,
};

export const VIC_EVENTS_CAREERS = [
  ...VIC_CAREER_SOLDIER,
  ...VIC_CAREER_WORKER,
  ...VIC_CAREER_MP,
  ...VIC_CAREER_DEEP_POOL,
  ...VIC_CAREER_SELFSAVE,
  ...VIC_CAREER_COURT,
  ...VIC_CAREER_REUNION,
  ...VIC_CAREER_STUDENT,
  ...VIC_WORKER_TIER1,
  ...VIC_WORKER_TIER2,
  ...VIC_WORKER_TIER3,
  ...VIC_FARMER_TIER1,
  ...VIC_FARMER_TIER2,
  ...VIC_FARMER_TIER3,
  ...VIC_SCHOLAR_TIER1,
  ...VIC_SCHOLAR_TIER2,
  ...VIC_SCHOLAR_TIER3,
  ...VIC_MERCHANT_TIER1,
  ...VIC_MERCHANT_TIER2,
  ...VIC_MERCHANT_TIER3,
  ...VIC_SOLDIER_TIER1,
  ...VIC_SOLDIER_TIER2,
  ...VIC_SOLDIER_TIER3,
  ...VIC_MP_TIER1,
  ...VIC_MP_TIER2,
  ...VIC_MP_TIER3,
];
