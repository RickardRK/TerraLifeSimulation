import type { CampaignDef } from '../../../campaigns/types';
import { kjerag_assembly } from './assembly';
import { kjerag_silverlake } from './silverlake';
import { kjerag_catastrophe } from './catastrophe';

export const CAMPAIGNS_KJERAG: Record<string, CampaignDef> = {
  kjerag_assembly,
  kjerag_silverlake,
  kjerag_catastrophe,
};
