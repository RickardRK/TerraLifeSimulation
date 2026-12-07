import type { CampaignDef } from '../../../campaigns/types';
import { small_hill } from './small_hill';
import { small_hill_siege } from './small_hill_siege';
import { reunion_londinium_camp } from './reunion_londinium_camp';
import { small_hill_deep } from './small_hill_deep';
import { royal_tomb } from './royal_tomb';
import { ghost_hat } from './ghost_hat';
import { steam_knight } from './steam_knight';
import { parliament_vote } from './parliament_vote';
import { londinium_joint } from './londinium_joint';
import { steam_armor } from './steam_armor';
import { londinium_after } from './londinium_after';
import { londinium_1099 } from './londinium_1099';
import { tara_rise } from './tara_rise';
import { karatown } from './karatown';
import { tara_home } from './tara_home';
import { tara_coup } from './tara_coup';
import { deep_pool_camp } from './deep_pool_camp';
import { sarkaz_retreat } from './sarkaz_retreat';

export const CAMPAIGNS_VICTORIA: Record<string, CampaignDef> = {
  small_hill,
  small_hill_siege,
  reunion_londinium_camp,
  small_hill_deep,
  royal_tomb,
  ghost_hat,
  steam_knight,
  parliament_vote,
  londinium_joint,
  steam_armor,
  londinium_after,
  londinium_1099,
};

export const CAMPAIGNS_TARA: Record<string, CampaignDef> = {
  tara_rise,
  karatown,
  tara_home,
  tara_coup,
  deep_pool_camp,
};

export const CAMPAIGNS_SARKAZ: Record<string, CampaignDef> = {
  sarkaz_retreat,
};
