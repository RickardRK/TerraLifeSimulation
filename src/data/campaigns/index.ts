/* 战役：进入后时间放慢到「天」，按 PRTS 时间线推进。
   每个阶段有正文与选项，选项改变兵力/补给/位置，走完回到月度时间。 */
import type { CampaignDef } from './types';
import { CAMPAIGNS_URSUS, CAMPAIGNS_FORWARD } from '../packs/ursus/campaigns';
import { CAMPAIGNS_VICTORIA, CAMPAIGNS_SARKAZ } from '../packs/victoria/campaigns';
import { CAMPAIGNS_TARA } from '../packs/victoria/campaigns-tara';
import { CAMPAIGNS_KJERAG } from '../packs/kjerag/campaigns';

export const CAMPAIGNS: Record<string, CampaignDef> = {
  ...CAMPAIGNS_URSUS,
  ...CAMPAIGNS_VICTORIA,
  ...CAMPAIGNS_TARA,
  ...CAMPAIGNS_FORWARD,
  ...CAMPAIGNS_SARKAZ,
  ...CAMPAIGNS_KJERAG,
};
