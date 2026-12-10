import type { EventDef } from "../../../types";
import { KZ_EVENTS_TIER1 } from "./tier1";
import { KZ_EVENTS_TIER2 } from "./tier2";
import { KZ_EVENTS_TIER3 } from "./tier3";
import { KZ_EVENTS_PLACES } from "./places";
import { KZ_SPOKESPERSON } from "./spokesperson";
import { KZ_CAREER_LINES } from "./career_lines";
import { KZ_CAREER_DAILY } from "./career_daily";
import { KZ_WUZHOU } from "./wuzhou";
import { KZ_UNION } from "./union";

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
  'kazimierz_spokesperson_t1',
  'kazimierz_spokesperson_t2',
  'kazimierz_spokesperson_t3',
  'kazimierz_knight_t1b',
  'kazimierz_knight_t2',
  'kazimierz_knight_t3',
  'kazimierz_justicar_t1',
  'kazimierz_justicar_t2',
  'kazimierz_justicar_t3',
  'kazimierz_company_t1',
  'kazimierz_company_t2',
  'kazimierz_company_t3',
  'kazimierz_agent_t1',
  'kazimierz_agent_t2',
  'kazimierz_agent_t3',
  'kazimierz_merchant_t1',
  'kazimierz_merchant_t2',
  'kazimierz_merchant_t3',
  'kazimierz_reporter_t1',
  'kazimierz_reporter_t2',
  'kazimierz_reporter_t3',
  'kazimierz_farmer_t1',
  'kazimierz_farmer_t2',
  'kazimierz_farmer_t3',
  'kazimierz_knight_daily',
  'kazimierz_justicar_daily',
  'kazimierz_company_daily',
  'kazimierz_agent_daily',
  'kazimierz_merchant_daily',
  'kazimierz_reporter_daily',
  'kazimierz_farmer_daily',
  'kazimierz_spokesperson_daily',
  'kazimierz_wuzhou_t1',
  'kazimierz_wuzhou_t2',
  'kazimierz_wuzhou_t3',
  'kazimierz_wuzhou_daily',
  'kazimierz_union_open',
  'kazimierz_union_close',
];

const KZ_ALL = [
  ...KZ_EVENTS_TIER1,
  ...KZ_EVENTS_TIER2,
  ...KZ_EVENTS_TIER3,
  ...KZ_EVENTS_PLACES,
  ...KZ_SPOKESPERSON,
  ...KZ_CAREER_LINES,
  ...KZ_CAREER_DAILY,
  ...KZ_WUZHOU,
  ...KZ_UNION
];

const KZ_BY_ID = new Map(KZ_ALL.map(e => [e.id, e]));
export const EVENTS = KZ_ORDER.map(id => KZ_BY_ID.get(id)!).filter(Boolean);
