import type { EventDef } from "../../../../types";
import { atPlace } from "../../../cond";
import { URSUS_DISTRICTS, placesAt } from "../../../misc";
import { ARMIES } from "../../../armies";

/* 乌萨斯事件：族群与萨卡兹（黑蛇、族裔、仇恨）（3 个事件） */
export const URSUS_EVENTS_ETHNIC: EventDef[] = [
{
      id:'ursus_black_snake', w:4, once:true,
      cond:s => s.country==='乌萨斯' && s.year>=1090 && s.age>=14 && (s.career==='整合运动' || s.has('saw_black_snake')),
      text:s => '你在说话，可那句话不是你想说的。它很稳，很有耐心，像蛇在草里挪动。',
      choices:[
        { t:'别让它继续替你说话', r:s => { s.add({will:5,vit:-2}); return '声音停了，但你整夜没敢合眼。'; } },
        { t:'顺着它说下去，看它到底要什么', r:s => { s.add({arts:4,will:-3}); return '你顺着说了下去。它给你看了一点东西：一场下了很多年的雪，一场还没烧起来的火。然后它满意地安静了。'; } },
        { t:'去找人驱它', r:s => { s.add({know:3,fame:1}); if (s.chance(0.3)) { s.add({fame:-2}); return '请来的萨满没敢说话，只是把火灰撒在你门口，走了。'; } return '明白人告诉你，想要对抗它，要有强大的意志。'; } }
      ]
    },
{
      id:'ursus_ethnic', w:7, once:true,
      cond:s => s.country==='乌萨斯' && s.race.n!=='乌萨斯' && s.age>=14,
      text:s => '你的证件上写着「乌萨斯国民」。街上的人不这么叫你，他们叫你「异族」——按他们的说法，乌萨斯是两个词：一个是国民，一个是民族。你只占前一个。',
      choices:[
        { t:'去办一张更硬的身份证明', r:s => { s.add({wealth:-2,know:3,will:1}); return '你跑了几趟，最后拿到一张盖了三个章的纸。它没用，但你带在身上。'; } },
        { t:'换个街区住', r:s => { s.add({wealth:-2,fars:2,fame:1}); return '新街区的人也不热情，但至少没人天天把这个词挂在嘴上。'; } },
        { t:'回他一句', r:s => { s.add({fame:2,will:2}); if (s.chance(0.35)) { s.add({vit:-4,fame:-2}); return '对方动了手。最后是你们两个都被带去局里，只有你被记了名字。'; } return '你回了一句。对方愣了一下，没接话，走了。'; } },
        { t:'记住那张脸', r:s => { s.add({will:3,fars:1}); return '你没说话，只是记住了他的脸、他的靴子和他的门牌号。这种东西你记得住很多。'; } }
      ]
    },
{
      id:'ursus_sarkaz_hate', w:8, once:true,
      cond:s => s.country==='乌萨斯' && s.race.n==='萨卡兹' && s.age>=10,
      text:s => '墙上的告示换了新的，上面写着「清除潜伏的祸根」。当天夜里，隔壁那家萨卡兹的窗户被砸了，没人报官。',
      choices:[
        { t:'把旧证件都烧了', r:s => { s.add({will:3,know:2,fame:-1}); return '你烧了一整夜。灰烬里还有没烧干净的图案，你用脚碾碎了。'; } },
        { t:'搬走，往萨卡兹多的地方去', r:s => { s.exile(); s.add({will:2,wealth:-3}); return '你们搬走了。新地方也不太平，但至少没人天天在你门口写东西。'; } },
        { t:'去把告示撕了', r:s => { s.add({fame:-2,will:5}); if (s.chance(0.4)) { s.add({vit:-6}); return '你撕了。第二天告示贴了两张，你被叫去问话，回来时少了两颗牙。'; } return '你撕了。有人看见了，什么也没说，第二天早上又贴上新的。'; } }
      ]
    }
];
