import type { EventDef } from "../../../../types";
import { atPlace, careerIn, inYears } from "../../../cond";
import { URSUS_DISTRICTS, placesAt } from "../../../misc";
import { ARMIES } from "../../../armies";

/* 乌萨斯事件：社会与市井（贵族、舞会、酒馆、面包、边境镇、盘铺子）（11 个事件） */
export const URSUS_EVENTS_SOCIETY: EventDef[] = [
{
      id:'rhodes', careerEntry:true, w:4, once:true,
      cond:s => s.country!=='乌萨斯' && s.country!=='谢拉格' && s.year>=1094 && s.age>=16 && s.career!=='干员'
                && (s.infected || s.stats.arts>=68 || s.stats.fame>=45 || s.stats.know>=68),
      text:s => '罗德岛的办事处开到了这里。来人穿着白外套，说话很慢，问得却很细。他说完正事，又补了一句：「如果你愿意，我们可以给你一个位置。」',
      choices:[
        { t:'签。', r:s => { s.setCareer('干员',0); s.add({know:3,fame:4}); s.flag('rhodes'); if (s.infected) s.cure(12); return '你签了字。制服合身，宿舍很小。你第一次有了「档案」这种东西。'; } },
        { t:'先问问能治到什么程度', r:s => { s.add({know:2}); if (s.infected) s.cure(8); return '他们没给承诺，只给了方案和一张价目表。你看了很久。'; } },
        { t:'拒绝。我不欠谁的。', r:s => { s.add({will:3,fame:-2}); return '你谢过他们，说自己还有事没做完。他们没多问。'; } }
      ]
    },
{
      id:'ursus_ball', w:8, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.estate==='贵族' && s.year<=1102 && s.age>=16 && s.age<=28,
      text:s => '舞会在旧厅。所有人都在看谁和谁跳第一支——那不是跳舞，是把两家的田、两家的军功、两家的名字放在一起称。',
      choices:[
        { t:'按家里的意思跳', r:s => { s.add({wealth:3,fame:4,will:-2}); return '你跳了。第二天，家里的账上多了一笔嫁妆，少了一个可以自己决定的事。'; } },
        { t:'装病离席', r:s => { s.add({will:3,fame:-2}); return '你在走廊上站了半夜，听里面的音乐。回去时父亲没问你身体怎么样。'; } },
        { t:'去后厅听人说话', r:s => { s.add({know:4,will:2}); if (s.chance(0.3)) { s.add({fame:-3}); return '你听到了两个名字，还有一句「等过了这个冬天」。之后有人在门口拦过你一次。'; } return '后厅的人只谈钱和地。你听了一晚，学会了一套说话的方式。'; } },
  { t:'请人替你跳第一支', r:s => { if (s.stats.wealth>=2) { s.add({wealth:-2,fame:1,will:1}); return '你花了钱，找了个体面的替身。第二天的闲话里没有你的名字——这也算一种成功。'; } s.add({will:2,fame:-2}); return '你拿不出那笔钱。第一支还是落在了你手上。'; } }
      ]
    },
{
      id:'ursus_estate', w:8, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.estate==='贵族' && s.year<=1104 && s.age>=18,
      text:s => '家里来信说今年收成不好，佃户求减租。信里夹了一页账，抄得很整齐——你家的仓库是满的。',
      choices:[
        { t:'减租', r:s => { s.add({fame:5,wealth:-2,will:3}); return '你减了三成。管事说这样下去不行，你说那就先这样。那年冬天，佃户家的孩子没少。'; } },
        { t:'照账收', r:s => { s.add({wealth:3,fame:-2}); return '你按账本收。数字很好看。开春的时候，有两户人家不见了。'; } },
        { t:'亲自去田里看看', r:s => { s.add({know:3,will:2}); if (s.chance(0.4)) { s.add({fame:2,wealth:-1}); return '你在田埂上站了一下午。回来之后你改了账，没跟任何人解释。'; } return '你去了，什么也没看出来。田就是田，人就是人。'; } },
  { t:'把仓库开一半', r:s => { s.add({wealth:-3,fame:4,will:2}); return '你开了仓。管事的脸都白了，但那年冬天没人来借粮——因为他们不用借。'; } }
      ]
    },
{
      id:'ursus_tavern', w:6, once:true,
      cond:s => s.country==='乌萨斯' && s.age>=17,
      text:s => '酒馆里三张桌子吵成了一桌：一边是自由民，一边是退伍的兵，一边是个穿得还算体面的年轻人。他们吵的是同一件事——这片地到底该听谁的。',
      choices:[
        { t:'站在自由民这边', r:s => { s.add({fame:2,will:2}); if (s.chance(0.25)) { s.add({vit:-4}); return '你说了两句，被人一拳打在桌上。老板把你们全赶了出去，酒钱照收。'; } return '你说完，那个退伍兵沉默了一会儿，给自己倒了一杯。'; } },
        { t:'谁都不帮，喝酒', r:s => { s.add({will:1,wealth:-1}); return '你喝到打烊。出门的时候，雪已经埋到脚踝。'; } },
        { t:'站到那个年轻人那边', r:s => { s.add({wealth:2,fame:-2}); if (s.chance(0.3)) { s.add({fame:3}); return '他记住了你，第二天让人送来一张名片。'; } return '他笑了笑，替你付了酒钱，什么也没说。'; } },
  { t:'替两边各买一轮酒', r:s => { if (s.stats.wealth>=1) { s.add({wealth:-1,fame:2,will:1}); return '酒一上桌，气氛就软了。后半夜他们开始一起骂上头。'; } s.add({will:1}); return '你摸出几个钱，不够一轮。于是你只是听着。'; } }
      ]
    },
{
      id:'ursus_freeholder', w:6, once:true,
      cond:s => s.country==='乌萨斯' && careerIn(['农人','流民','工人','牧民'])(s) && s.age>=15,
      text:s => '移动城市停在二十里外，收皮子、收粮、收人手。管事把价压到一半，说今年就这个价，卖不卖随你。',
      choices:[
        { t:'卖了，换点盐和铁', r:s => { s.add({wealth:1,know:2}); return '你换了盐、铁和一盒火柴。皮子没了，冬天还得再打。'; } },
        { t:'不卖，自己想办法', r:s => { s.add({will:3,wealth:-1}); if (s.chance(0.3)) { s.add({wealth:2}); return '你走了三天，把皮子卖给了另一个城的贩子，价钱高了一倍。'; } return '皮子压在手里，发霉了一半。'; } },
        { t:'跟着城市走', r:s => { s.add({fars:2,know:2}); s.place='某座移动城市'; s.add({will:1}); return '你跟着城市走了。城里的日子不好过，但至少有灯。'; } }
      ]
    },
{
      id:'ursus_death_notice', w:7, once:true,
      cond:s => s.country==='乌萨斯' && s.age>=10,
      text:s => '穿军装的人敲开了隔壁的门，递过去一张纸和一个铁盒。隔壁的女人看了很久，问他：这上面写的是他吗。',
      choices:[
        { t:'过去陪她坐一会儿', r:s => { s.add({will:3,fame:1}); return '你陪她坐到天黑。她一句话也没说，只是一直在叠那张纸。'; } },
        { t:'把门关上', r:s => { s.add({will:1}); return '你关上了门。那天晚上，你听见隔壁有很小的声音。'; } },
        { t:'去问那个人，怎么死的', r:s => { s.add({know:2,will:2}); if (s.chance(0.3)) { s.add({fame:-2}); return '他说了四个字：「执行任务」。然后让你别再问。'; } return '他说是在边境。再多的，他自己也不知道。'; } },
        { t:'把自家的柴分一半过去', r:s => { s.add({wealth:-1,will:2,fame:2}); return '你劈了半垛柴放在她门口。第二天，柴少了一半，门口多了一碗汤。'; } }
      ]
    },
{
      id:'ursus_grain_deal', w:6, once:false,
      cond:s => s.country==='乌萨斯' && s.career==='商人' && s.age>=18 && inYears(1085, 1103)(s),
      text:s => '粮价又涨了。仓库里那批货，现在出手能赚三成；再压一压，也许能赚五成——如果城里不乱的话。',
      choices:[
        { t:'现在出手', r:s => { s.add({wealth:3,know:1}); return '你出了手。价钱不算最高，但钱到了手里。'; } },
        { t:'再压一压', r:s => { s.add({wealth:5,fame:-1}); if (s.chance(0.35)) { s.add({wealth:-6,fame:-2}); return '城里先乱了。货砸在仓库里，最后按官价收走了一半。'; } return '你又等了半个月。等到了价钱，也等到了一句「发国难财的」。'; } },
        { t:'按官价卖给官仓', r:s => { s.add({fame:3,wealth:-1}); return '你把货卖给了官仓。管事的人多看了你一眼，说不容易。'; } }
      ]
    },
{
      id:'ursus_woman_soldier', w:6, once:true,
      cond:s => s.country==='乌萨斯' && s.gender==='女' && s.career==='军人' && s.age>=18 && s.age<=26,
      text:s => '连里只有你们几个女的。分装备的时候总是先紧着别人，轮到你们，剩下的尺码都不对。',
      choices:[
        { t:'自己改，改到能穿', r:s => { s.add({know:3,will:3,vit:1}); return '你把靴子改了两寸，护具的带子重缝了一遍。后来全连的女兵都来找你改。'; } },
        { t:'去找上面要说法', r:s => { s.add({fame:3,will:2}); if (s.chance(0.3)) { s.add({fame:-2}); return '上面说「记下了」。第二年，装备表上多了一栏女式尺码，但没有实物。'; } return '你要到了。虽然只是几双靴子，但那是你自己要来的。'; } },
        { t:'忍着', r:s => { s.add({vit:-2,will:2}); return '你忍着。行军的时候，脚上的泡一层压一层。'; } },
  { t:'找军需官换一批合身的', r:s => { if (s.stats.wealth>=1) { s.add({wealth:-1,know:2}); return '你自掏腰包，找军需官换了一批。他不情愿，但收了钱。'; } s.add({will:1}); return '军需官把柜门一关，说没有就是没有。'; } }
      ]
    },
{
      id:'ursus_border_town', w:7, once:true,
      cond:s => s.country==='乌萨斯' && s.age>=13 && atPlace(['乌卡边境','无名小镇','无名村庄','苔原'])(s),
      text:s => '这边境小镇两边都管，两边又都不管。驻军换防的日子，是全镇唯一能做生意的时候。',
      choices:[
        { t:'做驻军的生意', r:s => { s.add({wealth:2,know:2}); return '你卖给他们酒、烟和消息。他们给的价钱不算公道，但从不拖欠。'; } },
        { t:'替对岸的人带路', r:s => { s.add({fars:3,wealth:2,fame:-3}); if (s.chance(0.3)) { s.add({vit:-5}); return '你被抓过一次，挨了顿打，货也没了。但这行还是有人干。'; } return '你带过几趟。路是雪上的，第二天就没了。'; } },
        { t:'去当兵', roles:['civilian','student','noble','infected','retired'], when:s => !careerIn(['军人','内卫'])(s), r:s => { s.setCareer('军人',0); s.add({vit:3}); return '你当兵了，驻守的是这座边境小镇。'; } }
      ]
    },
{
      id:'ursus_zamos', w:7, once:true,
      cond:s => s.country==='乌萨斯' && inYears(1102, 1102)(s) && s.month<=2 && s.career!=='军人' &&
                (careerIn(['游击队员', '流民'])(s) || !s.career) && (s.infected || s.has('reunion')) && s.age>=16,
      text:s => '扎莫列斯的动力层坏了，整座城动不了。上头说，先把人送出去；也有人说，守着城，让城里的人先走。',
      choices:[
        { t:'护送平民出城', r:s => { s.add({fame:3,will:4,vit:-2}); if (s.chance(0.3)) { s.add({vit:-7}); return '你护着队伍走出城墙，回头时天已经亮了。有人在你背上哭了一路。'; } return '队伍走出去了。你们在城外分了最后一点水。'; } },
        { t:'留下修动力层', r:s => { s.add({know:4,will:3}); if (s.chance(0.35)) { s.add({vit:-6}); s.expose(8); return '动力层没修好，你们的命先折进去一半。最后是有人拿自己的源石技艺烧了它。'; } return '动力层还是没起来，但你们把时间拖到了足够长。'; } },
        { t:'走，别管这城了', r:s => { s.add({will:-2,wealth:1}); s.exile(); return '你走了。后来听说那座城最后撞在了要塞上，也听说有人活着出来了。'; } }
      ]
    },
{
      id:'ursus_shop', careerEntry:true, w:6, once:true,
      cond:s => s.country==='乌萨斯' && s.estate==='贵族' && s.age>=16 && s.age<=40 && s.stats.wealth>=1 && s.career!=='商人' && !careerIn(['军人','内卫','整合运动','自救军','深池','学生','图林追随者','起义矿工'])(s),
      text:s => '街口那间铺子空了半年。房东听说你家的名号，态度立刻软了——在乌萨斯，铺子得挂在某个贵族的名字底下才开得下去。你算了算手头的钱：够盘下来，但撑不过三个月。',
      choices:[
        { t:'盘下来试试', r:s => { s.leaveCareer(); s.setCareer('商人',0); s.add({wealth:-2,will:2,know:1}); return '你盘下了铺子。头一个月卖出去的东西，比你想的少。'; } },
        { t:'先给人跑腿看看门路', r:s => { s.add({know:2,fars:3,wealth:1}); return '你替人跑了半年腿，摸清了进货的门路——也摸清了哪些人不该惹。'; } },
        { t:'不盘，钱留着', r:s => { s.add({wealth:1,will:1}); return '你没盘。半年后那铺子改成了仓库。'; } }
      ]
    }
];
