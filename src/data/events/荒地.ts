import type { EventDef } from "../../types";
import { careerIn } from "../core/cond";
import { MESSENGER_ENABLED } from "../core/features";

export const EVENTS: EventDef[] = [

{
    id:'waste_caravan', w:7, once:true, pri:1,
    cond:s => s.country==='荒地' && careerIn(['信使','商人','佣兵','拾荒'])(s) && s.age>=15,
    text:s => '商队要过一段没有名字的荒地。他们还差一个会看天的人，价钱开得不低。',
    choices:[
      { t:'领路', r:s => { s.add({wealth:3,know:2,fame:2}); if (s.chance(0.2)) { s.die('在无名的荒地上，走错了最后一段路'); return '你带错了方向。'; } if (s.chance(0.2)) { s.add({vit:-5}); return '你们走出来了，但丢了两头驮兽和一个人的手指。'; } return '你把他们带出去了。到了下一个镇子，队长多给了你一份钱。'; } },
      { t:'只跟车，不带路', r:s => { s.add({wealth:1,will:1}); return '你跟着走，不问方向。有人问起，你说你也是搭车的。'; } },
      { t:'劝他们绕路', r:s => { s.add({fame:3,wealth:-2}); return '你说这条路不能走。他们商量了一夜，最后绕了。后来听说那段路上死了一支商队。'; } }
    ]
  }
  ,

  /* ───────── 拾荒 ───────── */
  {
    id:'waste_scavenge', w:7, once:true, settlement:['wild'],
    cond:s => s.country==='荒地' && s.age>=14,
    text:s => '风停之后，沙面上露出半截铁皮。这一带以前是个镇子，现在只剩下能捡的东西。',
    choices:[
      { t:'挖出来，能卖钱', r:s => { s.add({wealth:2,vit:1}); if (s.chance(0.3)) { s.add({vit:-4}); s.expose(5); return '铁皮下压着的东西不太对。你挖了一半就开始咳嗽。'; } return '你挖出三块能用的铁皮，背到集上换了些粮。'; } },
      { t:'先把附近找一遍，看有没有人', r:s => { s.add({know:2,will:2}); if (s.chance(0.25)) { s.add({fame:2}); return '你找到一个还活着的人，把他背了出来。他说不出话，只是一直抓着你的袖子。'; } return '没有人。只有几件衣服，叠得很整齐。'; } },
      { t:'不碰，绕过去', r:s => { s.add({will:1}); return '你绕了过去。回头看的时候，铁皮已经被风埋了一半。'; } }
    ]
  },

  /* ───────── 商队 ───────── */
  {
    id:'waste_join_caravan', w:7, once:true, pri:1, settlement:['wild'],
    cond:s => s.country==='荒地' && s.age>=16 && (!s.career || s.career==='流民') && !s.has('deserter'),
    text:s => '商队在补给点歇脚。领队问谁会看天、谁会修车、谁能半夜不睡。',
    choices:[
      { t:'说会看天', when: () => MESSENGER_ENABLED, r:s => { s.setCareer('信使',0); s.add({know:3,will:2}); return '领队让你第二天开始跟队。你第一次知道，天上的云分七种。'; } },
      { t:'说会修车', r:s => { s.setCareer('工匠',0); s.add({fars:2,know:2}); return '你被留在了车队后面那辆破车上。修了三天，它跑起来了。'; } },
      { t:'什么也不说，跟着走', r:s => { s.add({vit:2,will:3,wealth:-1}); return '你跟在队伍最后。没人赶你，也没人给你派活。'; } }
    ]
  }
  ,

  /* ───────── 荒地：旧城的门 ───────── */
  {
    id:'waste_old_city', w:6, once:true, settlement:['wild'],
    cond:s => s.country==='荒地' && s.age>=18,
    text:s => '沙里露出来一扇门，门后是整座城。没有天灾，也没有人——像是所有人一起走了，没来得及关门。',
    choices:[
      { t:'进去看看', r:s => { s.add({know:3,wealth:2}); if (s.chance(0.3)) { s.add({vit:-4}); s.expose(5); return '城里的空气不对。你拿了些东西就出来了，之后咳了一个月。'; } return '你在一间屋里找到整柜的书，和一把还能用的钥匙。'; } },
      { t:'在门口做个记号，回去叫人', r:s => { s.add({fame:2,will:2}); return '你带了三个人回来。第二次去的时候，门已经埋了一半。'; } },
      { t:'不进，绕开', r:s => { s.add({will:1,know:1}); return '你绕了过去。风把那扇门慢慢盖上了。'; } }
    ]
  }
  ,

  /* ───────── 荒地：水 ───────── */
  {
    id:'waste_water', w:8, once:true, pri:1,
    cond:s => s.country==='荒地' && s.age>=12,
    text:s => '水囊见了底。最近的井在两天脚程外，可这两天风大，走不走得过去没人敢说。',
    choices:[
      { t:'现在就走', r:s => { s.add({vit:-2,will:2,fars:1}); if (s.chance(0.25)) { s.add({vit:-4}); return '你走到了。井边躺着两具干尸，水是干净的。'; } return '你走到了。打满水回来的时候，天还没黑。'; } },
      { t:'等风小一点', r:s => { s.add({will:3}); if (s.chance(0.3)) { s.add({vit:-3,wealth:-1}); return '风没停。你们靠着一只驮兽的血撑了三天。'; } return '第二天风停了。你走得很轻松，井边排队的人不多。'; } },
      { t:'跟别人的车队买水', r:s => { s.add({wealth:-2,know:1}); return '你用一半的干粮换了两囊水。对方说这价已经很客气。'; } }
    ]
  },

  /* ───────── 荒地：沙暴 ───────── */
  {
    id:'waste_sandstorm', w:8, once:true, pri:1,
    cond:s => s.country==='荒地' && s.age>=10,
    text:s => '天边那道墙一样的东西在往这边推。老人说这不是沙暴，是沙暴上面还压着源石尘。',
    choices:[
      { t:'把车围成一圈，躲中间', r:s => { s.add({know:2,will:2}); if (s.chance(0.2)) { s.add({vit:-3}); s.expose(6); return '车围住了，可尘还是钻进来。你在里面咳了三天。'; } return '你们躲过去了。沙退之后，车顶上积了一层灰白的东西。'; } },
      { t:'往低处走，找背风的沟', r:s => { s.add({fars:2,vit:-1}); return '沟里挤了十几号人，谁也没说话。天亮时，有人再没站起来。'; } },
      { t:'赌一把，往前冲', r:s => { s.add({vit:-3,fame:1}); if (s.chance(0.35)) { s.add({vit:-6}); return '你冲出去了，代价是半张脸和一只耳朵。'; } return '你冲在了沙前面。后面的人没跟上。'; } }
    ]
  },

  /* ───────── 荒地：捡到的东西 ───────── */
  {
    id:'waste_find', w:7, once:true, pri:1,
    cond:s => s.country==='荒地' && s.age>=12 && (careerIn(['拾荒', '流民'])(s) || !s.career),
    text:s => '沙里露出半截铁箱，锁是坏的。撬开之后，里面是一沓没拆过的信和一块干硬的东西——不像吃的。',
    choices:[
      { t:'信拿去卖', r:s => { s.add({wealth:3,know:1}); return '收信的人翻了两页，给了你一个不错的价。他没说信里写了什么。'; } },
      { t:'自己拆开看', r:s => { s.add({know:3,fars:1}); return '信是写给一个矿上的女人的，写了七年。最后一封没写完，断了在半句话上。'; } },
      { t:'原样埋回去', r:s => { s.add({will:3}); return '你把箱子埋回去了，堆了个小土包。走的时候没回头。'; } }
    ]
  }
];
