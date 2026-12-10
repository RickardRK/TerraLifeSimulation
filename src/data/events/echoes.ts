import type { EventDef } from "../../types";
import { atPlace, inYears } from "../core/cond";

/* 阵营/地点选择的回声：C 类 flag 的后续读取。
   每个事件只读取一个或一组 flag，让早先的选择在后来有明确后果。 */
export const EVENTS: EventDef[] = [
  {
    id:'echo_registered', w:5, once:true, pri:1,
    cond:s => (s.country==='乌萨斯'||s.country==='维多利亚') && s.age>=16 && inYears(1094,1103)(s) && s.has('registered'),
    text:s => '登记过的那本册子还在。有人在名单上找名字，也有人在名单外面等。',
    choices:[
      { t:'去把名字要回来', r:s => { s.add({will:2,know:1}); return '你翻了很久。名字还在，只是被人用另一种颜色圈过。'; } },
      { t:'让它留在册子上', r:s => { s.add({fars:2,will:1}); return '你没有去要。名字留在那里，像一件寄存的东西。'; } }
    ]
  },
  {
    id:'echo_mutiny', w:4, once:true, pri:1,
    cond:s => s.country==='乌萨斯' && s.has('mutiny') && inYears(1096,1103)(s),
    text:s => '那次哗变之后，名册上多了一道不该有的折痕。有人记得你当时站在哪一边。',
    choices:[
      { t:'把折痕抹平', r:s => { s.add({know:2,will:1}); return '你把册子合上，压了很久。折痕浅了一点，但没有消失。'; } },
      { t:'不解释', r:s => { s.add({will:2,fame:-1}); return '你没有解释。后来再有人提起，你只说你当时在场。'; } }
    ]
  },
  {
    id:'echo_fire_returned', w:4, once:true, pri:1,
    cond:s => s.country==='维多利亚' && s.has('fire_returned') && inYears(1099,1103)(s),
    text:s => '还火之后，守灵人没有再来找你。街上的火盆换成了新的，灰还是旧的。',
    choices:[
      { t:'去守一次夜', r:s => { s.add({will:2,know:1}); return '你守到天亮。没有人问你为什么来。'; } },
      { t:'不再靠近', r:s => { s.add({fars:2}); return '你绕开了那条街。火光照在墙上，像一块旧疤。'; } }
    ]
  },
  {
    id:'echo_dp_kept', w:4, once:true, pri:1,
    cond:s => s.country==='维多利亚' && s.has('dp_kept') && inYears(1099,1103)(s),
    text:s => '深池留下的东西还在你手里。没有人来收，也没有人知道你留着。',
    choices:[
      { t:'交给守灵人', r:s => { s.flags.delete('dp_kept'); s.add({will:2,fame:1}); return '你把东西交出去，对方看了很久，只说了句：知道了。'; } },
      { t:'自己留着', r:s => { s.add({know:2,fars:1}); return '你把它收进箱子最底层。以后大概不会再打开。'; } }
    ]
  },
  {
    id:'echo_hid_tara', w:4, once:true, pri:1,
    cond:s => s.country==='维多利亚' && s.has('hid_tara') && inYears(1099,1103)(s),
    text:s => '你藏过的那个人没有回来。柴房的门还留着，门闩上有他当时蹭掉的漆。',
    choices:[
      { t:'把门修好', r:s => { s.add({will:2,fame:1}); return '你换了新的门闩。以后有人问，你只说是旧了。'; } },
      { t:'不修了', r:s => { s.add({fars:2}); return '门就那么歪着。每次经过，你都看一眼。'; } }
    ]
  },
  {
    id:'echo_reunion_split', w:5, once:true, pri:1,
    cond:s => s.country==='维多利亚' && (s.has('reunion_nine') || s.has('reunion_old')) && inYears(1099,1103)(s),
    text:s => s.has('reunion_nine')
      ? '九的人后来散在城里。你偶尔听见有人提起那个名字，语气像在说一个已经走了很久的人。'
      : '老人那边的人越来越少。留下的那几个，见面只谈粮食和天气。',
    choices:[
      { t:'去找还在的人', r:s => { s.add({fame:1,will:2}); return '你找到两个。他们还记得你的名字。'; } },
      { t:'各走各的', r:s => { s.add({fars:2}); return '你没有去找。后来听说又走了一个。'; } }
    ]
  },
  {
    id:'echo_new_ursus', w:5, once:true, pri:1,
    cond:s => s.country==='乌萨斯' && atPlace(['圣骏堡'])(s) && (s.has('new_ursus_hidden') || s.has('new_ursus_join')) && inYears(1102,1103)(s),
    text:s => s.has('new_ursus_join')
      ? '新政府的名单上，你的名字排在一个不算前的位置。办事的人说，先等着。'
      : '你烧了身份证明，留在圣骏堡。新政府的车从街上过，没有停。',
    choices:[
      { t:'去问自己的位置', r:s => { s.add({will:2,know:1}); return '你去了。窗口里的人翻了很久，说：回去等通知。'; } },
      { t:'不再等', r:s => { s.add({fars:2}); return '你没有再去。名单上的名字后来被划掉了，也没人通知你。'; } }
    ]
  },
  {
    id:'echo_hilda', lateOnly:true, w:4, once:true, pri:1,
    cond:s => s.country==='乌萨斯' && (s.has('hilda_south') || s.has('hilda_stay')) && inYears(1102,1103)(s),
    text:s => s.has('hilda_south')
      ? '队伍往北走之后，你在新的落脚点又听见了希尔达的名字。'
      : '你送走队伍之后回到原来的地方。营地空了，火堆还是热的。',
    choices:[
      { t:'跟上去', r:s => { s.place='乡下'; s.add({will:2,fars:1}); return '你追了两天，追上了队伍的尾巴。'; } },
      { t:'留下', r:s => { s.add({will:1,know:1}); return '你留下了。每天还是有人来，也有人走。'; } }
    ]
  },
  {
    id:'echo_glasgow', w:4, once:true, pri:1,
    cond:s => s.country==='维多利亚' && atPlace(['伦蒂尼姆'])(s) && s.has('glasgow_ally') && inYears(1100,1102)(s),
    text:s => '格拉斯哥帮的人还记得你。诺伯特区重建，他们缺一个信得过的人。',
    choices:[
      { t:'去帮忙', r:s => { s.add({fame:2,will:2,wealth:-1}); return '你去了。重建的活很脏，但每天都有人跟你打招呼。'; } },
      { t:'留在原来的地方', r:s => { s.add({fars:1,will:1}); return '你没有去。后来那边的路修好了，你也没再走过。'; } }
    ]
  },
  {
    id:'echo_selfsave', w:4, once:true, pri:1,
    cond:s => s.country==='维多利亚' && (s.has('ss_outer') || s.has('ss_radio')) && inYears(1099,1103)(s),
    text:s => s.has('ss_radio')
      ? '那台旧收音机后来坏了。你记得自己只发过一次短消息，但有人记得内容。'
      : '你在自救军只做过外围。后来他们换了名字继续做，有人把一枚旧臂章塞给你。',
    choices:[
      { t:'把臂章收好', r:s => { s.add({will:2,fame:1}); return '你把臂章放进抽屉。没有再戴过，也没有丢。'; } },
      { t:'扔了', r:s => { s.add({fars:2}); return '你把它扔进了废墟。第二天想起来，也没回去找。'; } }
    ]
  },
  {
    id:'echo_duke_ledger', w:4, once:true, pri:1,
    cond:s => s.country==='维多利亚' && (s.has('ks_copy') || s.has('ks_ledger2') || s.has('wl_names')) && inYears(1099,1102)(s),
    text:s => s.has('wl_names')
      ? '你记过的那几页名字，后来被另一些人翻了出来。有人来问你还记不记得。'
      : '你抄过的那几页账，后来成了别人手里的东西。有人来问你是不是还记得。',
    choices:[
      { t:'把记得的说出来', r:s => { s.add({know:2,fame:1}); if (s.chance(0.2)) { s.add({fame:-2}); return '你说完就后悔了。第二天，有人来问得更细。'; } return '你说了一部分。问的人点点头，没有说信不信。'; } },
      { t:'说不记得', r:s => { s.add({fars:2,will:1}); return '你说不记得。对方看了你一会儿，走了。'; } }
    ]
  },
  {
    id:'echo_council', w:4, once:true, pri:1,
    cond:s => s.country==='维多利亚' && (s.has('cv_listen') || s.has('mp_reform') || s.has('union_lead')) && inYears(1099,1103)(s),
    text:s => s.has('cv_listen')
      ? '你在门外旁听过的那场会，后来有人来问你听见了什么。'
      : s.has('union_lead')
        ? '你带过停工的那批人。后来有人来问你，下一次还站不站工人这边。'
        : '议会和工厂两边都记得你。有人来问你，下一次投票打算站哪边。',
    choices:[
      { t:'站在工人这边', r:s => { s.add({fame:2,will:2,wealth:-1}); return '你说了工人。对方点头，把名字记在另一张纸上。'; } },
      { t:'站在议会这边', r:s => { s.add({know:2,wealth:2,fame:-1}); return '你说了议会。对方笑了一下，说：这才像话。'; } }
    ]
  }
];
