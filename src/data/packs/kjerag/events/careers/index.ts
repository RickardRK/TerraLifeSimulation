import type { EventDef } from "../../../../../types";
import { CLERK_TIER1 } from "./clerk/tier1";
import { CLERK_TIER2 } from "./clerk/tier2";
import { CLERK_TIER3 } from "./clerk/tier3";
import { WORKER_TIER1 } from "./worker/tier1";
import { WORKER_TIER2 } from "./worker/tier2";
import { WORKER_TIER3 } from "./worker/tier3";
import { MERCHANT_TIER1 } from "./merchant/tier1";
import { MERCHANT_TIER2 } from "./merchant/tier2";
import { MERCHANT_TIER3 } from "./merchant/tier3";
import { MONK_TIER1 } from "./monk/tier1";
import { MONK_TIER2 } from "./monk/tier2";
import { MONK_TIER3 } from "./monk/tier3";
import { HERDER_TIER1 } from "./herder/tier1";
import { HERDER_TIER2 } from "./herder/tier2";
import { HERDER_TIER3 } from "./herder/tier3";
import { HUNTER_TIER1 } from "./hunter/tier1";
import { HUNTER_TIER2 } from "./hunter/tier2";
import { HUNTER_TIER3 } from "./hunter/tier3";
import { GUARD_TIER1 } from "./guard/tier1";
import { GUARD_TIER2 } from "./guard/tier2";
import { GUARD_TIER3 } from "./guard/tier3";
import { CLERK_EVENTS } from "./clerk/events";
import { MERCHANT_EVENTS } from "./merchant/events";
import { MONK_EVENTS } from "./monk/events";
import { GUARD_EVENTS } from "./guard/events";
import { WORKER_EVENTS } from "./worker/events";
import { HERDER_EVENTS } from "./herder/events";
import { HUNTER_EVENTS } from "./hunter/events";
import { KJ_EVENTS_CAREER_PLACES } from "./places";

import { CLERK_CHAIN } from './clerk/chain';
import { WORKER_CHAIN } from './worker/chain';
import { MERCHANT_CHAIN } from './merchant/chain';
import { MONK_CHAIN } from './monk/chain';
import { HERDER_CHAIN } from './herder/chain';
import { HUNTER_CHAIN } from './hunter/chain';
import { GUARD_CHAIN } from './guard/chain';

export const KJ_CAREER_CHAINS = {
  clerk: CLERK_CHAIN,
  worker: WORKER_CHAIN,
  merchant: MERCHANT_CHAIN,
  monk: MONK_CHAIN,
  herder: HERDER_CHAIN,
  hunter: HUNTER_CHAIN,
  guard: GUARD_CHAIN,
};

/* 事件顺序固定：拆分文件后仍按原 careers.ts 的顺序输出，避免改变既有种子的抽取顺序。 */
const KJ_CAREER_ORDER = [
  'kjerag_monk_ritual',
  'kjerag_monk_guest',
  'kjerag_herder_snowline',
  'kjerag_hunter_tracks',
  'kjerag_guard_watch',
  'kjerag_merchant_ledger',
  'kjerag_clerk_ledger',
  'kjerag_worker_shift',
  'kjerag_monk_wander',
  'kjerag_clerk_tier2',
  'kjerag_clerk_aftermath',
  'kjerag_clerk_tier3',
  'kjerag_clerk_tier3_late',
  'kjerag_worker_tier2',
  'kjerag_worker_aftermath',
  'kjerag_herder_tier2',
  'kjerag_herder_aftermath',
  'kjerag_hunter_tier2',
  'kjerag_hunter_aftermath',
  'kjerag_monk_tier2',
  'kjerag_monk_aftermath',
  'kjerag_guard_tier2',
  'kjerag_guard_aftermath',
  'kjerag_merchant_tier2',
  'kjerag_merchant_aftermath',
  'kjerag_worker_tier3',
  'kjerag_merchant_tier3',
  'kjerag_merchant_tier3_late',
  'kjerag_herder_tier3',
  'kjerag_herder_late',
  'kjerag_hunter_tier3',
  'kjerag_hunter_late',
  'kjerag_monk_tier3',
  'kjerag_guard_tier3',
  'kjerag_guard_tier3_late',
  'kjerag_guard_snow_ghost',
  'kjerag_guard_snow_ghost_late',
  'kjerag_monk_saint',
  'kjerag_gate_check',
  'kjerag_worker_shift_crack',
  'kjerag_worker_rebuild_wage',
  'kjerag_herder_lost_flock',
  'kjerag_herder_boundary_1100',
  'kjerag_hunter_sealed_trail',
  'kjerag_hunter_old_road_1102',
  'kjerag_clerk_cargo_tally',
  'kjerag_clerk_relief_ledger',
  'kjerag_merchant_pass_toll',
  'kjerag_merchant_wool_price_1102',
  'kjerag_monk_rail_funeral',
  'kjerag_monk_avalanche_memorial_1102',
  'kjerag_guard_gate_list',
  'kjerag_guard_rebuild_watch_1102',
];

const KJ_CAREER_ALL = [
  ...CLERK_TIER1,
  ...CLERK_TIER2,
  ...CLERK_TIER3,
  ...WORKER_TIER1,
  ...WORKER_TIER2,
  ...WORKER_TIER3,
  ...MERCHANT_TIER1,
  ...MERCHANT_TIER2,
  ...MERCHANT_TIER3,
  ...MONK_TIER1,
  ...MONK_TIER2,
  ...MONK_TIER3,
  ...HERDER_TIER1,
  ...HERDER_TIER2,
  ...HERDER_TIER3,
  ...HUNTER_TIER1,
  ...HUNTER_TIER2,
  ...HUNTER_TIER3,
  ...GUARD_TIER1,
  ...GUARD_TIER2,
  ...GUARD_TIER3,
  ...WORKER_EVENTS,
  ...HERDER_EVENTS,
  ...HUNTER_EVENTS,
  ...CLERK_EVENTS,
  ...MERCHANT_EVENTS,
  ...MONK_EVENTS,
  ...GUARD_EVENTS,
  ...KJ_EVENTS_CAREER_PLACES
];

const KJ_CAREER_BY_ID = new Map(KJ_CAREER_ALL.map(e => [e.id, e]));
const missingFromOrder = [...KJ_CAREER_BY_ID.keys()].filter(id => !KJ_CAREER_ORDER.includes(id));
const missingFromAll = KJ_CAREER_ORDER.filter(id => !KJ_CAREER_BY_ID.has(id));
if (missingFromOrder.length || missingFromAll.length) {
  throw new Error('KJ career ORDER mismatch｜未入 ORDER: ' + missingFromOrder.join(', ') + '｜ORDER 中不存在: ' + missingFromAll.join(', '));
}
export const KJ_EVENTS_CAREERS = KJ_CAREER_ORDER.map(id => KJ_CAREER_BY_ID.get(id)!);
