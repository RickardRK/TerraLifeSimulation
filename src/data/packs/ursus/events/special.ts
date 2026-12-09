import type { EventDef } from "../../../../types";
import { atPlace, inYears } from "../../../core/cond";
import { URSUS_DISTRICTS, placesAt } from "../../../world/misc";
import { ARMIES } from "../../../core/armies";

export const URSUS_EVENTS_SPECIAL: EventDef[] = [
{
      id:'ursus_emperor_blade', settlement:['town', 'wild'], w:4, once:true,
      cond:s => s.country==='乌萨斯' && s.year>=1095 && s.age>=16 && (s.stats.vit>=66 || s.stats.arts>=70 || s.infection>=55),
      text:s => '村口那户人家被围了三天。第四天来了一队人，穿黑衣，脸上扣着面具——内卫。他们不喊话，也不听解释，只处理「高危」。其中一个抬头看了你一眼：那不是看人，是在核对名单上有没有你。',
      choices:[
        { t:'退到看不见的地方', r:s => { s.add({will:2,fame:-1}); return '你退到坡后。声音停了以后，那户人家的门还锁着。'; } },
        { t:'趁没人注意，把孩子带走', r:s => { s.add({will:4,fame:2}); if (s.chance(0.3)) { s.add({vit:-8}); s.flag('hunted'); return '你抱走了孩子。此后三年，你总觉得有一道没有表情的视线落在背后。'; } return '孩子在你家地窖里躲了两个月，后来被送去了南边。'; } },
        { t:'去告诉他们人在哪', r:s => { s.add({wealth:2,fame:-5,will:-2}); return '你说完，为首的黑衣人点了下头。当天下午，村子安静得能听见雪落。'; } }
      ]
    },
];
