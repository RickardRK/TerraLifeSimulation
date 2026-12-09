/* 谢拉格事件汇总：身份 / 日常 / 政治 / 战后 / 信仰 / 大事件 */
import type { EventDef } from "../../../../types";
import { KJ_EVENTS_IDENTITY } from './identity';
import { KJ_EVENTS_DAILY } from './daily';
import { KJ_EVENTS_POLITICS } from './politics';
import { KJ_EVENTS_AFTERMATH } from './aftermath';
import { KJ_EVENTS_CAREERS } from './careers/index';
import { KJ_EVENTS_MILESTONES } from './milestones';
import { KJ_EVENTS_SOCIETY } from './society';
import { KJ_EVENTS_FACTIONS } from './factions';
import { KJ_EVENTS_FAITH } from './faith';
import { KJ_EVENTS_MOVE } from './move';

const KJ_ALL: EventDef[] = [
  ...KJ_EVENTS_IDENTITY,
  ...KJ_EVENTS_DAILY,
  ...KJ_EVENTS_POLITICS,
  ...KJ_EVENTS_AFTERMATH,
  ...KJ_EVENTS_CAREERS,
  ...KJ_EVENTS_MILESTONES,
  ...KJ_EVENTS_SOCIETY,
  ...KJ_EVENTS_FACTIONS,
  ...KJ_EVENTS_FAITH,
  ...KJ_EVENTS_MOVE,
];
const KJ_BY_ID = new Map(KJ_ALL.map(e => [e.id, e]));
export const KJ_EVENT_ORDER = ["kjerag_family_childhood","kjerag_family_path","kjerag_mountain_life","kjerag_capital_life","kjerag_family_politics","kjerag_avalanche","kjerag_faith","kjerag_newgoods","kjerag_stranger","karlan_trade","kjerag_shrine","kjerag_silverash_worker","kjerag_paleroche_worker","kjerag_ratatos_worker","kjerag_assembly","kjerag_mazhu","kjerag_festival","kjerag_assembly_entry","kjerag_reform_1090","kjerag_mine_1094","kjerag_saint_1096","kjerag_after_1097","kjerag_monk_ritual","kjerag_monk_guest","kjerag_herder_snowline","kjerag_hunter_tracks","kjerag_guard_watch","kjerag_merchant_ledger","kjerag_clerk_ledger","kjerag_worker_shift","kjerag_monk_wander","kjerag_clerk_tier2","kjerag_clerk_aftermath","kjerag_clerk_tier3","kjerag_clerk_tier3_late","kjerag_worker_tier2","kjerag_worker_aftermath","kjerag_herder_tier2","kjerag_herder_aftermath","kjerag_hunter_tier2","kjerag_hunter_aftermath","kjerag_monk_tier2","kjerag_monk_aftermath","kjerag_guard_tier2","kjerag_guard_aftermath","kjerag_merchant_tier2","kjerag_merchant_aftermath","kjerag_worker_tier3","kjerag_merchant_tier3","kjerag_merchant_tier3_late","kjerag_herder_tier3","kjerag_herder_late","kjerag_hunter_tier3","kjerag_hunter_late","kjerag_monk_tier3","kjerag_guard_tier3","kjerag_guard_tier3_late","kjerag_guard_snow_ghost","kjerag_guard_snow_ghost_late","kjerag_monk_saint","kjerag_gate_check","kjerag_worker_shift_crack","kjerag_worker_rebuild_wage","kjerag_herder_lost_flock","kjerag_herder_boundary_1100","kjerag_hunter_sealed_trail","kjerag_hunter_old_road_1102","kjerag_clerk_cargo_tally","kjerag_clerk_relief_ledger","kjerag_merchant_pass_toll","kjerag_merchant_wool_price_1102","kjerag_monk_rail_funeral","kjerag_monk_avalanche_memorial_1102","kjerag_guard_gate_list","kjerag_guard_rebuild_watch_1102","kjerag_silverlake_entry","kjerag_catastrophe_entry","kjerag_rebuild_1102","kjerag_rail_work_1091","kjerag_trade_caravan_1092","kjerag_family_tenancy","kjerag_mountain_winter","kjerag_town_market_1094","kjerag_old_song","kjerag_child_snow_1095","kjerag_temple_pilgrim_1099","kjerag_foreign_goods_1099","kjerag_worker_bonus_1099","kjerag_mountain_rumor_1100","kjerag_rebuild_market_1102","kjerag_rebuild_faith_1102","kjerag_rebuild_mourning_1102","kjerag_foreign_aid_1103","kjerag_new_road_1103","kjerag_silverash_company","kjerag_paleroche_shrine_guard","kjerag_ratatos_ledger","kjerag_mazhu_outer","kjerag_child_book_1092","kjerag_silverash_rail_1092","kjerag_silverash_mine_1094","kjerag_paleroche_hunt_1093","kjerag_paleroche_saint_1095","kjerag_ratatos_ledger_1095","kjerag_ratatos_caravan_1099","kjerag_mountain_tax_1092","kjerag_mountain_winter_1096","kjerag_mazhu_novice_1094","kjerag_mazhu_debate_1096","kjerag_mazhu_saint_1098","kjerag_three_families_1096","kjerag_mazhu_open_1101","kjerag_mountain_after_1101","kjerag_conflict_grain_1093","kjerag_conflict_path_1094","kjerag_conflict_oath_1095","kjerag_ratatos_fake_death_1101","kjerag_yala_statue_1100","kjerag_yala_omen_1102","kjerag_yala_figure","kjerag_daily_meal","kjerag_daily_dispute","kjerag_daily_infected","kjerag_move"];
export const EVENTS: EventDef[] = KJ_EVENT_ORDER.map(id => {
  const e = KJ_BY_ID.get(id);
  if (!e) throw new Error('Kjerag event missing: ' + id);
  return e;
});
