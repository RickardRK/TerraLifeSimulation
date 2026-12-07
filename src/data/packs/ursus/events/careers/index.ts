import { URSUS_CAREER_REUNION } from './reunion/events';
import { URSUS_CAREER_TULIN } from './tulin/events';
import { URSUS_CAREER_HILDA } from './hilda/events';
import { URSUS_CAREER_SOLDIER } from './soldier/events';
import { URSUS_CAREER_BLADE } from './blade/events';
import { URSUS_CAREER_MINER } from './miner/events';
import { URSUS_CAREER_STRIKE_MINER } from './strike_miner/events';
import { URSUS_CAREER_MERCHANT } from './merchant/events';
import { URSUS_CAREER_OFFICIAL } from './official/events';
import { URSUS_CAREER_STUDENT } from './student/events';

export const URSUS_EVENTS_CAREERS = [
  ...URSUS_CAREER_REUNION,
  ...URSUS_CAREER_TULIN,
  ...URSUS_CAREER_HILDA,
  ...URSUS_CAREER_SOLDIER,
  ...URSUS_CAREER_BLADE,
  ...URSUS_CAREER_MINER,
  ...URSUS_CAREER_STRIKE_MINER,
  ...URSUS_CAREER_MERCHANT,
  ...URSUS_CAREER_OFFICIAL,
  ...URSUS_CAREER_STUDENT,
];
