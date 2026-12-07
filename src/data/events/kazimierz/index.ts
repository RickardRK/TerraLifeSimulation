import type { EventDef } from "../../../types";
import { KZ_EVENTS_TIER1 } from "./tier1";
import { KZ_EVENTS_TIER2 } from "./tier2";
import { KZ_EVENTS_TIER3 } from "./tier3";
import { KZ_EVENTS_PLACES } from "./places";

/* 顺序固定，避免拆分后改变既有种子的抽取顺序。 */
const KZ_ORDER = [
  'knight_try',
  'arena',
  'kazimierz_contract',
  'kazimierz_agent',
  'kazimierz_slander',
  'kazimierz_retire',
  'kazimierz_bets',
  'kazimierz_sparring',
  'kazimierz_fame',
  'kazimierz_infected_knight',
];

const KZ_ALL = [
  ...KZ_EVENTS_TIER1,
  ...KZ_EVENTS_TIER2,
  ...KZ_EVENTS_TIER3,
  ...KZ_EVENTS_PLACES
];

const KZ_BY_ID = new Map(KZ_ALL.map(e => [e.id, e]));
export const EVENTS = KZ_ORDER.map(id => KZ_BY_ID.get(id)!).filter(Boolean);
