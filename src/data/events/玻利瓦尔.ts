import type { EventDef } from "../../types";
import { careerIn } from "../core/cond";

export const EVENTS: EventDef[] = [

{
    id:'bolivar_village', settlement:['town', 'wild'], w:9, once:true, pri:1,
    cond:s => s.country==='玻利瓦尔' && careerIn(['农人','流民'])(s) && s.age>=12,
    text:s => '两拨人来村里收粮，一拨穿旧军装，一拨穿新军装。他们都说自己是来保护你们的。',
    choices:[
      { t:'都交一点，图个太平', r:s => { s.add({wealth:-4,will:1}); return '你交了两份。冬天靠挖野菜过。'; } },
      { t:'一粒都不给', r:s => { s.add({fame:4,will:4}); if (s.chance(0.35)) { s.add({vit:-6,wealth:-2}); return '他们把粮仓烧了。你被按在地上，看着火。'; } return '他们走了。村里那年冬天饿死了两个老人，但没有一个人被带走。'; } },
      { t:'跟着走一拨', r:s => { s.setCareer('军人',0); s.add({wealth:1,fame:1}); return '你跟着旧军装走了。发的第一双靴子是从死人脚上脱下来的。'; } }
    ]
  },

{
    id:'bolivar_guerrilla', w:8, once:true, pri:1,
    cond:s => s.country==='玻利瓦尔' && s.career==='游击队员' && s.age>=15,
    text:s => '补给断了四天。山下那个村子的粮仓是满的，村长昨天还给你们送过水。',
    choices:[
      { t:'下山「征用」', r:s => { s.add({fame:-2,will:1,wealth:1}); if (s.chance(0.3)) { s.add({vit:-6}); return '村长挡在仓门口。有人先开了火，是谁，没人说得清。粮拉走了，村子也空了。'; } return '粮拉走了。村长没说话，只是从此不再送水。'; } },
      { t:'不吃这一口，再撑两天', r:s => { s.add({will:5,vit:-4}); if (s.chance(0.2)) { s.die('饿死在补给线上'); return '第五天，你们没等到补给。'; } return '第三天夜里，补给到了。你要他们先给村里送一袋。'; } },
      { t:'带人走，往南找新的落脚点', r:s => { s.exile(); s.add({will:3,wealth:-2}); return '你们往南走了。村子还在，你们不在。'; } }
    ]
  }
  ,

  /* ───────── 联合政府的征兵 ───────── */
  {
    id:'bolivar_junta_draft', w:7, once:true, pri:1, settlement:['town','wild'],
    cond:s => s.country==='玻利瓦尔' && s.age>=16 && s.age<=30 && (!s.career || s.career==='流民') && !s.has('deserter'),
    text:s => '联合政府的人来招兵。他们说得很明白：钱是寡头出的，军饷按月发，装备是国外买的新货。',
    choices:[
      { t:'签，当职业军人', roles:['civilian','student','noble','infected','retired'], r:s => { s.setCareer('军人',0); s.add({vit:3,wealth:2}); return '你签了。发下来的靴子是新的，尺码不太对。'; } },
      { t:'不签，去自治州找活', r:s => { s.exile(); s.add({fars:2,will:2,wealth:-1}); return '你往自治州走。路上遇到三拨人，问了三次你是哪边的。'; } },
      { t:'不签，跟着「真正玻利瓦尔人」走', r:s => { s.setCareer('游击队员',0); s.flag('rebel'); s.add({fame:2,will:3,wealth:-1}); return '你跟着他们进了山。他们没有军饷，只有一句话：这块地是我们的。'; } }
    ]
  },

  /* ───────── 国民警备队 ───────── */
  {
    id:'bolivar_guard', w:6, once:true, settlement:['town'],
    cond:s => s.country==='玻利瓦尔' && s.age>=19 && careerIn(['军人','佣兵'])(s),
    text:s => '国民警备队的人来挑人。他们不看你打过什么仗，只看你听不听话。',
    choices:[
      { t:'去', r:s => { s.add({fame:2,wealth:1,will:-1}); s.careerTier = Math.min(3, s.careerTier+1); return '你被选上了。警备队的制服比军队的干净，活也更脏。'; } },
      { t:'不去，留在原部队', roles:['soldier'], r:s => { s.add({will:2}); return '你没去。名单上换了一个名字，那个人后来没再出现过。'; } },
      { t:'把这事告诉山上的人', r:s => { s.flag('informer'); s.add({will:3,fame:-2}); if (s.chance(0.35)) { s.add({vit:-5}); return '消息走漏了。你被叫去问了两天，出来的时候少了一颗牙。'; } return '你找了个赶集的日子，把话带了出去。'; } }
    ]
  },

  /* ───────── 停电的街区 ───────── */
  {
    id:'bolivar_blackout', w:6, once:true, settlement:['town'],
    cond:s => s.country==='玻利瓦尔' && s.age>=14,
    text:s => '这一片又停电了。说是线路被烧了，也说不上是没人修还是没钱修。天黑之后，整条街只剩几盏灯。',
    choices:[
      { t:'自己爬上去修', r:s => { s.add({fars:2,know:2}); if (s.chance(0.3)) { s.add({vit:-4}); return '你被电了一下，从梯子上滑下来。手麻了一整晚。'; } return '你接好了两根线。那一段街亮了三天，然后又黑了。'; } },
      { t:'凑钱买台发电机', r:s => { if (s.stats.wealth>=3) { s.add({wealth:-3,fame:2}); return '发电机抬进了院子。从此晚上能听见它响，也闻得见油味。'; } s.add({will:1}); return '你挨家问了一圈，凑不出这个数。'; } },
      { t:'忍着，早点睡', r:s => { s.add({will:1}); return '你摸黑躺下。隔壁的孩子在哭，哭了很久。'; } }
    ]
  }
];
