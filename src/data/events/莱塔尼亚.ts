import type { EventDef } from "../../types";
import { careerIn } from "../core/cond";

export const EVENTS: EventDef[] = [

{
    id:'leithanien_exam', w:7, once:true, pri:1,
    cond:s => s.country==='莱塔尼亚' && s.age>=12 && s.age<=24 && ['学者','术师','乐师'].includes(s.career || '学者'),
    text:s => '学院的大门开着，台阶上全是背书的人。有人背到一半哭了，然后接着背。',
    choices:[
      { t:'考', r:s => { s.add({know:5,will:2}); if (s.chance(0.3)) { s.add({arts:4}); return '你考上了，而且是公费。信寄回家的那天，母亲把它读了三遍。'; } return '你差了十一分。榜下有人笑，有人蹲在地上不起来。'; } },
      { t:'不考了，去当学徒', r:s => { s.setCareer('工匠',0); s.add({know:3,wealth:1}); return '你去了工坊。师傅说，手比脑子实在。'; } },
      { t:'走选帝侯的门路', r:s => { if (s.stats.wealth>=3) { s.add({wealth:-3,fame:4}); return '一封推荐信换了一个名额。你坐在考场里，知道这张卷子其实已经批过了。'; } s.add({will:3}); return '你没有那份家底。你在台阶上坐了一下午，然后把书卖了。'; } }
    ]
  },

{
    id:'leithanien_tower', w:7, once:true, pri:1,
    cond:s => s.country==='莱塔尼亚' && careerIn(['术师','学者'])(s) && s.age>=18,
    text:s => '高塔的实验室半夜炸了。第一个赶到的守夜人说，那声音不像爆炸，像有什么东西被吸了进去。',
    choices:[
      { t:'进去抢资料', r:s => { s.add({know:5,arts:3}); if (s.chance(0.35)) { s.add({vit:-8}); s.expose(10); return '资料抢出来了，你的左耳从此听不见高音。'; } return '你抱出了一整箱笔记。后来那些笔记救了三个做同样实验的人。'; } },
      { t:'先报警，等专业的人来', r:s => { s.add({will:2,know:2}); return '你站在警戒线外面，看他们抬出两个盖着布的东西。'; } },
      { t:'冲进去把人拖出来', r:s => { s.add({fame:5,will:4,vit:-4}); s.expose(6); return '你拖出来两个人。第三个没能拖动。'; } }
    ]
  },

{
    id:'leithanien_bastard', w:5, once:true,
    cond:s => s.country==='莱塔尼亚' && s.age>=14 && (careerIn(['学者', '术师'])(s)||s.career==='乐师'),
    text:s => '家族的人终于找上门。他们说，看在你天赋的份上，可以给你一个名字、一间琴房，条件是别再提你母亲。',
    choices:[
      { t:'接受', r:s => { s.add({wealth:4,fame:3,will:-3}); return '你搬进了那栋房子。房子很大，你只用了最小的那一间。'; } },
      { t:'拒绝', r:s => { s.add({will:5,know:2,wealth:-2}); return '你把门关上了。第二天，你的名字从学院的资助名单里消失了。'; } },
      { t:'当着他们的面弹完一首', r:s => { s.add({arts:4,fame:4,will:2}); if (s.chance(0.3)) { s.add({wealth:-2}); return '你弹完了，一句话没说。他们走的时候，谁也没提条件。'; } return '你弹到一半停了。他们说：果然还是那女人的孩子。'; } }
    ]
  }
  ,

  /* ───────── 琴房里的术式 ───────── */
  {
    id:'leithanien_music', w:7, once:true, settlement:['town'],
    cond:s => s.country==='莱塔尼亚' && s.age>=14,
    text:s => '老师让你在琴房里练一个音，练到它「能立起来」。你弹了一个下午，那个音始终是散的。',
    choices:[
      { t:'继续练', r:s => { s.add({arts:4,know:2,will:2}); return '练到第七天，那个音终于立住了。老师听完，只说：再来一次。'; } },
      { t:'换个方法，把乐理翻出来看', r:s => { s.add({know:4,arts:1}); return '你翻了三天谱子，找到一处别人没提过的记号。老师说这不规矩，但没有否定。'; } },
      { t:'放弃，改学别的', r:s => { s.add({know:2,will:-1}); return '你把琴盖上了。老师没有留你。'; } }
    ]
  },

  /* ───────── 选帝侯的征收 ───────── */
  {
    id:'leithanien_elector', w:6, once:true, settlement:['town','wild'],
    cond:s => s.country==='莱塔尼亚' && s.age>=16,
    text:s => '选帝侯的人来收「术式税」。他们说这不是钱的事，是看你还认不认这顶冠。',
    choices:[
      { t:'交', r:s => { s.add({wealth:-2,will:1}); return '你交了。收据上盖着一个你不认识的纹章。'; } },
      { t:'不交，把凭证翻出来给他们看', r:s => { s.add({know:3,will:2}); if (s.chance(0.3)) { s.add({wealth:-4}); return '他们说你那张凭证过期了，罚了两倍。'; } return '他们把册子翻了三遍，最后走了。'; } },
      { t:'替整条街垫上', r:s => { if (s.stats.wealth>=4) { s.add({wealth:-4,fame:3}); return '你替七户人家垫了。那年冬天，整条街都记着这件事。'; } s.add({will:1,fame:1}); return '你摸了摸钱袋，只够自己那份。'; } }
    ]
  },

  /* ───────── 高塔的名额 ───────── */
  {
    id:'leithanien_tower_place', w:6, once:true, settlement:['town'],
    cond:s => s.country==='莱塔尼亚' && s.age>=16 && s.stats.arts>=50,
    text:s => '高塔今年放了两个名额，全城适龄的人都去了。报名处的桌子后面坐着三个人，从头到尾没抬过头。',
    choices:[
      { t:'按规矩考', r:s => { s.add({arts:2,know:2}); if (s.chance(0.35)) { s.add({fame:3}); s.setCareer('术师',0); return '你考进去了。名单贴出来那天，你母亲在门口站了很久。'; } return '你没进。第二年，你听说那两个名额早就定好了。'; } },
      { t:'托人递话', r:s => { if (s.stats.wealth>=3) { s.add({wealth:-3,fame:1}); if (s.chance(0.4)) { s.setCareer('术师',0); return '话递进去了。你考得一般，但进去了。'; } return '钱花了，人没见着。'; } s.add({will:1}); return '你凑不出打点的钱。'; } },
      { t:'不考了，去当乐师', r:s => { s.setCareer('乐师',0); s.add({know:2,will:2}); return '你去了乐队。有人说这是退而求其次，你不这么想。'; } }
    ]
  }
  ,

  /* ───────── 链：宫廷乐长 ───────── */
  {
    id:'chain_leithanien_court', w:6, once:true, pri:1,
    cond:s => s.country==='莱塔尼亚' && s.career==='乐师' && s.careerTier>=2 && s.stats.arts>=56 && s.age>=28,
    text:s => '宫廷要一个能在宴会上单独弹一段的人。有人推荐了你，也有人等着看你出丑。',
    choices:[
      { t:'弹自己写的', r:s => { s.add({arts:4,fame:4,will:2}); if (s.chance(0.4)) { s.careerTier = 3; s.flag('court_musician'); return '你弹完了。席上没人说话，女皇先鼓了掌。'; } return '你弹完了。掌声有，但不算热烈。'; } },
      { t:'弹他们想听的', r:s => { s.add({fame:2,wealth:3,will:-1}); return '你弹了他们想听的。有人当场记下了你的名字。'; } },
      { t:'推掉，说自己不配', r:s => { s.add({will:2,know:1}); return '你推了。推荐你的人很失望，你倒是睡得着了。'; } }
    ]
  },

  /* ───────── 链：高塔的一席 ───────── */
  {
    id:'chain_leithanien_tower', w:6, once:true, pri:1,
    cond:s => s.country==='莱塔尼亚' && s.career==='术师' && s.careerTier>=2 && s.stats.arts>=60 && s.age>=30,
    text:s => '高塔要在评议会上补一席。有人递来一份提案，说只要你愿意签，这一席就是你的。',
    choices:[
      { t:'签了', r:s => { s.add({arts:3,fame:3,wealth:2}); s.careerTier = 3; s.flag('tower_seat'); return '你签了。那一席归你，提案归别人。'; } },
      { t:'不签，自己把术式做出来', r:s => { s.add({arts:5,know:3,will:3}); if (s.chance(0.4)) { s.careerTier = 3; s.flag('tower_seat'); return '术式立住了。评议会上没有人再提那份提案。'; } return '术式在最后一刻散了。你被记成「不合作」。'; } },
      { t:'不参与', r:s => { s.add({will:2}); return '你没去。那一席给了另一个人，他后来很少下楼。'; } }
    ]
  }
];
