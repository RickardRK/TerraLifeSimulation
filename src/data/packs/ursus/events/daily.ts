import type { EventDef } from "../../../../types";
import { atPlace, careerIn } from "../../../core/cond";
import { URSUS_DISTRICTS, placesAt } from "../../../world/misc";
import { makeMigrationEvent } from "../../../world/migrationEvent";
import { ARMIES } from "../../../core/armies";

export const URSUS_EVENTS_DAILY: EventDef[] = [
makeMigrationEvent({
      id: 'ursus_move',
      country: '乌萨斯',
      cooldownYears: 3,
      abroads: [
        { country: '维多利亚', place: '伦蒂尼姆', settlement: 'town', label: '维多利亚',
          transit: '你先南下到边境，再搭商队的车，绕了很久才到伦蒂尼姆。',
          text: '回头的时候，雪已经化成了雨。' },
        { country: '卡西米尔', place: '卡瓦莱利亚基', settlement: 'town', label: '卡西米尔',
          transit: '你沿边境换了两次车，又在哨卡排了半天队，才进大骑士领。',
          text: '竞技场的灯比雪亮，街上的人说话带着另一种口音。' }
      ]
    }),
{
      id:'season_thaw', settlement:['town', 'wild'], w:5, once:true, season:[0], climate:['cold'],
      cond:s => s.age>=12,
      text:s => '开春的路全化成了泥。前面一辆车的轮子陷进去了，车夫在骂，后面堵了很长一串。',
      choices:[
        { t:'下去帮着推', r:s => { s.add({vit:2,fame:2,will:1}); return '你们一起把车推了出来。车夫道了谢，塞给你一块干粮。'; } },
        { t:'绕路走', r:s => { s.add({fars:2,know:1}); return '你绕了一大圈，到镇上时天已经黑了。'; } },
        { t:'趁乱搭车', r:s => { if (s.stats.wealth>=1) { s.add({wealth:-1,know:1}); return '你付了钱，坐在车尾。一路颠得骨头疼。'; } s.add({will:1}); return '你摸了摸口袋，还是自己走吧。'; } }
      ]
    },
{
      id:'season_storm', settlement:['town', 'wild'], w:5, once:true, season:[1], climate:['temperate','warm','hot','ocean'],
      cond:s => s.age>=10,
      text:s => '雨下了三天，屋顶开始漏水。邻居家的孩子跑来敲门，说他家的墙塌了一角。',
      choices:[
        { t:'过去帮忙', r:s => { s.add({vit:1,fame:3,will:2}); return '你们用木板和绳子撑了一夜。第二天，墙没再塌。'; } },
        { t:'先把自家的盆摆好', r:s => { s.add({will:-1,know:1,wealth:1}); return '你把所有能接水的东西都摆了出来。隔壁的事，你后来听说他们自己修好了。'; } },
        { t:'带他们去别处躲', r:s => { s.add({fame:2,fars:1,wealth:-1}); return '你带着两家人去了地势高的地方。雨停以后回来，房子还在，东西没了一半。'; } }
      ]
    },
{
      id:'season_harvest', settlement:['town', 'wild'], w:5, once:true, season:[2], climate:['temperate','warm'],
      cond:s => s.age>=12,
      text:s => '打场的季节缺人手。有人在地头喊，管饭，给一半工钱。',
      choices:[
        { t:'去干几天', r:s => { s.add({vit:2,wealth:2,will:1}); return '你干了六天，手上全是泡。拿到钱的时候，觉得值。'; } },
        { t:'要全份工钱', r:s => { s.add({will:2,fame:-1}); if (s.chance(0.3)) { s.add({wealth:-1}); return '人家不要你了。你在地头站了一会儿，走了。'; } return '他想了想，答应了。剩下的人看你的眼神不太一样。'; } },
        { t:'不去，在家歇着', r:s => { s.add({will:1,vit:1}); return '你没去。那几天连着下雨，地里的人都在骂。'; } }
      ]
    },
{
      id:'season_cold', settlement:['town', 'wild'], w:6, once:true, season:[3], climate:['cold','temperate'],
      cond:s => s.age>=10,
      text:s => '今年冬天比往年冷。柴价翻了一倍，有人开始拆自家的篱笆。',
      choices:[
        { t:'把柴分一些给邻居', roles:['civilian','student','noble','infected','retired'], r:s => { s.add({fame:2,will:2,wealth:-1}); return '你分了三捆出去。那个冬天，你家烧得比往年短，但没有一天彻底断过。'; } },
        { t:'提前囤柴', r:s => { s.add({wealth:-2,know:1,will:1}); return '你在入冬前把柴房塞满了。后来柴价又涨了一轮，你庆幸了好几天。'; } },
        { t:'去城里找活干，熬过这几个月', r:s => { s.add({fars:2,will:1,wealth:1}); if (s.chance(0.3)) { s.add({vit:-3}); return '城里的活不好找。你在街上冻了两天，最后在一家酒馆刷了半个月盘子。'; } return '你在城里找了份零活，一直干到开春。'; } }
      ]
    },
{
      id:'season_ursus_snow', w:6, once:true, season:[3],
      cond:s => s.country==='乌萨斯' && s.age>=12,
      text:s => '雪封了路。往镇上去的那条道整整一周没人走过，有人在自家门口挖了条沟，怕屋顶压塌。',
      choices:[
        { t:'跟着去铲路', r:s => { s.add({vit:2,fame:2,will:1}); if (s.chance(0.25)) { s.add({vit:-4}); return '你铲了两天，手冻裂了口子。路通的那天，第一辆过去的车是运粮的。'; } return '你们把路铲开了。镇上的人说，今年总算没断粮。'; } },
        { t:'待在家里烧柴', r:s => { s.add({wealth:-1,will:1,vit:1}); return '你把柴省着烧。窗外的雪一直没停。'; } },
        { t:'去看独居的那几户', r:s => { s.add({fame:3,will:2,wealth:-1}); if (s.chance(0.2)) { s.add({will:-1}); return '有一户已经没动静了。你把门撞开的时候，屋里的火早就灭了。'; } return '你走了六户，都还在。最后一户的老人给你倒了半杯热水。'; } }
      ]
    }
];
