/* 维多利亚事件汇总：按主题分片 */
import type { EventDef } from "../../../../types";
import { VIC_EVENTS_MISC } from './misc';
import { VIC_EVENTS_DUKES } from './dukes';
import { VIC_EVENTS_WAR } from './war';
import { VIC_EVENTS_TARA } from './tara';
import { VIC_EVENTS_SELFS } from './selfsave';
import { VIC_EVENTS_COURT } from './court';
import { VIC_EVENTS_REUNION } from './reunion';
import { VIC_EVENTS_AFTER } from './after';
import { VIC_EVENTS_POLITICS } from './politics';

export const EVENTS: EventDef[] = [
  ...VIC_EVENTS_MISC,
  ...VIC_EVENTS_DUKES,
  ...VIC_EVENTS_WAR,
  ...VIC_EVENTS_TARA,
  ...VIC_EVENTS_SELFS,
  ...VIC_EVENTS_COURT,
  ...VIC_EVENTS_REUNION,
  ...VIC_EVENTS_AFTER,
  ...VIC_EVENTS_POLITICS,
];
