import type { CampaignDef } from '../../../campaigns/types';
import { zerograd_joint } from './zerograd_joint';
import { chernobog } from './chernobog';
import { zerograd } from './zerograd';
import { zerograd_taint } from './zerograd_taint';
import { zerograd_mutation } from './zerograd_mutation';
import { katorga } from './katorga';
import { chernobog_civil } from './chernobog_civil';
import { tulin_camp } from './tulin_camp';
import { miner_camp } from './miner_camp';
import { blade_camp } from './blade_camp';
import { north_mine } from './north_mine';
import { bloodpeak } from './bloodpeak';
import { rebellion } from './rebellion';
import { peterheim } from './peterheim';
import { katorga_wall } from './katorga_wall';
import { uka_farm } from './uka_farm';
import { capital_coup } from './capital_coup';
import { new_ursus_order } from './new_ursus_order';
import { hilda_march } from './hilda_march';
import { coffin_lab } from './coffin_lab';
import { CAMPAIGNS_FORWARD } from './forward';

export const CAMPAIGNS_URSUS: Record<string, CampaignDef> = {
  zerograd_joint,
  chernobog,
  zerograd,
  zerograd_taint,
  zerograd_mutation,
  katorga,
  chernobog_civil,
  tulin_camp,
  miner_camp,
  blade_camp,
  north_mine,
  bloodpeak,
  rebellion,
  peterheim,
  katorga_wall,
  uka_farm,
  capital_coup,
  new_ursus_order,
  hilda_march,
  coffin_lab,
};
export { CAMPAIGNS_FORWARD };
