import { VIC_CAREER_SOLDIER } from './soldier/events';
import { VIC_CAREER_WORKER } from './worker/events';
import { VIC_CAREER_MP } from './mp/events';
import { VIC_CAREER_DEEP_POOL } from './deep_pool/events';
import { VIC_CAREER_SELFSAVE } from './selfsave/events';
import { VIC_CAREER_COURT } from './court/events';
import { VIC_CAREER_REUNION } from './reunion/events';
import { VIC_CAREER_STUDENT } from './student/events';

export const VIC_EVENTS_CAREERS = [
  ...VIC_CAREER_SOLDIER,
  ...VIC_CAREER_WORKER,
  ...VIC_CAREER_MP,
  ...VIC_CAREER_DEEP_POOL,
  ...VIC_CAREER_SELFSAVE,
  ...VIC_CAREER_COURT,
  ...VIC_CAREER_REUNION,
  ...VIC_CAREER_STUDENT,
];
