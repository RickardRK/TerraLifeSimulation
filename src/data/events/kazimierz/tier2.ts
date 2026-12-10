import type { EventDef } from "../../../types";
import { careerIn, inYears } from "../../core/cond";

/* 卡西米尔事件：KZ_EVENTS_TIER2。id 与顺序由 index.ts 固定。 */

export const KZ_EVENTS_TIER2: EventDef[] = [
{
    id:'kazimierz_contract', w:7, once:true, pri:1,
    cond:s => s.country==='卡西米尔' && careerIn(['骑士','佣兵'])(s) && s.age>=16,
    text:s => '赞助商把合同推过来。他说输赢都一样，只要「打得好看」，然后往你杯子里倒了酒。',
    choices:[
      { t:'签', r:s => { s.add({wealth:4,fame:2,will:-2}); return '你签了。第一场你明明能赢，却在第三回合「意外」失手。观众很满意。'; } },
      { t:'不签', r:s => { s.add({will:3,wealth:-1}); return '你把合同推了回去。他说可惜，然后去找了排在你后面的人。'; } },
      { t:'撕了，打真的', r:s => { s.add({fame:6,will:4}); if (s.chance(0.35)) { s.add({vit:-9}); return '你赢了那场，也断了三根肋骨。赞助商在包厢里鼓了掌，笑得很真。'; } return '你打出了自己最好的一场。没人再提合同的事。'; } },
      { t:'把合同给对手的经纪人看', r:s => { s.add({fame:3,will:2}); if (s.chance(0.3)) { s.add({wealth:-2,fame:-2}); return '对手把这件事捅了出去。赞助商没再找你，竞技场的入场名单也把你划掉了。'; } return '两家赞助商互相压价，你的分成反而涨了一截。'; } }
    ]
  },

{
    id:'kazimierz_agent', w:8, once:true, pri:1,
    cond:s => s.country==='卡西米尔' && s.career==='竞技经纪' && s.age>=18,
    text:s => '你在训练场外看了三天，最后签下的不是名骑士，是个十九岁、左臂有旧伤、连护具都要借的小子。他管你叫「先生」。',
    choices:[
      { t:'先让他打几场小的', r:s => { s.add({wealth:2,know:3}); return '他赢了两场、输了一场。第三场你押了全部积蓄，赢回来了。'; } },
      { t:'包装他，直接推上大场', r:s => { s.add({wealth:4,fame:3}); if (s.chance(0.4)) { s.add({vit:-2,wealth:-4}); return '大场第一轮他就被碾压了。观众记住了他的脸，也记住了他倒下时的样子。'; } return '他居然赢了。看台上有人问这小孩是谁，你把名片递了过去。'; } },
      { t:'跟他说实话：你会死在这上面', r:s => { s.add({will:4,fame:1}); return '他听完，说他知道。他说他家里还有两个妹妹。你没再劝。'; } }
    ]
  },

{
    id:'kazimierz_slander', w:5, once:true,
    cond:s => s.country==='卡西米尔' && s.career==='骑士' && s.careerTier>=2 && s.year-(s.careerSince||s.year)>=6,
    text:s => '你赢了那场比赛。第二天，报纸上说你「疑似感染」，赞助商解约，竞技场把你的名字从名单上划掉了。',
    choices:[
      { t:'当众接受检测', r:s => { s.add({fame:4,will:4}); if (s.chance(0.5)) { return '检测结果是阴性。协会发了更正，但没人读第二天的报纸。'; } s.add({fame:-4,wealth:-3}); return '结果是阳性。你被当场带走，之后再也没有回到那块场地。'; } },
      { t:'走，不解释了', r:s => { s.exile(); s.add({will:5,fame:-2,wealth:-3}); return '你没解释，收拾东西就走了。马跑了很远，你一次也没回头。'; } },
      { t:'找人「讲和」', r:s => { s.add({wealth:-4,fame:2,will:-2}); return '钱花出去了，报道撤了。你知道这不是赢，只是买到了时间。'; } }
    ]
  },

{
    id:'kazimierz_fame', w:6, once:true, settlement:['town'],
    cond:s => s.country==='卡西米尔' && s.career==='骑士' && s.careerTier>=2 && s.year-(s.careerSince||s.year)>=10,
    text:s => '你赢了几场之后，有人开始往你手里塞东西：一份代言合同，一张写着数字的纸，和一个不太干净的名字。',
    choices:[
      { t:'签代言', r:s => { s.add({wealth:4,fame:2}); if (s.chance(0.3)) { s.add({fame:-3}); return '代言的产品出了事。记者来问的时候，你说自己只是签了个名字。'; } return '你的脸被印在了海报上。街上有人认出你。'; } },
      { t:'只比赛，不代言', r:s => { s.add({fame:1,will:3,wealth:-1}); return '你把合同退了回去。赞助商从此不再提你的名字。'; } },
      { t:'问那个名字是谁', r:s => { s.add({know:3,will:2}); if (s.chance(0.35)) { s.add({fame:-2}); return '对方笑了笑，说：你不需要知道。后来的比赛，裁判对你的判罚开始变得很严。'; } return '对方说了。你听完，把纸推了回去。'; } }
    ]
  },

{
    id:'kazimierz_infected_knight', w:7, once:true, settlement:['town'],
    cond:s => s.country==='卡西米尔' && s.infected && s.career==='骑士' && inYears(1095,1103)(s),
    text:s => '赛前的体检报告被人看见了。赛场上有人开始喊，说这块场地上不该有感染者。',
    choices:[
      { t:'照常上场', r:s => { s.add({fame:4,will:4,vit:-2}); if (s.chance(0.35)) { s.add({fame:-4}); return '你上了场。裁判在第三回合叫了停，理由是「保护选手」。'; } return '你上了场，也赢了。看台上那阵嘘声，你后来记了很久。'; } },
      { t:'退赛，把话说清楚再走', r:s => { s.add({will:3,know:2,fame:-1}); return '你退赛了。走出赛场的时候，有几个人跟着你，一直跟到门口。'; } },
      { t:'去找愿意让你上场的地方', r:s => { s.exile(); s.add({will:3,fars:2}); return '你去了另一座城。那里的场子小，但门口的告示上没写那一条。'; } }
    ]
  }
];
