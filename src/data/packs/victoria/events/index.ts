import type { EventDef } from "../../../../types";
import { VIC_EVENTS_DAILY } from './daily';
import { VIC_EVENTS_POLITICS } from './politics';
import { VIC_EVENTS_WAR } from './war';
import { VIC_EVENTS_TARA } from './tara';
import { VIC_EVENTS_AFTERMATH } from './aftermath';
import { VIC_EVENTS_CAREERS } from './careers/index';

const VIC_ALL: EventDef[] = [
  ...VIC_EVENTS_DAILY,
  ...VIC_EVENTS_POLITICS,
  ...VIC_EVENTS_WAR,
  ...VIC_EVENTS_TARA,
  ...VIC_EVENTS_AFTERMATH,
  ...VIC_EVENTS_CAREERS,
];
const VIC_BY_ID = new Map(VIC_ALL.map(e => [e.id, e]));
export const VIC_EVENT_ORDER = ["victoria_strike","londinium_1098","victoria_floor","victoria_quarantine","victoria_tenant","victoria_steamknight","chain_victoria_mp","chain_victoria_union","vic_duke_levy","victoria_move","vic_harbor_smuggle","vic_parliament","vic_move","vic_glasgow_join","vic_sarkaz_patrol","vic_council_vote","vic_war_news","vic_war_outbreak","vic_war_1098","vic_revolution_1072","vic_council_surrender_1097","windermere_death","windermere_heiress","wellington_deep","gododdin_envoy","kastrel_ledger","vic_duke_choice","duke_wellington_watch","duke_kastrel_port","wd_aftermath","vic_small_hill","vic_infected_service","vic_sarkaz_retreat","vic_karatown","vic_small_hill_siege","student_royal_tomb","vic_ghost_hat","student_steamknight","vic_parliament_vote","vic_king_sleep_news","vic_norbert_news","vic_ridge_news","vic_final_news","vic_dinner_news","vic_joint_1098","vic_steam_armor","victoria_tara","vic_wellington_tara_1098","vic_tara_neighbor","vic_tara_rise","tara_refugee","tara_deep_pool","tara_return","deep_pool_call","deep_pool_call_late","deep_pool_deadmire","dead_mire_reckoning","tara_nasrsha_call","tara_nasrsha_rite","tara_nasrsha_handover","fire_return_rite","dead_mire_execution","deep_pool_oath","deep_pool_letter","deep_pool_burn","deep_pool_ledger","deep_pool_disband","deep_pool_small_hill","deep_pool_nasrsha","deep_pool_after","tara_after","vic_selfsave_swear","vic_selfsave_move","vic_selfsave_list","vic_selfsave_doctor","vic_selfsave_radio","vic_selfsave_kid","vic_selfsave_after_veterans","vic_selfsave_after","vic_selfsave_1099","sarkaz_born_choice","court_forage","court_kindred","court_aftermath","court_withdraw","reunion_londinium","reunion_vic_selfsave","reunion_vic_court","reunion_vic_split","reunion_after_vic","vic_after_entry","vic_after_mae","vic_after_medicine","vic_after_manhunt","vic_after_strike","vic_after_crown","vic_student_school","student_after_school","vic_after_glasgow","vic_after_rebuild","vic_after_parliament","vic_after_infected","student_after_entry","vic_1099_entry","student_1099_entry","vic_duke_friction_1099","vic_parliament_1099","vic_kastrel_sherlock_1100","vic_noble_purge","vic_revenge_list","vic_worker_t1","vic_worker_t2","vic_worker_t3","vic_farmer_t1","vic_farmer_t2","vic_farmer_t3","vic_scholar_t1","vic_scholar_t2","vic_scholar_t3","vic_merchant_t1","vic_merchant_t2","vic_merchant_t3","vic_soldier_t1","vic_soldier_t2","vic_soldier_t3","vic_mp_t1","vic_mp_t2","vic_mp_t3","vic_mp_entry"];
export const EVENTS: EventDef[] = VIC_EVENT_ORDER.map(id => {
  const e = VIC_BY_ID.get(id);
  if (!e) throw new Error('victoria event missing: ' + id);
  return e;
});
