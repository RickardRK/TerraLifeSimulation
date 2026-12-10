import type { EventDef } from "../../../types";
import { careerIn } from "../../core/cond";

/* 卡西米尔事件：KZ_EVENTS_TIER1。id 与顺序由 index.ts 固定。 */

export const KZ_EVENTS_TIER1: EventDef[] = [
{
    id:'knight_try', w:6, once:true,
    cond:s => s.country==='卡西米尔' && s.age>=14 && s.age<=20 && !s.career,
    text:s => '竞技场在招侍从。管事看了你的身板，说可以试试，但先说好：摔下驮兽没人扶，死了算自己签的。',
    choices:[
      { t:'签。', r:s => { s.flag('kz_knight_t1'); s.setCareer('骑士',0); s.add({vit:4,fame:2}); return '你签了。第一年你只负责刷马。'; } },
      { t:'不签，去训练场当陪练', r:s => { s.setCareer('竞技经纪',0); s.add({vit:3}); return '陪练比侍从自由，也比侍从容易断骨头。'; } }
    ]
  },

{
    id:'arena', w:5, once:true,
    cond:s => s.country==='卡西米尔' && s.age>=16 && !s.career,
    text:s => '竞技场缺人。管事说，你这个身板，上去打一场，赢了够吃半年，输了也够吃半年——只要还爬得起来。',
    choices:[
      { t:'上', r:s => { s.flag('kz_knight_t1'); s.setCareer('骑士',0); s.add({fame:6}); if (s.chance(0.3)) { s.add({vit:-8}); return '你赢了第一场，输在第二场。观众记住了你的名字，大概记了有两周。'; } s.add({wealth:3}); return '你赢了。观众在喊你的名字，那声音让你整晚没睡着。'; } },
      { t:'去赞助商的公司跑腿', r:s => { s.setCareer('公司职员',0); s.add({wealth:2,know:2}); return '你替人送合同、送钱、送话。你知道得太多了，但没人觉得你会说。'; } }
    ]
  },

{
    id:'kazimierz_sparring', w:6, once:true, settlement:['town'],
    cond:s => s.country==='卡西米尔' && s.age>=16 && careerIn(['竞技经纪'])(s),
    text:s => '训练场缺陪练。管事说得很清楚：你要挨打，不许还手太重，一天结一次钱。',
    choices:[
      { t:'干', r:s => { s.add({wealth:2,vit:2,will:-1}); if (s.chance(0.3)) { s.add({vit:-4}); return '你被一记重拳打得耳鸣了一周。管事照旧付了钱。'; } return '你挨了一个月。那些骑士的手法，你摸清了大半。'; } },
      { t:'只干三天，看清楚套路就走', r:s => { s.add({know:3,fars:1}); return '你记下了他们的步法。第四天，管事说你不合适。'; } },
      { t:'不干，这活没有出路', r:s => { s.add({will:1}); return '你走了。身后传来木剑敲在护具上的声音。'; } }
    ]
  }
];
