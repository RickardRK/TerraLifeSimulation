import type { EventDef } from "../../../../types";
import { atPlace, inYears } from "../../../cond";

/* 谢拉格本地职业线：每个本地行当至少有一条自己的事，不让通用/外邦事件顶替。 */
export const KJ_EVENTS_CAREERS: EventDef[] = [

{
  id:'kjerag_monk_ritual', w:8, once:true,
  cond:s => s.country==='谢拉格' && s.career==='修士' && s.age>=18 && inYears(1090,1103)(s) && atPlace(['蔓珠院','圣山'])(s),
  text:s => '蔓珠院的晨祷比山下的天亮得更早。你跪在讲经堂里，膝盖下的石板还是冷的；领经的修士说，今天要念的是「山会记得」。',
  choices:[
    { t:'把整段念完', r:s => { s.add({will:3,know:2}); return '你念到最后一个字。殿外的雪停了，钟声才响。'; } },
    { t:'问一句：记住以后要做什么', r:s => { s.add({know:3,fars:1}); if (s.chance(0.25)) { s.add({fame:-1}); return '长老看了你很久，说：记住，不等于说出来。'; } return '长老说：记住以后，替没记住的人活。'; } },
    { t:'去扫阶前的雪', r:s => { s.add({will:1,fame:1}); return '你把阶前的雪扫开一条路。第一个上来的人没有道谢，只把帽檐压低了一点。'; } }
  ]
},
{
  id:'kjerag_monk_guest', w:7, once:true,
  cond:s => s.country==='谢拉格' && s.career==='修士' && s.age>=20 && atPlace(['蔓珠院','圣山'])(s),
  text:s => '山外来了一个人，说要见能做主的人。引路的修士都不在，只剩你一个坐在门边。',
  choices:[
    { t:'让他进来，先听他说', r:s => { s.add({know:2,fars:2}); if (s.chance(0.2)) { s.add({fame:-2}); return '你听他说完，才发现他把山门里的事问了个遍。引路的修士回来时，客人的茶已经凉了；那之后，你被派去扫了一个月的阶前雪。'; } return '你让他在门房坐下，只听了半炷香。他讲山外的路和海，也问你山里的雪什么时候化；你答得不多，但他走时记住了你的名字。'; } },
    { t:'按规矩，让他在门外等', r:s => { s.add({will:2,know:1}); return '你给他搬了一条长凳，没让进门。他等到天黑，把一封信放在门槛上就走了；信上没有名字，只画了一条路。'; } },
    { t:'去请引路的修士，不自己拿主意', r:s => { s.add({will:1,know:1}); return '你让外乡人在门房等，自己去请人。引路的修士回来时，外乡人已经走了，只留下一张写了一半的纸；修士看完，把它折好，说：这门以后你看紧些。'; } }
  ]
},
{
  id:'kjerag_herder_snowline', w:7, once:true,
  cond:s => s.country==='谢拉格' && s.career==='牧民' && s.age>=18 && inYears(1090,1103)(s) && atPlace(['佩尔罗契平原','佩尔罗契湖区','佩尔罗契山麓','布朗陶林地','乡下','无名村庄'])(s),
  text:s => '雪线又往上退了一截。老牧人把今年的草场画在木板上，说再退下去，冬天就得往更高的地方赶。',
  choices:[
    { t:'今年就按老牧人画的走', r:s => { s.add({fars:3,will:2}); return '你们赶着驮兽往上走。雪比去年薄，风却更硬。'; } },
    { t:'去山下问牧民能不能换一片草场', r:s => { s.add({know:2,wealth:-1}); return '山下的人把界线指给你看，说这一片已经许给了别家。'; } },
    { t:'自己往山里多走一天', r:s => { s.add({fars:2,vit:1,will:1}); if (s.chance(0.2)) { s.add({vit:-3}); return '你在山里多走了一天，找到一片背风的坡，也丢了一头驮兽。'; } return '你找到一片背风的坡。草不算好，但够撑过这个冬天。'; } }
  ]
},
{
  id:'kjerag_hunter_tracks', w:7, once:true,
  cond:s => s.country==='谢拉格' && s.career==='猎人' && s.age>=18 && inYears(1090,1103)(s) && atPlace(['雪线猎村','猎场','山区','无名小镇'])(s),
  text:s => '雪停之后，猎场上的脚印比往年多。老猎人说，不是兽多了，是山里的东西往低处下来了。',
  choices:[
    { t:'顺着脚印追下去', r:s => { s.add({fars:3,vit:2}); if (s.chance(0.25)) { s.add({vit:-4}); return '你追到一处背阴的坡，脚印突然断了；回程时你一直觉得有什么在后面。'; } return '你追到了一头瘦兽。肉不多，但够分给两户人家。'; } },
    { t:'先回村报信', r:s => { s.add({will:2,fame:2}); return '村里把猎队叫了回来。那天没有人上山，也没有人出事。'; } },
    { t:'在雪线边上守一夜', r:s => { s.add({will:2,fars:2}); return '你在雪里守到天亮。什么也没看见，只听见风把树上的雪吹下来。'; } }
  ]
},
{
  id:'kjerag_guard_watch', w:7, once:true,
  cond:s => s.country==='谢拉格' && s.career==='卫士' && s.age>=18 && inYears(1090,1103)(s) && atPlace(['圣山','蔓珠院','图里卡姆'])(s),
  text:s => '你值夜。圣山的阶前没有人，只有风从石缝里过。换班的人还要一个时辰才来。',
  choices:[
    { t:'按规矩走完这一圈', r:s => { s.add({will:2,vit:1}); return '你走了三圈，最后一圈时，东边的天已经发白。'; } },
    { t:'靠在墙边歇一会儿', r:s => { s.add({vit:1,will:-1}); if (s.chance(0.2)) { s.add({fame:-2}); return '你被巡夜的长老看见了。第二天，你的名字上了名单。'; } return '你没睡着，只是把眼睛闭了一会儿。'; } },
    { t:'去听一听阶下的动静', r:s => { s.add({fars:2,know:1}); return '阶下有两个人在低声说话。你听不清内容，只记住了其中一个的声音。'; } }
  ]
},
{
  id:'kjerag_messenger_route', w:7, once:true,
  cond:s => s.country==='谢拉格' && s.career==='信使' && s.age>=18 && inYears(1090,1103)(s),
  text:s => '山口封了半天。你背上的信不能等，绕路要多走一天，走山口要赌雪会不会再塌。',
  choices:[
    { t:'走山口，快一点', r:s => { s.add({fars:2,vit:2}); if (s.chance(0.3)) { s.add({vit:-4,wealth:-1}); return '你在半山腰遇上了落石。信送到了，封皮缺了一角。'; } return '你赶在天黑前过了山口。收信的人只说了句：比上一趟快。'; } },
    { t:'绕路，稳一点', r:s => { s.add({will:2,know:1}); return '你多走了一天。信送到时，对方已经等了很久，但没有责怪。'; } },
    { t:'把信交给同路的人，自己留下等路开', r:s => { s.add({fars:1,wealth:-1}); return '你等到路开才走。那封信比你早到，你不知道它路上经过了谁的手。'; } }
  ]
},
{
  id:'kjerag_merchant_ledger', w:7, once:true,
  cond:s => s.country==='谢拉格' && s.career==='商人' && s.age>=18 && inYears(1090,1103)(s) && atPlace(['图里卡姆','布朗陶货栈','布朗陶领地','科林斯镇','布里格关口'])(s),
  text:s => '货栈里来了一批没有写收货人的货。账房说先放着，等家里来人；你知道再放两天，仓租就要自己贴。',
  choices:[
    { t:'按货单上的旧名字送去', r:s => { s.add({fars:2,know:2,wealth:1}); return '收货的人已经不在了，接货的是他的侄子。对方看了货单很久，才签了字。'; } },
    { t:'拆开看看到底是什么', r:s => { s.add({know:3,fars:1}); if (s.chance(0.25)) { s.add({fame:-2,wealth:-1}); return '货是盐和铁。你还没来得及封回去，布朗陶家的人就进了门。'; } return '货是盐和铁，还有一叠旧信。你把信放回去，只记住了其中一个地名。'; } },
    { t:'照规矩，报给货栈管事', r:s => { s.add({will:2,wealth:1}); return '管事把货锁进了里间。第二天，货不在了，账上多了一笔没有名字的支出。'; } }
  ]
},
{
  id:'kjerag_clerk_ledger', w:7, once:true,
  cond:s => s.country==='谢拉格' && s.career==='公司职员' && s.age>=18 && inYears(1090,1103)(s) && atPlace(['图里卡姆','图里卡姆工业区'])(s),
  text:s => '喀兰贸易的账本又厚了一寸。管事让你把今年冬天走山口的车皮单独列一页，说家里要看。',
  choices:[
    { t:'照数字列清楚', r:s => { s.add({know:3,will:1}); return '你把每一列车皮都列上了。管事翻到最后一页，没说好，也没说不好。'; } },
    { t:'把几笔不太干净的车皮挪到别的月份', r:s => { s.add({know:2,wealth:1,fame:-1}); if (s.chance(0.25)) { s.add({fame:-2}); return '数字对上了，管事却多看了你一眼。那一页后来被抽走了。'; } return '数字对上了。管事把账本合上，什么也没问。'; } },
    { t:'去问这些车皮是往哪里去的', r:s => { s.add({fars:2,know:2}); return '管事的回答很简短：山外。你记住了他停顿的位置。'; } }
  ]
},
{
  id:'kjerag_worker_shift', w:7, once:true,
  cond:s => s.country==='谢拉格' && s.career==='工人' && s.age>=18 && inYears(1090,1103)(s) && atPlace(['图里卡姆','图里卡姆工业区','矿区','谷地','希瓦艾什领地','银心湖','布朗陶货栈','科林斯镇'])(s),
  text:s => '工头把班次表往墙上一贴：这个月夜班多一班，工钱按老样子。有人看完就把表撕了，也有人站着没动。',
  choices:[
    { t:'按表上夜班', r:s => { s.add({vit:1,wealth:2,will:-1}); return '夜班的灯比白天亮。你下班时，图里卡姆的雾还没散。'; } },
    { t:'去找工头问工钱', r:s => { s.add({will:2,fame:1}); if (s.chance(0.25)) { s.add({fame:-2,wealth:-1}); return '工头把表收了回去。下一班，最重的活分给了你。'; } return '工头沉默了一会儿，说这个月多给半成。'; } },
    { t:'和几个人一起不签', r:s => { s.add({will:3,fame:2,wealth:-1}); return '你们没有签。第二天，表上换了一批名字，活还是那些活。'; } }
  ]
},
{
  id:'kjerag_monk_wander', w:7, once:true, settlement:['town','wild'],
  cond:s => s.country==='谢拉格' && s.career==='修士' && s.age>=18 && inYears(1090,1103)(s) && atPlace(['乡下','无名村庄','无名小镇','佩尔罗契平原','佩尔罗契山麓','布朗陶林地'])(s),
  text:s => '你离开蔓珠院，沿着山道走了几天。村里的孩子围过来看你的袍子，老人问你今年还回不回去。',
  choices:[
    { t:'在村里住几天，替人念经', r:s => { s.add({will:2,fame:2,know:1}); return '你念了三天。没有人捐钱，走的时候门口多了两袋干粮。'; } },
    { t:'继续往下一个村子走', r:s => { s.add({fars:2,will:2}); return '你走到天黑，借宿在一间空屋里。屋顶漏风，但比雪线好。'; } },
    { t:'回蔓珠院去', r:s => { s.flag('transferred'); s.place='蔓珠院'; s.district='佩尔罗契领地'; s.add({will:2,know:2}); return '你回到蔓珠院。长老没问你去了哪里，只让你把阶前的雪扫了。'; } }
  ]
}
];
