import type { EventDef } from "../../../../types";
import { atPlace, careerIn, inYears } from "../../../cond";

/* 谢拉格补量：三场大战役之间的日常、灾后余波、三族/蔓珠院分支。
   只补本地生活密度，不新增战役、不替代关键 NPC。 */
export const KJ_EVENTS_LIFE_MORE: EventDef[] = [
  {
    id:'kjerag_rail_work_1091', w:6, once:true, settlement:['town'],
    cond:s => s.country==='谢拉格' && inYears(1091,1096)(s) && s.age>=16 && atPlace(['图里卡姆','图里卡姆工业区','谷地','矿区','科林斯镇'])(s),
    text:s => '铁路修到了镇外。工头说，再有一年，从图里卡姆到山口就不用走三天了。镇上的人听着，有人高兴，也有人不吭声。',
    choices:[
      { t:'去铁路上找活', r:s => { s.add({vit:2,wealth:1,know:1}); return '你去抬枕木。铁轨一天天往山里长，工钱按天结。'; } },
      { t:'在站边摆个摊', r:s => { s.add({wealth:2,fars:1}); return '你在站边卖热汤。工人比旅客多，汤比货好卖。'; } },
      { t:'不去，回山里', r:s => { s.add({will:2,fars:1}); return '你回了山里。铁路的声音从谷底传上来，像另一种风。'; } }
    ]
  },
  {
    id:'kjerag_trade_caravan_1092', w:6, once:true,
    cond:s => s.country==='谢拉格' && inYears(1092,1097)(s) && s.age>=16 && careerIn(['商人','信使','工人','牧民'])(s),
    text:s => '一支驮兽商队从山口进来，带着盐、铁器和外头的消息。领队说，喀兰贸易的货车比他们快，但他们的路更熟。',
    choices:[
      { t:'跟着走一趟', r:s => { s.add({fars:2,wealth:1,know:2}); return '你跟到下一个镇子。路上学会了看驮兽的耳朵。'; } },
      { t:'只打听价钱', r:s => { s.add({know:2,wealth:1}); return '你问了盐和铁器的价。领队笑了一下，说：你问得像个做生意的。'; } },
      { t:'回自己的活计', r:s => { s.add({will:1}); return '你回去了。商队走远以后，路上还剩几枚蹄印。'; } }
    ]
  },
  {
    id:'kjerag_family_tenancy', w:6, once:true, settlement:['town','wild'],
    cond:s => s.country==='谢拉格' && inYears(1091,1100)(s) && s.age>=14 && !!s.family && s.estate!=='贵族',
    text:s => { const f=s.family||''; return f==='希瓦艾什' ? '希瓦艾什家的管事来收租，顺口提了一句：谷地的厂子缺人，去不去由你。' : f==='佩尔罗契' ? '佩尔罗契家的征粮队进了村，说今年圣山要多留一份。' : '布朗陶家的货栈缺人搬货，管事说干满一个月可以少交一成的租。'; },
    choices:[
      { t:'按老规矩办', r:s => { s.add({will:2,know:1}); return '你按老规矩交了。管事在册子上画了一笔，没有多话。'; } },
      { t:'问一句能不能少交', r:s => { s.add({fame:1,know:2}); if (s.chance(0.25)) { s.add({wealth:-2}); return '管事看了你一眼，说：可以，先把你家的劳力记上。'; } return '管事说：这是上面的数。你问不出更多。'; } },
      { t:'去货栈或厂里干活', r:s => { s.add({vit:2,wealth:2}); return '你去了。活比种地重，钱比种地现。'; } }
    ]
  },
  {
    id:'kjerag_mountain_winter', w:6, once:true, settlement:['wild'],
    cond:s => s.country==='谢拉格' && inYears(1091,1100)(s) && s.age>=14 && atPlace(['弗根山','无名村庄','无名小镇','乡下','矿区'])(s),
    text:s => '雪线比去年低。老猎人说，山里的兽都往低处走了，冬天不好过。',
    choices:[
      { t:'提前进山打猎', r:s => { s.add({vit:2,wealth:1}); if (s.risk(0.18)) { s.add({vit:-5}); return '你打到两头，也在雪里摔了一跤。'; } return '你打到两头。肉熏起来，能吃到来年。'; } },
      { t:'把柴火备足', r:s => { s.add({vit:1,will:2}); return '你劈了半个月的柴。雪下来的时候，屋里是干的。'; } },
      { t:'下山找活', r:s => { s.add({fars:2,wealth:1}); return '你下了山。镇上的活不多，但总比在山上等雪强。'; } }
    ]
  },
  {
    id:'kjerag_town_market_1094', w:5, once:true, settlement:['town'],
    cond:s => s.country==='谢拉格' && inYears(1094,1099)(s) && s.age>=14 && atPlace(['图里卡姆','图里卡姆工业区','科林斯镇'])(s),
    text:s => '集市上多了不少新东西：玻璃、铁盒、带齿轮的小玩意儿。摊主说都是从山口进来的，有人买，也有人只看。',
    choices:[
      { t:'买一件稀罕的', r:s => { s.add({wealth:-1,know:2,fars:1}); return '你买了一个小铁盒。盖子上刻着一座你不认识的城市。'; } },
      { t:'倒手赚一笔', r:s => { s.add({wealth:2,know:1}); return '你转手卖给了下一个人。钱不多，但够买盐。'; } },
      { t:'看看就走', r:s => { s.add({will:1}); return '你看了很久，什么也没买。摊主也没催。'; } }
    ]
  },
  {
    id:'kjerag_old_song', w:5, once:true, settlement:['town','wild'],
    cond:s => s.country==='谢拉格' && inYears(1090,1101)(s) && s.age>=16,
    text:s => '有人在山路上唱一首很老的歌。歌词讲的是一个人上山，再没有回来。唱歌的人自己也记不全。',
    choices:[
      { t:'跟着哼', r:s => { s.add({will:2,know:1}); return '你跟着哼了两句。调子记得，词记不全。'; } },
      { t:'问他歌里的山在哪', r:s => { s.add({know:2,fars:2}); return '他说：没有哪座山，唱的是所有山。'; } },
      { t:'听一会儿，继续赶路', r:s => { s.add({will:1}); return '你听了一会儿。歌停在半句上，你也没有回头。'; } }
    ]
  },
  {
    id:'kjerag_child_snow_1095', w:4, once:true, settlement:['town','wild'],
    cond:s => s.country==='谢拉格' && inYears(1090,1100)(s) && s.age>=5 && s.age<=12,
    text:s => '雪停了以后，你和几个孩子爬上村口的雪堆。最高的一层踩下去是空的，有人先掉了进去。',
    choices:[
      { t:'把人拉出来', r:s => { s.add({will:2,fame:1}); return '你抓住他的手，把他拖了出来。他嘴上说没事，手一直在抖。'; } },
      { t:'先笑，再拉', r:s => { s.add({fame:1,will:1}); return '你先笑了。他也笑，然后你们一起把他拽出来。'; } },
      { t:'跑回去叫人', r:s => { s.add({fars:2}); return '你跑回去叫人。大人来的时候，他自己已经爬出来了。'; } }
    ]
  },
  {
    id:'kjerag_temple_pilgrim_1099', w:6, once:true,
    cond:s => s.country==='谢拉格' && inYears(1098,1100)(s) && s.age>=16 && atPlace(['圣山','蔓珠院','图里卡姆','谷地','科林斯镇'])(s),
    text:s => '蔓珠院来了几个从山外回来的朝圣者。他们带回来的不是供品，是一路的见闻：海、移动城市、伦蒂尼姆的黑烟。',
    choices:[
      { t:'听他们讲山外', r:s => { s.add({know:3,fars:2}); return '你听了一夜。有人讲到伦蒂尼姆的时候停了很久。'; } },
      { t:'去帮忙安置', r:s => { s.add({fame:2,will:2}); return '你帮他们把驮兽牵到棚里。他们说了很多次谢谢。'; } },
      { t:'问圣女怎么看', r:s => { s.add({know:2,will:1}); return '有人答：圣女看的是山，不是山外。'; } }
    ]
  },
  {
    id:'kjerag_foreign_goods_1099', w:5, once:true, settlement:['town'],
    cond:s => s.country==='谢拉格' && inYears(1098,1100)(s) && s.age>=16 && atPlace(['图里卡姆','科林斯镇'])(s),
    text:s => '车站的货单上多了维多利亚的布、卡西米尔的铁器，还有几箱没有写名字的东西。管事说，不要问。',
    choices:[
      { t:'照单搬货', r:s => { s.add({vit:1,wealth:2}); return '你搬了一天。箱子里有东西在响，你没有停。'; } },
      { t:'偷偷记下货号', r:s => { s.add({know:2,fars:2}); if (s.chance(0.2)) { s.add({fame:-1}); return '你记下了几个号。第二天，管事换了册子。'; } return '你记下了几个号，后来没有用上。'; } },
      { t:'回村，不碰这些', r:s => { s.add({will:2}); return '你回了村。车站的灯还亮着，照不到山口。'; } }
    ]
  },
  {
    id:'kjerag_worker_bonus_1099', w:5, once:true,
    cond:s => s.country==='谢拉格' && inYears(1098,1101)(s) && s.age>=18 && careerIn(['工人','公司职员','矿工'])(s),
    text:s => '喀兰贸易发了一笔“山口补贴”。钱不多，管事说这是跟着外头的行情涨的。有人问：那我们的行情呢？',
    choices:[
      { t:'收下，不多说', r:s => { s.add({wealth:2,will:1}); return '你收下了。钱够添一件冬衣。'; } },
      { t:'当面问一句', r:s => { s.add({fame:2,will:2,know:1}); if (s.chance(0.25)) { s.add({wealth:-1}); return '管事记下了你的名字，说下次开会叫你。'; } return '管事说：先拿着。你也没再问。'; } },
      { t:'跟工友商量', r:s => { s.add({fame:2,know:1}); return '你们在工棚里说到半夜。第二天照常上工。'; } }
    ]
  },
  {
    id:'kjerag_mountain_rumor_1100', w:5, once:true, settlement:['wild'],
    cond:s => s.country==='谢拉格' && s.year===1100 && s.age>=14 && atPlace(['弗根山','无名村庄','乡下','矿区'])(s),
    text:s => '山里传着一个消息：有人在北边的矿道里看见了不该有的东西。看见的人不肯细说，只说要变天了。',
    choices:[
      { t:'去找说这话的人', r:s => { s.add({fars:2,know:2}); if (s.chance(0.2)) { s.add({vit:-2}); return '你走了半天，找到一间空屋。人已经走了。'; } return '你找到了他。他只说：到时候你就知道了。'; } },
      { t:'把话当耳旁风', r:s => { s.add({will:1}); return '你没往心里去。山上的风每天都带不同的消息。'; } },
      { t:'先囤点粮', r:s => { s.add({wealth:-1,will:2}); return '你囤了半袋粮。说不清为什么，就是觉得该囤。'; } }
    ]
  },
  {
    id:'kjerag_rebuild_market_1102', w:6, once:true, settlement:['town'],
    cond:s => s.country==='谢拉格' && inYears(1102,1104)(s) && s.age>=16 && atPlace(['图里卡姆','三号站台','科林斯镇','银心湖'])(s),
    text:s => '站台重新开了，摊子先摆到铁轨外的空地上。卖热茶的、补靴子的、替人写货签的都来了；三族的车队和喀兰贸易的货车挤在一处，谁也不肯先让。有人说是好事，有人说太快了。',
    choices:[
      { t:'去站台找活', r:s => { s.add({vit:2,wealth:2}); return '你在站台搬了三天货。工钱比灾前高，也有很多人抢。'; } },
      { t:'摆个小摊', r:s => { s.add({wealth:2,know:1,fame:1}); return '你卖热茶和干粮。来往的人比从前多，话也比从前少。'; } },
      { t:'回山里清点损失', r:s => { s.add({will:2,fars:1}); return '你回了山里。雪化了，露出来的东西比预想的多。'; } }
    ]
  },
  {
    id:'kjerag_rebuild_faith_1102', w:6, once:true,
    cond:s => s.country==='谢拉格' && inYears(1102,1104)(s) && s.age>=16,
    text:s => '灾后第一次大典办得很简。有人问：耶拉冈德为什么没有拦住那场雪？台下没有人立刻回答。',
    choices:[
      { t:'等老人回答', r:s => { s.add({will:2,know:2}); return '老人说：祂没有拦，但山留下了我们。你听完，没有完全信，也没有完全不信。'; } },
      { t:'去问修士', r:s => { s.add({know:3,fars:1}); return '修士说：先修屋顶，再问为什么。你去做事了。'; } },
      { t:'自己上山坐一会儿', r:s => { s.add({will:3,fars:1}); return '你坐到天黑。山上没有答案，只有风声。'; } }
    ]
  },
  {
    id:'kjerag_rebuild_mourning_1102', w:5, once:true,
    cond:s => s.country==='谢拉格' && inYears(1102,1104)(s) && s.age>=16,
    text:s => '有人家还没把死者的名字刻完。刻碑的人说，石头不够，得等下一批从山口进来。',
    choices:[
      { t:'去帮忙刻', r:s => { s.add({will:2,fame:1,know:1}); return '你帮了几天。刻到一半，手抖得握不住凿子。'; } },
      { t:'送点吃的过去', r:s => { s.add({will:2,fame:2,wealth:-1}); return '你送了一袋面。开门的人接过去，没有说谢谢，只是点了点头。'; } },
      { t:'不打扰', r:s => { s.add({will:1}); return '你从门口走过。里面的人在念名字，声音很低。'; } }
    ]
  },
  {
    id:'kjerag_foreign_aid_1103', w:5, once:true, settlement:['town'],
    cond:s => s.country==='谢拉格' && inYears(1103,1104)(s) && s.age>=16 && atPlace(['图里卡姆','银心湖','三号站台','科林斯镇'])(s),
    text:s => '莱茵生命的人在湖边搭了观测棚。他们说这是帮忙，也说这是研究。喀兰贸易的人陪着，话说得很客气。',
    choices:[
      { t:'去观测棚帮忙', r:s => { s.add({know:3,fame:1}); return '你搬了几天仪器。他们问你的名字，也问你住在哪座山。'; } },
      { t:'问他们天灾还会不会来', r:s => { s.add({know:2,fars:2}); return '他们说：会，但可以提前知道。你把这句话记住了。'; } },
      { t:'离远点', r:s => { s.add({will:1,fars:1}); return '你没有靠近。观测棚的灯亮到很晚。'; } }
    ]
  },
  {
    id:'kjerag_new_road_1103', w:5, once:true,
    cond:s => s.country==='谢拉格' && inYears(1102,1104)(s) && s.age>=16 && careerIn(['工人','信使','商人','公司职员'])(s),
    text:s => '灾后修的第一条新路通了。路不宽，但能走驮兽。有人说这条路会一直修到山口，也有人说修到一半就会停。',
    choices:[
      { t:'跟着修路队走', r:s => { s.add({vit:2,wealth:1,fars:1}); return '你跟着修了半个月。路往前长，人往后退。'; } },
      { t:'先跑一趟试试', r:s => { s.add({fars:2,wealth:2}); return '你牵着驮兽走了一趟。路不好，但比旧路快。'; } },
      { t:'留在原地', r:s => { s.add({will:1}); return '你没有走。新路从村口过，带走了几个年轻人。'; } }
    ]
  },
  {
    id:'kjerag_silverash_company', w:6, once:true,
    cond:s => s.country==='谢拉格' && s.family==='希瓦艾什' && inYears(1091,1103)(s) && s.age>=16 && careerIn(['公司职员','商人','工人','信使'])(s),
    text:s => '喀兰贸易的管事把你叫去，问愿不愿意跑一条新线。线从图里卡姆到银心湖，还没完全修好。',
    choices:[
      { t:'接这条线', r:s => { s.add({fars:2,wealth:2,know:1}); return '你接了。路上有一段没有路标，你靠记忆走。'; } },
      { t:'留在原来的岗位', r:s => { s.add({will:2,know:1}); return '你留了下来。管事没说什么，只把单子给了别人。'; } },
      { t:'问这条线运什么', r:s => { s.add({know:2,fars:1}); return '管事说：运谢拉格需要的东西。你没有再问。'; } }
    ]
  },
  {
    id:'kjerag_paleroche_shrine_guard', w:6, once:true,
    cond:s => s.country==='谢拉格' && s.family==='佩尔罗契' && inYears(1091,1101)(s) && s.age>=16 && careerIn(['卫士','猎人','牧民'])(s),
    text:s => '佩尔罗契的营地要抽人去守圣山山门。老兵说这活不轻松，但能离蔓珠院近一点。',
    choices:[
      { t:'报名去守山门', r:s => { s.add({vit:2,will:3,fame:2}); return '你上了山门。风大，夜里要两个人轮着添火。'; } },
      { t:'留在原来的营地', r:s => { s.add({will:1,know:1}); return '你留下了。山门的事，后来是别人去的。'; } },
      { t:'问一句守的是什么', r:s => { s.add({know:2,fars:2}); return '老兵说：守的是路。山自己不需要人守。'; } }
    ]
  },
  {
    id:'kjerag_ratatos_ledger', w:6, once:true,
    cond:s => s.country==='谢拉格' && s.family==='布朗陶' && inYears(1091,1101)(s) && s.age>=16 && careerIn(['商人','公司职员','信使'])(s),
    text:s => '布朗陶家的账房丢了一页账。管事没有声张，只让你们把当天的货单重新抄一遍。',
    choices:[
      { t:'照实重抄', r:s => { s.add({know:2,will:2}); return '你抄到半夜。有一笔数对不上，管事说：先放着。'; } },
      { t:'私下查那一页', r:s => { s.add({fars:2,know:3}); if (s.chance(0.2)) { s.add({fame:-2}); return '你查到了不该查的人。第二天，账房换了锁。'; } return '你查到一笔走货记录，收货人没有名字。'; } },
      { t:'装作不知道', r:s => { s.add({will:1,wealth:1}); return '你照常干活。少了一页的账本，后来又被填上了。'; } }
    ]
  },
  {
    id:'kjerag_mazhu_outer', w:6, once:true,
    cond:s => s.country==='谢拉格' && s.career==='修士' && s.careerTier<=1 && inYears(1091,1103)(s) && s.age>=16 && atPlace(['蔓珠院','圣山'])(s),
    text:s => '你在蔓珠院的前院做事。后殿的门今天开得比平时早，出来的人脸色不太一样；没有人告诉你里面发生了什么。',
    choices:[
      { t:'把前院的事做好', r:s => { s.add({will:2,know:1}); return '你把水缸挑满，把讲经堂扫干净。后殿的门又关上了。'; } },
      { t:'找相熟的长老问一句', r:s => { s.add({know:2,fars:1}); if (s.chance(0.25)) { s.add({fame:-1}); return '长老说：不该问的别问。你记住了。'; } return '长老只说：大人物的事，我们做不了主。'; } },
      { t:'去门口听', r:s => { s.add({fars:2,know:1}); return '你听见里面有人提到“还政”两个字。别的话听不清。'; } }
    ]
  },
  {
    id:'kjerag_child_book_1092', w:4, once:true, settlement:['town','wild'],
    cond:s => s.country==='谢拉格' && inYears(1090,1099)(s) && s.age>=6 && s.age<=13,
    text:s => '你在家里翻到一本旧册子，封面已经掉了。里头画着山、兽和一条从未走过的路。',
    choices:[
      { t:'一页页看', r:s => { s.add({know:2,fars:1}); return '你看了一个下午。很多字不认识，但图记住了。'; } },
      { t:'拿去问老人', r:s => { s.add({know:2,will:1}); return '老人看了很久，说：这是你爷爷那辈人画的。'; } },
      { t:'放回去', r:s => { s.add({will:1}); return '你把册子放回原处。后来再找，已经找不到了。'; } }
    ]
  }
];
