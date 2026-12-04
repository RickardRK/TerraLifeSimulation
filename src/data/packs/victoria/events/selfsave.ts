/* 维多利亚事件：自救军。分片由原来的 events/维多利亚.ts 拆出。 */
import type { EventDef } from "../../../../types";
import { atPlace, careerIn, inYears } from "../../../cond";

export const VIC_EVENTS_SELFS: EventDef[] = [
{
    id:'vic_selfsave_swear', w:8, once:true, pri:1,
    cond:s => s.country==='维多利亚' && s.has('joint_selfsave') && inYears(1098, 1099)(s) && s.career!=='自救军',
    text:s => '费斯特把一份名单摊在桌上。上面的名字有一半被划掉了。他说：现在退出去还来得及，名字划掉就划掉了。',
    choices:[
      { t:'留下，把名字写上', r:s => { s.leaveCareer(); s.setCareer('自救军',0); s.add({will:4,fame:2}); return '你把名字写在最后。洛洛看了一眼，说：那就这么定了。'; } },
      { t:'只做外围的事', r:s => { s.add({fars:3,know:1}); s.flag('ss_outer'); return '你说你只做外围。费斯特点了点头，说这也够了。'; } },
      { t:'退出', r:s => { s.add({will:-2,fars:1}); return '你把名字从名单上划掉。划的时候，笔尖顿了一下。'; } }
    ]
  },
{
    id:'vic_selfsave_move', w:7, once:false,
    cond:s => s.country==='维多利亚' && s.career==='自救军' && s.age>=16,
    text:s => '今晚要转移。路线是三天前定下的，可今天早上那条街多了两个岗。带路的人问：走原路，还是绕。',
    choices:[
      { t:'走原路，赌他们没换防', r:s => { s.add({fars:2,vit:-2}); if (s.risk(0.2)) { s.die('死在转移的路上'); return '你们走原路。走到一半，岗哨亮了灯。'; } return '你们贴着墙过去。没有灯亮。'; } },
      { t:'绕远路', r:s => { s.add({fars:3,vit:-1,will:1}); return '你们绕了两条街。到地方时天快亮了，人一个没少。'; } },
      { t:'先把人分散藏起来', r:s => { s.add({know:2,will:2}); return '你把队伍拆成三股，藏在三个不同的地方。第二天再合。'; } }
    ]
  },
{
    id:'vic_selfsave_list', w:6, once:false,
    cond:s => s.country==='维多利亚' && s.career==='自救军' && s.age>=16,
    text:s => '名单又长了。新添的名字里有几个是上周才见过的，也有几个是别人替你写上去的——写的人说，他们已经不在了。',
    choices:[
      { t:'把名字一个个核过去', r:s => { s.add({know:3,will:2}); return '你核到半夜。有三个名字重复了，两个写错了。'; } },
      { t:'去问写名字的人', r:s => { s.add({fars:2,will:2}); return '对方说：我也是听说的。你们对了一遍，谁也没见过那几个人。'; } },
      { t:'先不写了，把人救出来再说', r:s => { s.add({will:3,fame:1}); return '你把册子合上。第二天，又有两个名字被添了上去。'; } }
    ]
  },
{ id:'vic_selfsave_doctor', w:5, once:false, cond:s => s.country==='维多利亚' && s.career==='自救军' && s.age>=16,
    text:s => '药快没了。医生说还能撑半个月，也可能三天。名单上要换药的人排了十七个。',
    choices:[
      { t:'按伤重排', r:s => { s.add({know:2,will:2}); return '你排了次序。排到最后几个的时候，笔停了很久。'; } },
      { t:'去黑市换', r:s => { s.add({wealth:-2,fame:1,fars:2}); if (s.risk(0.15)) { s.add({vit:-3}); return '换到了药，也挨了一顿打。'; } return '你换回两盒。卖的人说下次别来。'; } },
      { t:'把药留给能走的人', r:s => { s.add({will:3,fame:-1}); return '你把药给了还能跑的人。走不动的那几个，谁也没说什么。'; } }
    ] },
{ id:'vic_selfsave_radio', w:5, once:false, cond:s => s.country==='维多利亚' && s.career==='自救军' && s.age>=16,
    text:s => '那台旧收音机还能响。有人说用它发消息，也有人说一开机就会被测到。',
    choices:[
      { t:'发一次短的', r:s => { s.add({fame:2,know:2}); if (s.risk(0.2)) { s.flag('ss_radio'); return '消息发出去了。第二天，那条街被搜了一遍。'; } return '消息很短：我们还在这。'; } },
      { t:'只听不发', r:s => { s.add({know:3,fars:1}); return '你听了一夜。广播里在念名字，念到一半断了。'; } },
      { t:'把机器拆了，留着零件', r:s => { s.add({know:1,wealth:1}); return '你把机器拆了。零件能换药。'; } }
    ] },
{ id:'vic_selfsave_kid', w:5, once:false, cond:s => s.country==='维多利亚' && s.career==='自救军' && s.age>=16,
    text:s => '一个孩子跟着队伍走了三天。问他家在哪，他说不知道；问他叫什么，他说了个假名。',
    choices:[
      { t:'带着他', r:s => { s.add({will:2,fame:1,vit:-1}); return '你带着他。他走不动的时候你背一段。'; } },
      { t:'送去收容点', r:s => { s.add({know:2,fars:1}); return '你把他送到收容点。登记的人问名字，你说不知道。'; } },
      { t:'让他自己选', r:s => { s.add({fars:2,will:1}); return '你问他跟不跟。他点头，又摇头，最后还是跟着。'; } }
    ] },
{
    id:'vic_selfsave_after_veterans', w:8, once:true, pri:2, month:12,
    cond:s => s.country==='维多利亚' && s.place==='伦蒂尼姆' && s.year===1098 && careerIn(['军人','自救军'])(s),
    text:s => '亚历山德莉娜议长在酒馆里见了典范军的退役兵，答应永久保留他们的番号。有人拍了桌子，也有人只是坐着。同一天，她与替停工工厂请愿的工厂主马修争执，一拳打在他鼻梁上。',
    choices:[
      { t:'去酒馆听', r:s => { s.add({know:2,fars:2,will:1}); return '你站在门口。里面的人说：番号保住了，死的人也算有个交代。'; } },
      { t:'递一份名册过去', r:s => { s.add({fame:2,know:1,will:2}); return '你把记得的名字写下来递过去。接的人看了很久，说了声谢谢。'; } },
      { t:'不去', r:s => { s.add({will:1,fars:1}); return '你没去。酒馆的方向亮到很晚。'; } },
    ]
  },
{
    id:'vic_selfsave_after', w:14, once:true, pri:3, month:12, must:1098,
    cond:s => s.country==='维多利亚' && s.place==='伦蒂尼姆' && s.career==='自救军' && s.year===1098 && s.age>=16,
    text:s => '十二月，战争结束后的第一个冬天。自救军的人聚在原来的厂房里，讨论以后是继续干，还是各自回家。城里的配给、药和王冠，一件件压下来。',
    choices:[
      { t:'留下来，继续做事', r:s => { s.add({will:2,fame:1}); s.startCampaign('londinium_after'); return '你留了下来。厂房里坐满了人，没人先开口。'; } },
      { t:'先回家看看', r:s => { s.add({fars:2,will:2}); return '你回了家。家里人说：回来就好。'; } },
      { t:'把袖标收起来', r:s => { s.leaveCareer(); s.setCareer('流民',0); s.add({fars:3,will:2}); return '你把袖标收进包里。走出厂房，街上很安静。'; } }
    ]
  },
{
    id:'vic_selfsave_1099', w:14, once:true, pri:3, month:1, must:1099,
    cond:s => s.country==='维多利亚' && s.place==='伦蒂尼姆' && s.career==='自救军' && s.year===1099 && s.age>=16,
    text:s => '1099 年的第一个月，自救军的人还留在原来的厂房里。战争结束了，可配给、药和安置都还缺人做。',
    choices:[
      { t:'留下来，做下去', r:s => { s.add({will:2,fame:1}); s.startCampaign('londinium_1099'); return '你留了下来。厂房里坐满了人，没人先开口。'; } },
      { t:'回家，做自己的事', r:s => { s.leaveCareer(); s.setCareer('流民',0); s.add({fars:3,will:2}); return '你回了家。家里人问你在外面做了什么，你说没什么。'; } },
      { t:'去帮安置的人登记', r:s => { s.add({fame:2,know:2,vit:-1}); return '你登记了一下午名字。名单很长，纸不够用。'; } },
    ]
  }
];
