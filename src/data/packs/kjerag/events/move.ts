import type { EventDef } from "../../../../types";
import { makeMigrationEvent } from "../../../world/migrationEvent";

/* 谢拉格：山口开放后的主动迁居。圣山/蔓珠院不作为目的地。 */
export const KJ_EVENTS_MOVE: EventDef[] = [
  makeMigrationEvent({
    id: 'kjerag_move',
    country: '谢拉格',
    minYear: 1090,
    cooldownYears: 3,
    abroads: [
      {
        country: '乌萨斯', place: '乌卡边境', settlement: 'wild', label: '乌萨斯',
        transit: '你翻过山口，跟着商队走了很多天，才到乌卡边境。',
        text: '风把来路盖住了。这里离圣山已经很远。'
      },
      {
        country: '维多利亚', place: '伦蒂尼姆', settlement: 'town', label: '维多利亚',
        transit: '你搭喀兰贸易的车队下山，又换了两趟车，才到伦蒂尼姆。',
        text: '城里的汽笛声比钟声还密。'
      }
    ]
  })
];
