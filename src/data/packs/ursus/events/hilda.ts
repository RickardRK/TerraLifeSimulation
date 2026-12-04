import type { EventDef } from "../../../../types";
import { atPlace, inYears } from "../../../cond";
import { URSUS_DISTRICTS, placesAt } from "../../../misc";
import { ARMIES } from "../../../armies";

/* 乌萨斯事件：希尔达追随者（入伙、迁徙、守夜、王国、离散、1101 北上）（11 个事件） */
export const URSUS_EVENTS_HILDA: EventDef[] = [
    {
      id:'hilda_join', w:9, once:true, pri:2,
      cond:s => s.country==='乌萨斯' && s.infected && inYears(1101, 1103)(s) && s.age>=16 && (s.birthCountry==='乌萨斯' || s.year - (s.lastMoveYear || 0) >= 3) &&
                atPlace(['远北矿区', '乌卡边境', '苔原', '新城', '泽尔格勒', '乡下', '无名村庄', '无名小镇', '某座移动城市'])(s) &&
                s.career!=='希尔达追随者',
      text:s => '营地里有人在讲道。讲的是一个卡特斯女孩，说她不让人叫先知、智者、圣徒，只要记住她的名字——希尔达。她讲的是：同胞不该烂在这片雪里，还有别的活法。',
      choices:[
        { t:'留下，听她把话说完', r:s => { s.leaveCareer(); s.setCareer('希尔达追随者',0); s.flag('hilda'); s.add({will:4,fame:1}); return '你留下了。散场时有人递给你一碗热水，说：明天还来吗。你说来。'; } },
        { t:'只听这一场', r:s => { s.add({know:2,will:1}); return '你听完就走。走出很远，还听见他们在唱歌。'; } },
        { t:'去问他们要去哪', r:s => { s.add({fars:2,know:1}); return '有人说：离开乌萨斯。你问怎么走，他指了指北边。'; } }
      ]
    },

    {
      id:'hilda_move', w:8, once:true, pri:2,
      cond:s => s.country==='乌萨斯' && s.career==='希尔达追随者' && s.has('hilda') && inYears(1101, 1103)(s),
      text:s => '队伍要动身了，往北。有人不愿意走，说要留在这里等家人；也有人怕走出去就再也回不来。希尔达说：不勉强任何一位同胞。',
      choices:[
        { t:'去劝不愿走的人', r:s => { s.add({will:3,fame:2}); return '你劝了一夜。有人被你说动，有人把门关上。'; } },
        { t:'跟着队伍走', r:s => { s.place='乡下'; s.add({fars:2,will:2,vit:-1}); s.flag('hilda_north'); return '你们往北走。越走越冷，路上的人越来越少。'; } },
        { t:'留下，但送他们一程', r:s => { s.add({fame:2,will:2}); s.flag('hilda_stay'); return '你送他们到山口。回来的时候，脚印已经被雪盖了一半。'; } }
      ]
    },

    {
      id:'hilda_convoy', w:8, once:false, settlement:['town','wild'],
      cond:s => s.country==='乌萨斯' && s.career==='希尔达追随者' && s.age>=16,
      text:s => '有一批同胞被围在废村里，集团军的小队正在往那边搜。队伍里分了两拨：一拨去引开追兵，一拨去接人。',
      choices:[
        { t:'去引开追兵', r:s => { s.add({vit:-3,fame:3,will:3}); if (s.risk(0.3)) { s.die('死在引开追兵的路上'); return '你们把追兵引进了林子。你没能出来。'; } return '你们把追兵引到了另一头。回头看，废村那边已经有人出来了。'; } },
        { t:'去接人', r:s => { s.add({vit:-2,will:2,fame:2}); return '你带人从后墙进去。出来的比名单上少，但没有一个是被落下的。'; } },
        { t:'劝他们再等等', r:s => { s.add({know:2,will:-1}); return '你说再等等。有人听，有人不听，自己走了。'; } }
      ]
    },

    {
      id:'hilda_kingdom', w:7, once:true,
      cond:s => s.country==='乌萨斯' && s.career==='希尔达追随者' && s.age>=16 && inYears(1101, 1103)(s), climate:['cold'],
      text:s => '夜里有人问你：你说，天国是什么。有人说那是死后的安息，有人说那是越过边境以后的地方。塔伊西亚没说话，佐莱达笑了一声。',
      choices:[
        { t:'说：是能活下去的地方', r:s => { s.add({will:3,fame:1}); return '你说完，几个人点头。佐莱达说：真无聊的答案。'; } },
        { t:'说：是死后的事', r:s => { s.add({know:2,will:2}); return '你说完，营地里安静了一会儿，然后有人开始唱歌。'; } },
        { t:'不回答，去添柴', r:s => { s.add({vit:1,will:1}); return '你去添柴。火旺了，谁也没再问。'; } }
      ]
    },

    {
      id:'hilda_leave', w:6, once:true,
      cond:s => s.country==='乌萨斯' && s.career==='希尔达追随者' && inYears(1102, 1103)(s), climate:['cold'],
      text:s => '队伍里的人越来越少。有人死在路上，有人自己走了。希尔达问你：你还跟着吗。',
      choices:[
        { t:'跟着', r:s => { s.add({will:3,fame:1}); s.flag('hilda_north'); return '你说跟着。她点点头，说：那就走吧。'; } },
        { t:'走，但不再回来', r:s => { s.leaveCareer(); s.setCareer('流民',0); s.place='乡下'; s.add({fars:3,will:-1}); return '你走了。走出很远才回头，看不见队伍，也看不见雪里的路。'; } }
      ]
    },

{ id:'hilda_song', w:5, once:false, cond:s => s.country==='乌萨斯' && s.career==='希尔达追随者' && s.age>=16,
      text:s => '夜里有人唱起来，唱的是很远的地方。唱着唱着，几个人跟着哼，剩下的人只是听。',
      choices:[
        { t:'跟着唱', r:s => { s.add({will:3,fame:1}); return '你跟着唱。词记不全，调子倒是记得。'; } },
        { t:'问这歌是哪来的', r:s => { s.add({know:2,fars:1}); return '有人说是家乡的，有人说不知道，从小就会。'; } },
        { t:'去外面守着', r:s => { s.add({fars:2,will:2}); return '你出去守夜。里面的歌一直唱到后半夜。'; } }
      ] },

{ id:'hilda_child', w:5, once:false, cond:s => s.country==='乌萨斯' && s.career==='希尔达追随者' && s.age>=16,
      text:s => '队伍里有个孩子，从来不出声。有人说是吓的，有人说是天生。希尔达让你去陪他坐一会儿。',
      choices:[
        { t:'坐着，不说话', r:s => { s.add({will:3,fame:1}); return '你坐了一个下午。天黑时，他把手放进了你手里。'; } },
        { t:'给他讲点外面的事', r:s => { s.add({know:2,fame:2}); return '你讲了几个地方。他听得很认真，还是不说话。'; } },
        { t:'问他叫什么', r:s => { s.add({fars:2,will:1}); return '他摇头。你说：那就叫你「小的」。他笑了一下。'; } }
      ] },

{ id:'hilda_winter', w:5, once:false, cond:s => s.country==='乌萨斯' && s.career==='希尔达追随者' && s.age>=16,
      text:s => '冬天来了。柴不够，队伍分成两处住。有人提出把走不动的人留下，等开春再来接。',
      choices:[
        { t:'反对', r:s => { s.add({will:3,fame:2,vit:-2}); return '你反对。最后大家挤在一处，冷了一整个月，但没有人被留下。'; } },
        { t:'赞成，留人守', r:s => { s.add({know:2,fars:2}); return '你留下守。开春的时候，去接的人回来了，带回来一半。'; } },
        { t:'去找柴', r:s => { s.add({vit:-2,fars:2,fame:1}); if (s.risk(0.15)) { s.add({vit:-3}); return '你走得太远，冻伤了脚。柴还是背回来了。'; } return '你背回来两捆柴。够烧十天。'; } }
      ] },

{ id:'hilda_mourn', w:5, once:false, cond:s => s.country==='乌萨斯' && s.career==='希尔达追随者' && s.age>=16,
      text:s => '有人死了。队伍里没有棺材，也没有坟，只有一块石头和几句念不全的话。',
      choices:[
        { t:'把话念完', r:s => { s.add({will:3,fame:1}); return '你念完了。风把灰吹起来，又落回去。'; } },
        { t:'问希尔达，天国到底在哪', r:s => { s.add({know:2,will:2}); return '她说：在你还能走到的那个地方。'; } },
        { t:'去把石头搬回来', r:s => { s.add({vit:-1,will:2}); return '你把石头搬回来，放在营地入口。没人问你为什么。'; } }
      ] }
  ,

  /* 泽尔格勒撤离后：往北找那个卡特斯 */
  {
    id:'hilda_search', w:8, once:true, pri:2,
    cond:s => s.country==='乌萨斯' && s.has('followed_hilda') && inYears(1102, 1102)(s) && s.age>=16 && atPlace(['乡下','无名村庄','新城','苔原','远北矿区'])(s),
    text:s => '你往北走了十几天，才打听到那支队伍。带队的确实是个卡特斯，年纪不大，说话很慢。她问你：你是从那座城出来的？那边还剩多少人？',
    choices:[
      { t:'照实说', r:s => { s.add({will:3,know:2}); return '你说了。她听完，很久没说话，然后让人给你腾了个位置。'; } },
      { t:'跟她走', r:s => { s.leaveCareer(); s.setCareer('希尔达追随者',0); s.add({fame:2,will:3}); return '你留了下来。她只问了你一句：你叫什么名字。没有问职级，也没有问编号。'; } },
      { t:'只带到路口，然后回头', r:s => { s.add({fars:3,will:1}); return '你把人带到路口，指了方向，转身走了。她的人没有拦你。'; } }
    ]
  },
{
      id:'hilda_march_1101', w:14, once:true, pri:3, month:8, must:1101,
      cond:s => s.country==='乌萨斯' && s.career==='希尔达追随者' && s.age>=16,
      text:s => '八月，队伍要动身了。往北。希尔达说：不勉强任何一位同胞。',
      choices:[
        { t:'跟着队伍走', r:s => { s.add({will:2,fars:1}); s.startCampaign('hilda_march'); return '你跟着走了。队伍很长，走得很慢。'; } },
        { t:'留下来，送他们一程', r:s => { s.add({fame:2,will:2}); return '你送到山口。回来的时候，脚印已经被雪盖了一半。'; } },
        { t:'离开队伍，自己找活路', r:s => { s.leaveCareer(); s.setCareer('流民',0); s.add({fars:3,will:2}); return '你离开了队伍。走出很远，还听见他们在唱歌。'; } },
      ]
    }

];
