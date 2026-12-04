import type { EventDef } from "../../types";
import { careerIn } from "../cond";

export const EVENTS: EventDef[] = [

{
    id:'knight_try', w:6, once:true,
    cond:s => s.country==='卡西米尔' && s.age>=14 && s.age<=20 && !s.career,
    text:s => '竞技场在招侍从。管事看了你的身板，说可以试试，但先说好：摔下驮兽没人扶，死了算自己签的。',
    choices:[
      { t:'签。', r:s => { s.setCareer('骑士',0); s.add({vit:4,fame:2}); return '你签了。第一年你只负责刷马。'; } },
      { t:'不签，去当陪练', r:s => { s.setCareer('佣兵',0); s.add({vit:3}); return '陪练比侍从自由，也比侍从容易断骨头。'; } }
    ]
  },

{
    id:'arena', w:5, once:true,
    cond:s => s.country==='卡西米尔' && s.age>=16,
    text:s => '竞技场缺人。管事说，你这个身板，上去打一场，赢了够吃半年，输了也够吃半年——只要还爬得起来。',
    choices:[
      { t:'上', r:s => { s.setCareer('骑士',0); s.add({fame:6}); if (s.chance(0.3)) { s.add({vit:-8}); return '你赢了第一场，输在第二场。观众记住了你的名字，大概记了有两周。'; } s.add({wealth:3}); return '你赢了。观众在喊你的名字，那声音让你整晚没睡着。'; } },
      { t:'当赞助商底下的跑腿', r:s => { s.setCareer('商人',0); s.add({wealth:2,know:2}); return '你替人送合同、送钱、送话。你知道得太多了，但没人觉得你会说。'; } }
    ]
  },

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
    cond:s => s.country==='卡西米尔' && s.career==='骑士' && s.careerTier>=2 && s.age>=20,
    text:s => '你赢了那场比赛。第二天，报纸上说你「疑似感染」，赞助商解约，竞技场把你的名字从名单上划掉了。',
    choices:[
      { t:'当众接受检测', r:s => { s.add({fame:4,will:4}); if (s.chance(0.5)) { return '检测结果是阴性。协会发了更正，但没人读第二天的报纸。'; } s.add({fame:-4,wealth:-3}); return '结果是阳性。你被当场带走，之后再也没有回到那块场地。'; } },
      { t:'走，不解释了', r:s => { s.exile(); s.add({will:5,fame:-2,wealth:-3}); return '你没解释，收拾东西就走了。马跑了很远，你一次也没回头。'; } },
      { t:'找人「讲和」', r:s => { s.add({wealth:-4,fame:2,will:-2}); return '钱花出去了，报道撤了。你知道这不是赢，只是买到了时间。'; } }
    ]
  }
  ,

  /* ───────── 退役的骑士 ───────── */
  {
    id:'kazimierz_retire', w:6, once:true, settlement:['town'],
    cond:s => s.country==='卡西米尔' && s.career==='骑士' && s.age>=32,
    text:s => '赞助商换了人。新的经纪人把你的合同放在桌上，说这个年纪，观众想看的是「告别」。',
    choices:[
      { t:'办一场告别赛', r:s => { s.retiredFrom='骑士'; s.leaveCareer(); s.flag('retired'); s.add({wealth:3,fame:4,will:-2}); return '你在满场的掌声里离开了赛场。散场之后，看台空得很快。'; } },
      { t:'不办，直接退役', r:s => { s.retiredFrom='骑士'; s.leaveCareer(); s.flag('retired'); s.add({will:3,fame:-2,wealth:-1}); return '你没开告别赛。有人骂你不懂规矩，也有人说这才像你。'; } },
      { t:'转去带新人', r:s => { s.setCareer('佣兵',1); s.add({know:3,fame:2}); return '你去了训练场。那些年轻人看你的眼神，跟你当年看别人一样。'; } }
    ]
  },

  /* ───────── 竞技场的赌局 ───────── */
  {
    id:'kazimierz_bets', w:5, once:true, settlement:['town'],
    cond:s => s.country==='卡西米尔' && s.age>=18,
    text:s => '赛前，有人塞给你一张纸条，上面写着一个名字和一个数，说照这个买。',
    choices:[
      { t:'照买', r:s => { if (s.stats.wealth>=2) { s.add({wealth:-2}); if (s.chance(0.4)) { s.add({wealth:5}); return '你赢了。纸条上那个人确实赢了，赢得很干净。'; } return '你输了。赛后有人拍了拍你的肩，说下次还有机会。'; } s.add({will:1}); return '你连下注的钱都不够。'; } },
      { t:'把纸条交上去', r:s => { s.add({fame:2,will:1}); if (s.chance(0.3)) { s.add({vit:-4}); return '交上去的第三天，你在巷子里被人堵了。'; } return '赛场查了一批人。纸条的事没有再被提起。'; } },
      { t:'扔了，当没看过', r:s => { s.add({will:2}); return '你把纸条扔进了排水沟。那天晚上的比赛你照常看完了。'; } }
    ]
  }
  ,

  /* ───────── 陪练 ───────── */
  {
    id:'kazimierz_sparring', w:6, once:true, settlement:['town'],
    cond:s => s.country==='卡西米尔' && s.age>=16 && careerIn(['佣兵','军人'])(s),
    text:s => '竞技场后台缺陪练。管事说得很清楚：你要挨打，不许还手太重，一天结一次钱。',
    choices:[
      { t:'干', r:s => { s.add({wealth:2,vit:2,will:-1}); if (s.chance(0.3)) { s.add({vit:-4}); return '你被一记重拳打得耳鸣了一周。管事照旧付了钱。'; } return '你挨了一个月。那些骑士的手法，你摸清了大半。'; } },
      { t:'只干三天，看清楚套路就走', r:s => { s.add({know:3,fars:1}); return '你记下了他们的步法。第四天，管事说你不合适。'; } },
      { t:'不干，这活没有出路', r:s => { s.add({will:1}); return '你走了。身后传来木剑敲在护具上的声音。'; } }
    ]
  },

  /* ───────── 成名之后 ───────── */
  {
    id:'kazimierz_fame', w:6, once:true, settlement:['town'],
    cond:s => s.country==='卡西米尔' && s.career==='骑士' && s.careerTier>=2 && s.age>=24,
    text:s => '你赢了几场之后，有人开始往你手里塞东西：一份代言合同，一张写着数字的纸，和一个不太干净的名字。',
    choices:[
      { t:'签代言', r:s => { s.add({wealth:4,fame:2}); if (s.chance(0.3)) { s.add({fame:-3}); return '代言的产品出了事。记者来问的时候，你说自己只是签了个名字。'; } return '你的脸被印在了海报上。街上有人认出你。'; } },
      { t:'只比赛，不代言', r:s => { s.add({fame:1,will:3,wealth:-1}); return '你把合同退了回去。赞助商从此不再提你的名字。'; } },
      { t:'问那个名字是谁', r:s => { s.add({know:3,will:2}); if (s.chance(0.35)) { s.add({fame:-2}); return '对方笑了笑，说：你不需要知道。后来的比赛，裁判对你的判罚开始变得很严。'; } return '对方说了。你听完，把纸推了回去。'; } }
    ]
  },

  /* ───────── 感染者骑士 ───────── */
  {
    id:'kazimierz_infected_knight', w:7, once:true, settlement:['town'],
    cond:s => s.country==='卡西米尔' && s.infected && s.career==='骑士',
    text:s => '赛前的体检报告被人看见了。赛场上有人开始喊，说这块场地上不该有感染者。',
    choices:[
      { t:'照常上场', r:s => { s.add({fame:4,will:4,vit:-2}); if (s.chance(0.35)) { s.add({fame:-4}); return '你上了场。裁判在第三回合叫了停，理由是「保护选手」。'; } return '你上了场，也赢了。看台上那阵嘘声，你后来记了很久。'; } },
      { t:'退赛，把话说清楚再走', r:s => { s.add({will:3,know:2,fame:-1}); return '你退赛了。走出赛场的时候，有几个人跟着你，一直跟到门口。'; } },
      { t:'去找愿意让你上场的地方', r:s => { s.exile(); s.add({will:3,fars:2}); return '你去了另一座城。那里的场子小，但门口的告示上没写那一条。'; } }
    ]
  }
];
