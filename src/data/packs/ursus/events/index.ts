/* 乌萨斯事件汇总：按类型分文件 */
import { URSUS_EVENTS_REUNION } from './reunion';
import { URSUS_EVENTS_TULIN } from './tulin';
import { URSUS_EVENTS_HILDA } from './hilda';
import { URSUS_EVENTS_BLADE } from './blade';
import { URSUS_EVENTS_MINE } from './mine';
import { URSUS_EVENTS_ARMY } from './army';
import { URSUS_EVENTS_FALL } from './fall';
import { URSUS_EVENTS_CITY } from './city';
import { URSUS_EVENTS_INFECTED } from './infected';
import { URSUS_EVENTS_MISC } from './misc';
import { URSUS_EVENTS_STUDENT } from './student';
import { URSUS_EVENTS_SEASON } from './season';
import { URSUS_EVENTS_SOCIETY } from './society';
import { URSUS_EVENTS_ETHNIC } from './ethnic';

export const EVENTS: EventDef[] = [
  ...URSUS_EVENTS_REUNION,
  ...URSUS_EVENTS_TULIN,
  ...URSUS_EVENTS_HILDA,
  ...URSUS_EVENTS_BLADE,
  ...URSUS_EVENTS_MINE,
  ...URSUS_EVENTS_ARMY,
  ...URSUS_EVENTS_FALL,
  ...URSUS_EVENTS_CITY,
  ...URSUS_EVENTS_INFECTED,
  ...URSUS_EVENTS_MISC,
  ...URSUS_EVENTS_STUDENT,
  ...URSUS_EVENTS_SEASON,
  ...URSUS_EVENTS_SOCIETY,
  ...URSUS_EVENTS_ETHNIC,
];
