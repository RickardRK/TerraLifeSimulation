import type { EventDef } from "../../../../types";
import { URSUS_EVENTS_DAILY } from './daily';
import { URSUS_EVENTS_SOCIETY } from './society';
import { URSUS_EVENTS_WAR } from './war';
import { URSUS_EVENTS_WORK } from './work';
import { URSUS_EVENTS_FACTIONS } from './factions';
import { URSUS_EVENTS_CITY } from './city';
import { URSUS_EVENTS_STUDENT } from './student';
import { URSUS_EVENTS_AFTERMATH } from './aftermath';
import { URSUS_EVENTS_SPECIAL } from './special';
import { URSUS_EVENTS_CAREERS } from './careers/index';

const URSUS_ALL: EventDef[] = [
  ...URSUS_EVENTS_DAILY,
  ...URSUS_EVENTS_SOCIETY,
  ...URSUS_EVENTS_WAR,
  ...URSUS_EVENTS_WORK,
  ...URSUS_EVENTS_FACTIONS,
  ...URSUS_EVENTS_CITY,
  ...URSUS_EVENTS_STUDENT,
  ...URSUS_EVENTS_AFTERMATH,
  ...URSUS_EVENTS_SPECIAL,
  ...URSUS_EVENTS_CAREERS,
];
const URSUS_BY_ID = new Map(URSUS_ALL.map(e => [e.id, e]));
export const URSUS_EVENT_ORDER = ["reunion_join","reunion_recruit","reunion_selfhelp","reunion_camp","reunion_chernobog","reunion_collapse","reunion_to_victoria","reunion_london_med","reunion_london_leave","reunion_return_victoria","reunion_return","reunion_guerrilla","reunion_rescue","reunion_talulah","reunion_longmen","reunion_patriot","reunion_black_snake","reunion_oath_early","reunion_uka_arrival","reunion_farm_winter","reunion_farm_1101","reunion_merged_force","reunion_exodus","reunion_what_you_saw","reunion_positions","zerograd_joint_entry","reunion_uka_farm","tulin_zerograd","tulin_after","tulin_lamp","tulin_extra","tulin_queue","tulin_aftermath2","ursus_tulin","hilda_join","hilda_move","hilda_convoy","hilda_kingdom","hilda_leave","hilda_song","hilda_child","hilda_winter","hilda_mourn","hilda_search","hilda_end_1103","hilda_march_1101","ursus_emperor_blade","blade_select","blade_duty","blade_trial","blade_1102","blade_patrol","blade_hunt","blade_shadow","blade_ledger","blade_drill","blade_watch","blade_aftermath","blade_debts","blade_chernobog","blade_talulah","blade_patriot","blade_rebel_legion","blade_collapsal","blade_tenure","blade_after_empire","ursus_miner_t1","ursus_miner_t2","ursus_miner_t3","ursus_farmer_t1","ursus_farmer_t2","ursus_farmer_t3","ursus_farmer_harvest_quota","ursus_farmer_collective_1102","ursus_worker_t1","ursus_worker_t2","ursus_worker_t3","ursus_worker_shift_injury","ursus_worker_wage_1102","ursus_official_t1","ursus_official_t2","ursus_official_t3","ursus_merchant_t1","ursus_merchant_t2","ursus_merchant_t3","ursus_soldier_t1","ursus_soldier_t2","ursus_soldier_t3","ursus_scholar_t1","ursus_scholar_t2","ursus_scholar_t3","ursus_quota","ursus_mine_1101","ursus_mine_picket","ursus_miners_guerrilla","ursus_far_north_night","place_farwell_collapse","chain_ursus_mine","miner_uprising","miner_march","miner_last","relkin_rumor","ursus_collapse_witness","miner_shaft","miner_ration","miner_shift_change","miner_flood","miner_funeral","miner_quota_old","miner_after_close","miner_aftermath","miner_blacklist","miner_heard","ursus_north_mine","ursus_officer","ursus_rebellion","ursus_infected_enlist","ursus_army_pick","ursus_army_first","ursus_army_fifth","army_bloodpeak","army_dissolved","chain_ursus_coup","soldier_zerograd","army_sixth_after_bloodpeak","army_zerograd_1102","army_zamoles_1102","army_second_noble","army_seventh_border","ursus_purity","ursus_army_fourth","army_civil_fire","chain_ursus_commander","army_bloodpeak_1072","army_rebellion_1074","army_rebellion_1077","ursus_army_third","ursus_border_patrol","ursus_inspector","new_ursus_1102","ursus_tutor","ursus_yurodstvo","ursus_saint_enters","ursus_capital_falls","place_capital_petition","zerograd_offer","zerograd_truth","time_forward","ursus_1102_call","ursus_1102_capital","ursus_1101_trouble","ursus_katorga_after_worker","ursus_worker_strike","new_ursus_settle","new_ursus_purge","zerograd_reckoning","katorga_wall_1101","student_new_ursus","ursus_law_1102","ursus_rebellion_news","ursus_bloodpeak_news","ursus_peterheim_news","ursus_katorga_wall","ursus_hearing_1102","ursus_purge_merchant","ursus_purge_noble","ursus_purge_official","ursus_reading_club","place_capital_students","place_border_checkpoint","place_tundra_herd","place_countryside_grain","place_bresk_parade","chernobog_aftermath","ursus_1096_call","place_capital_bread","chernobog_1096","ursus_sarcophagus","ursus_sarcophagus_incident","coffin_lab_entry","ursus_reunion_seed","ursus_purge_squad","place_chernobog_ward","infected_sweep","chain_ursus_bureau","ursus_after_purge","ursus_peterheim","ursus_lockdown_child","ursus_student_school","ursus_student_transfer","ursus_katorga_after_student","student_line","student_leaflet","student_missing","student_print","student_aftermath2","student_dance","student_katorga","ursus_move","season_thaw","season_storm","season_harvest","season_cold","season_ursus_snow","rhodes","ursus_ball","ursus_estate","ursus_tavern","ursus_freeholder","ursus_death_notice","ursus_grain_deal","ursus_woman_soldier","ursus_border_town","ursus_zamos","ursus_shop","ursus_black_snake","ursus_ethnic","ursus_sarkaz_hate"];
export const EVENTS: EventDef[] = URSUS_EVENT_ORDER.map(id => {
  const e = URSUS_BY_ID.get(id);
  if (!e) throw new Error('ursus event missing: ' + id);
  return e;
});
