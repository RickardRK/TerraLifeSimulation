/* 谢拉格事件汇总：身份 / 生活 / 大典 / 1090 后 */
import type { EventDef } from "../../../../types";
import { KJ_EVENTS_IDENTITY } from './identity';
import { KJ_EVENTS_LIFE } from './life';
import { KJ_EVENTS_ASSEMBLY } from './assembly';
import { KJ_EVENTS_AFTER } from './after';
import { KJ_EVENTS_MOVE } from './move';
import { KJ_EVENTS_CAREERS } from './careers';
import { KJ_EVENTS_MAJOR } from './major';
import { KJ_EVENTS_LIFE_MORE } from './life_more';
import { KJ_EVENTS_FAMILY_MORE } from './family_more';

export const EVENTS: EventDef[] = [
  ...KJ_EVENTS_IDENTITY,
  ...KJ_EVENTS_LIFE,
  ...KJ_EVENTS_ASSEMBLY,
  ...KJ_EVENTS_AFTER,
  ...KJ_EVENTS_CAREERS,
  ...KJ_EVENTS_MAJOR,
  ...KJ_EVENTS_LIFE_MORE,
  ...KJ_EVENTS_FAMILY_MORE,
  ...KJ_EVENTS_MOVE
];
