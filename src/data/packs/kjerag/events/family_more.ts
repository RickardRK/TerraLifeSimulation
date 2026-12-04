import type { EventDef } from "../../../../types";
import { atPlace, inYears } from "../../../cond";

/* 谢拉格：三族 + 蔓珠院 + 山民的深度事件。
   这里不写新战役，只补家族/信仰/重建期的选择和代价。 */
export const KJ_EVENTS_FAMILY_MORE: EventDef[] = [
{
  id:'kjerag_silverash_rail_1092', w:7, once:true, pri:1,
  cond:s => s.country==='谢拉格' && s.family==='希瓦艾什' && inYears(1092,1095)(s) && s.age>=14 &&
            atPlace(['图里卡姆','谷地','矿区','希瓦艾什领地','三号站台'])(s),
  text:s => '家里要把一段新轨从谷地铺到图里卡姆。工程队已经进山，路线却要从两个村子中间穿过去。长老说，铁轨过了，雪水就改道；工头说，不过铁轨，矿就运不出去。',
  choices:[
    { t:'按家里的图纸推进', r:s => { s.add({know:2,wealth:2,fame:1}); return '你看着第一段铁轨铺下去。村子没有搬，但井里的水开始变浑。'; } },
    { t:'去问村里人，能不能改线', r:s => { s.add({will:3,fars:2}); if (s.chance(0.25)) { s.add({fame:-2,wealth:-1}); return '改线多花了钱，家里把账记在你名下；但村子保住了那口井。'; } return '工程队绕了半里。多花的钱没人提，少走的那段路也没人提。'; } },
    { t:'把这件事报给蔓珠院', r:s => { s.add({know:2,will:2,fame:-1}); return '蔓珠院派人来看了一次。带队的人只说：山会记住改过的路。'; } }
  ]
},
{
  id:'kjerag_silverash_mine_1094', w:6, once:true, settlement:['town','wild'],
  cond:s => s.country==='谢拉格' && s.family==='希瓦艾什' && inYears(1093,1096)(s) && s.age>=16 &&
            atPlace(['矿区','谷地','希瓦艾什领地','图里卡姆工业区'])(s),
  text:s => '矿上塌了一段巷道。井口围满了人，家里的管事却在先清点今天的产量。有人问你：先救人，还是先封井？',
  choices:[
    { t:'先下去救人', r:s => { s.add({will:4,vit:-2,fame:2}); if (s.chance(0.3)) { s.add({vit:-5}); return '你背出两个人。第三个人卡在支架下面，你没来得及。'; } return '你们把活着的人带上来。管事在井口站了很久，最后把今天的产量划掉了。'; } },
    { t:'先封井，别让矿脉再塌', r:s => { s.add({know:2,wealth:2,fame:-2}); return '井封了。人没有再下去，矿也没有再塌。第二天，家里的账上多了一笔抚恤。'; } },
    { t:'把管事支开，自己带人查支架', r:s => { s.add({know:3,fars:2,will:-1}); if (s.chance(0.25)) { s.add({fame:-2}); return '你查出了偷工减料的木料，也查出签字的是自家人。'; } return '支架确实有问题。你换了木料，但没有把名字写进报告。'; } }
  ]
},
{
  id:'kjerag_paleroche_hunt_1093', w:7, once:true,
  cond:s => s.country==='谢拉格' && s.family==='佩尔罗契' && inYears(1093,1097)(s) && s.age>=14 &&
            atPlace(['圣山','佩尔罗契山麓','佩尔罗契平原','佩尔罗契湖区','溪地','弗根山'])(s),
  text:s => '佩尔罗契家的圣猎要开始了。老猎人说，今年山里的兽比往年少，按规矩还是要去；也有人说，少的那部分，是被山下的铁路惊走的。',
  choices:[
    { t:'按旧规矩走完圣猎', r:s => { s.add({will:3,fame:2,vit:1}); return '你们按旧路走完。猎到的兽不多，但山里的每个岔口都有人念了名字。'; } },
    { t:'劝家里今年少猎一次', r:s => { s.add({know:3,fars:2,fame:-1}); return '你说今年不该再猎。老猎人没有反驳，只把弓收进了袋子里。'; } },
    { t:'跟着猎队走，但把幼兽放回去', r:s => { s.add({fars:3,will:2}); if (s.chance(0.2)) { s.add({fame:-2}); return '有人看见了。回营后，你的名字被从猎队名单上划掉。'; } return '你放走了两只幼兽。雪很快盖住脚印，像什么也没发生。'; } }
  ]
},
{
  id:'kjerag_paleroche_saint_1095', w:7, once:true, pri:1,
  cond:s => s.country==='谢拉格' && s.family==='佩尔罗契' && inYears(1095,1097)(s) && s.age>=16 &&
            atPlace(['圣山','蔓珠院','佩尔罗契山麓','佩尔罗契湖区'])(s),
  text:s => '家里有人在议论圣女的事。佩尔罗契家守了圣山这么多年，总该有一个人在蔓珠院里说得上话。长辈问你：你愿不愿意去争这个位置？',
  choices:[
    { t:'去争，家里需要这个位置', r:s => { s.add({will:3,fame:2,know:1}); return '你开始出入蔓珠院。经堂里的人对你客气，客气得像隔着一层雪。'; } },
    { t:'不争，留在圣山做自己的事', r:s => { s.add({will:2,fars:2,vit:1}); return '你没有去。长辈没有再提，但圣山上的活从此多分了你一份。'; } },
    { t:'去问圣女本人怎么看', r:s => { s.add({know:3,will:1}); if (s.chance(0.25)) { s.add({fame:-2}); return '圣女没有回答。带路的人请你以后不要再问这种事。'; } return '圣女说：位置不是争来的，是守出来的。你记住了这句话。'; } }
  ]
},
{
  id:'kjerag_ratatos_ledger_1095', w:7, once:true,
  cond:s => s.country==='谢拉格' && s.family==='布朗陶' && inYears(1094,1098)(s) && s.age>=16 &&
            atPlace(['图里卡姆','布朗陶货栈','布朗陶领地','科林斯镇','三号站台','布里格关口'])(s),
  text:s => '布朗陶货栈来了一批山外货，账上写的是盐，箱子里却多了一层夹板。管账的人说，夹板里是什么不重要，重要的是谁签的字。',
  choices:[
    { t:'按家里的规矩，把货退回去', r:s => { s.add({will:3,fame:2,wealth:-1}); return '货退回去了。货主没有闹，只在门口留了一句话：下次不会走这道门。'; } },
    { t:'装作没看见，先把账做平', r:s => { s.add({know:2,wealth:2,fame:-1}); if (s.chance(0.25)) { s.add({fame:-2,wealth:-2}); return '账做平了，货却少了一箱。管事没有问，只把你的名字挪到了夜班。'; } return '账做平了。夹板里的东西第二天就不在了。'; } },
    { t:'把夹板的事告诉蔓珠院', r:s => { s.add({will:2,know:2,fame:-1}); return '蔓珠院来的人把箱子带走了。家里没有怪你，只是从此不让你碰账本。'; } }
  ]
},
{
  id:'kjerag_ratatos_caravan_1099', w:6, once:true,
  cond:s => s.country==='谢拉格' && s.family==='布朗陶' && inYears(1098,1101)(s) && s.age>=16 &&
            atPlace(['图里卡姆','布朗陶货栈','科林斯镇','三号站台'])(s),
  text:s => '山口开得更大了。今年第一支山外商队带着布匹、铁器和一箱谁也没见过的药进了图里卡姆。家里让你去验货。',
  choices:[
    { t:'按市价收下，先做第一笔', r:s => { s.add({wealth:3,know:2,fame:1}); return '你收了货。布匹卖得很快，药却没有几个人敢买。'; } },
    { t:'请蔓珠院先看那箱药', r:s => { s.add({will:2,know:3,fame:-1}); return '蔓珠院把药留下了两天。还回来时，箱子换了封条，药少了一半。'; } },
    { t:'只收布匹和铁器，药退回去', r:s => { s.add({fars:2,will:2,wealth:1}); return '商队没有坚持。走的时候，领队看了你一眼，说：你们这里的人，谨慎得很。'; } }
  ]
},
{
  id:'kjerag_mountain_tax_1092', w:6, once:true,
  cond:s => s.country==='谢拉格' && s.family==='山民' && inYears(1091,1096)(s) && s.age>=14 &&
            atPlace(['雪线猎村','猎场','山区','无名村庄','乡下'])(s),
  text:s => '三族的人上山来收今年的粮。带队的人说，山路是三家修的，雪线也是三家守的；阿爸把家里的粮袋往身后挪了挪，说，山里的雪不是三家下的。',
  choices:[
    { t:'按数交粮，别让家里难做', r:s => { s.add({will:2,wealth:-2,fame:1}); return '粮交出去了。带队的人在你的名字后面画了一个圈。'; } },
    { t:'跟带队的人争，山里的粮只交山里的份', r:s => { s.add({will:3,fame:-1}); if (s.chance(0.25)) { s.add({vit:-3,wealth:-2}); return '争执最后动了手。粮少交了一半，家里的门也坏了一扇。'; } return '带队的人没有动手。他把册子合上，说回城再议。'; } },
    { t:'去请蔓珠院的修士来评理', r:s => { s.add({know:2,will:2,fame:1}); return '修士来了。他没有说谁对，只把两边的册子都收走，说山会记得。'; } }
  ]
},
{
  id:'kjerag_mountain_winter_1096', w:5, once:true,
  cond:s => s.country==='谢拉格' && s.family==='山民' && inYears(1094,1098)(s) && s.age>=14 &&
            atPlace(['雪线猎村','猎场','山区','无名村庄'])(s),
  text:s => '入冬前，山口的雪比往年早。猎队里有人说，再等两天路就封了；也有人说，今年的皮子还没凑够，现在下山，整个冬天都要靠别人。',
  choices:[
    { t:'带着猎队现在下山', r:s => { s.add({fars:3,will:2,wealth:-1}); return '你们赶在第一场大雪前下了山。皮子卖得不好，但人都回来了。'; } },
    { t:'再留两天，把最后一趟走完', r:s => { s.add({vit:1,wealth:2}); if (s.chance(0.3)) { s.add({vit:-5,fame:-1}); return '最后一趟走到一半，雪封了路。你们在洞里待了两天，丢了一头驮兽。'; } return '你们赶在封路前走了出来。皮子卖了，冬天的粮也够了。'; } },
    { t:'留下来守猎村，让年轻人先走', r:s => { s.add({will:3,fame:2,vit:-2}); return '你留了下来。村里只剩下老人和几头牙兽，雪把门埋了半截。'; } }
  ]
},
{
  id:'kjerag_mazhu_novice_1094', w:6, once:true,
  cond:s => s.country==='谢拉格' && inYears(1093,1096)(s) && s.age>=16 && atPlace(['蔓珠院','圣山'])(s),
  text:s => '蔓珠院的知客把你带到经堂后面。今天的课不是念经，是让你在一页旧册子上找出错字。知客说：找出来，不一定能改；找不到，也不一定没事。',
  choices:[
    { t:'一行一行对，找出所有错字', r:s => { s.add({know:3,will:2}); return '你找出七个错字。知客看完，把册子合上，说：明天还来。'; } },
    { t:'先问这页册子是谁写的', r:s => { s.add({know:2,fars:2,will:1}); return '知客没有回答。你注意到册子最后一页有一个被刮掉的名字。'; } },
    { t:'把册子放回去，说已经看过了', r:s => { s.add({will:1,fame:-1}); return '知客看了你一眼，把你的名字写在门边的木牌上，位置比原来低了一格。'; } }
  ]
},
{
  id:'kjerag_mazhu_debate_1096', w:8, once:true, pri:1,
  cond:s => s.country==='谢拉格' && inYears(1096,1097)(s) && s.age>=18 && atPlace(['蔓珠院','圣山','图里卡姆'])(s),
  text:s => '三族的人和蔓珠院的人坐在同一间屋子里。希瓦艾什家的人说，铁路和山口已经开了，规矩也要跟着开；佩尔罗契家的人说，山门一开，山就不是原来那座山了。',
  choices:[
    { t:'站在开山门的一边', r:s => { s.add({know:3,fame:2,fars:2}); return '你说了山外的货、山外的路。有人点头，也有人把手按在经书上。'; } },
    { t:'站在守山门的一边', r:s => { s.add({will:4,fame:1,know:1}); return '你说山门不是为了挡住人，是为了让里面的人先想清楚。屋子里安静了很久。'; } },
    { t:'不站边，先问山里的普通人怎么想', r:s => { s.add({fars:3,will:2,fame:-1}); return '你问完，没有人接话。散会时，一个老修士在你身后说：这个问题问得比答案好。'; } }
  ]
},
{
  id:'kjerag_mazhu_saint_1098', w:7, once:true, pri:1,
  cond:s => s.country==='谢拉格' && inYears(1098,1099)(s) && s.age>=18 && atPlace(['蔓珠院','圣山'])(s),
  text:s => '大典之后，蔓珠院换了新的执事。山下来的人越来越多，有人来朝圣，也有人来问山口什么时候再开。新圣女的人请你帮忙安排一次接见。',
  choices:[
    { t:'按旧礼安排，不让外人进内院', r:s => { s.add({will:3,know:2,fame:1}); return '你把外人挡在内院外。有人失望，也有人松了口气。'; } },
    { t:'让山外的人进来，听听他们要说什么', r:s => { s.add({fars:3,know:2,fame:-1}); if (s.chance(0.2)) { s.add({fame:-2}); return '有一个山外人在殿里说了不该说的话。执事把你叫去问了很久。'; } return '他们说了路、货和战争。圣女听完，只让人给他们倒了一杯热茶。'; } },
    { t:'推掉这件事，回圣山守自己的岗', r:s => { s.add({will:2,fars:1}); return '你回了圣山。阶前的雪又厚了一层，踩上去没有声音。'; } }
  ]
},
{
  id:'kjerag_three_families_1096', w:8, once:true, pri:2,
  cond:s => s.country==='谢拉格' && inYears(1096,1097)(s) && s.age>=18 &&
            ['希瓦艾什','佩尔罗契','布朗陶'].includes(s.family || '') &&
            atPlace(['图里卡姆','圣山','蔓珠院','希瓦艾什领地','佩尔罗契领地','布朗陶领地'])(s),
  text:s => {
    const f = s.family || '';
    if (f === '希瓦艾什') return '三族会面之前，家里让你把今年的货单和铁路图都带上。恩希欧迪斯说，今天要谈的不是谁让一步，是谁先把账算清楚。';
    if (f === '佩尔罗契') return '三族会面之前，家里让你把圣山的巡守名单带上。阿克托斯说，今天要谈的不是山口开不开，是谁来守山口。';
    return '三族会面之前，菈塔托丝让你把货栈的账本带上。她说，今天谁先谈感情，谁就先把价钱输掉。';
  },
  choices:[
    { t:'按家里的意思，先把账摆出来', r:s => { s.add({know:2,wealth:2,fame:1}); return '账摆出来之后，屋子里的声音低了一半。有人开始算，有人开始看窗外。'; } },
    { t:'先谈山里的普通人，再谈账', r:s => { s.add({will:3,fame:2,know:1}); return '你把山民和工人先说了。三个人都没有接话，但也没有人离席。'; } },
    { t:'不表态，只把每一句话记下来', r:s => { s.add({know:3,fars:2}); return '你记了满满三页。散会后，有人来问你记了什么；你说：只是些话。'; } }
  ]
},
{
  id:'kjerag_mazhu_open_1101', w:6, once:true,
  cond:s => s.country==='谢拉格' && inYears(1101,1103)(s) && s.age>=18 && atPlace(['蔓珠院','圣山','图里卡姆'])(s),
  text:s => '雪山降临之后，山外来的救援队和商队一起到了山口。蔓珠院里有人主张把物资全收进内院，按旧规矩分；也有人说，先救山下的人。',
  choices:[
    { t:'先开内院的仓，救山下的人', r:s => { s.add({will:4,fame:3,know:1}); return '内院的仓开了。粮食和药先往下送，经堂里只剩下一排空架子。'; } },
    { t:'按旧规矩，让蔓珠院统一分', r:s => { s.add({will:3,know:2,fame:-1}); return '蔓珠院把物资收进内院。分得不算慢，但山下的人等了三天。'; } },
    { t:'去山口接山外的救援队，让他们把货直接送到村里', r:s => { s.add({fars:3,know:2,fame:2}); if (s.chance(0.2)) { s.add({fame:-1}); return '你把车队带进了村。蔓珠院的人没有拦，只在册子上记了你的名字。'; } return '车队进了村。没有人问是谁让开的山口。'; } }
  ]
},
{
  id:'kjerag_mountain_after_1101', w:6, once:true,
  cond:s => s.country==='谢拉格' && s.family==='山民' && inYears(1102,1103)(s) && s.age>=14 &&
            atPlace(['雪线猎村','猎场','山区','无名村庄','乡下'])(s),
  text:s => '雪崩过后，山里的路断了两条。三族的人来修路，蔓珠院的人来立碑；有人说，山里的人终于被看见了；也有人说，他们只是来认路，不是来认人。',
  choices:[
    { t:'带三族的人去修最偏的那条路', r:s => { s.add({fars:3,will:3,fame:2}); return '你带他们走了半天。路修到一半，三族的人开始争谁来出下一段料。'; } },
    { t:'先给山里的人立一块自己的碑', r:s => { s.add({will:4,know:2,fame:-1}); return '碑不大，字也不多。蔓珠院的人来看过，没有说什么。'; } },
    { t:'搬下山，去图里卡姆找活', r:s => { s.place='图里卡姆'; s.district='图里卡姆'; s.setCareer('工人',0); s.add({vit:2,wealth:2}); return '你下了山。山上的路还在修，你已经不需要它了。'; } }
  ]
}
];
