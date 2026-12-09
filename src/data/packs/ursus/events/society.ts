import type { EventDef } from "../../../../types";
import { atPlace, careerIn, inYears } from "../../../core/cond";
import { URSUS_DISTRICTS, placesAt } from "../../../world/misc";
import { ARMIES } from "../../../core/armies";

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
      text:s => '家里来信说今年收成不好，农户求减租。信里夹了一页账，抄得很整齐——你家的仓库是满的。',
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
      id:'ursus_border_town', w:7, once:true,
      cond:s => s.country==='乌萨斯' && s.age>=13 && atPlace(['乌卡边境','无名小镇','无名村庄','苔原'])(s),
      text:s => '这边境小镇两边都管，两边又都不管。驻军换防的日子，是全镇唯一能做生意的时候。',
      choices:[
        { t:'做驻军的生意', r:s => { s.add({wealth:2,know:2}); return '你卖给他们酒、烟和消息。他们给的价钱不算公道，但从不拖欠。'; } },
        { t:'替对岸的人带路', r:s => { s.add({fars:3,wealth:2,fame:-3}); if (s.chance(0.3)) { s.add({vit:-5}); return '你被抓过一次，挨了顿打，货也没了。但这行还是有人干。'; } return '你带过几趟。路是雪上的，第二天就没了。'; } },
        { t:'去当兵', roles:['civilian','student','noble','infected','retired'], when:s => !s.has('retired') && !careerIn(['军人','内卫'])(s), r:s => { s.setCareer('军人',0); s.add({vit:3}); return '你当兵了，驻守的是这座边境小镇。'; } }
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
    },
{
      id:'ursus_katorga_after_worker', w:8, once:true, pri:2,
      cond:s => s.country==='乌萨斯' && s.career==='工人' && s.place==='圣骏堡' && s.year===1102 && s.month<=2 && (s.has('kt_worker_group') || s.has('kt_worker_cart') || s.has('kt_worker_break') || s.has('kt_worker_rear') || s.has('kt_worker_records') || s.has('kt_worker_crane') || s.has('kt_worker_ledger') || s.has('kt_worker_stair') || s.has('kt_worker_list') || s.has('kt_worker_talk') || s.has('kt_worker_union') || s.has('kt_worker_union2')),
      text:s => '卡托加的事情过去没几天，厂里重新开了门。门口的告示换了新的，工牌要重办；有人问你那天在不在墙外。',
      choices:[
        { t:'回厂上班，先保住工位', r:s => { s.flag('kt_worker_return'); s.add({ wealth:2, will:1 }); return '你回了厂。工位还在，工钱扣了三天。'; } },
        { t:'去工会，把名单交出去', r:s => { s.flag('kt_worker_union_after'); s.add({ fame:3, know:2 }); return '你把名单交给工会。接的人翻了两页，说：这些名字，厂里不会想看到。'; } },
        { t:'离开圣骏堡，去别处找活', r:s => { s.migrateTo('乌萨斯','乡下','wild','离开圣骏堡'); s.flag('kt_worker_leave'); s.add({ fars:3, will:2 }); return '你上了出城的车。卡托加的墙在回头里越来越小。'; } }
      ]
    },
{
      id:'ursus_worker_strike', w:11, once:true, pri:2,
      cond:s => s.country==='乌萨斯' && s.age>=16 && s.career === '工人' && !atPlace(['切尔诺伯格','泽尔格勒'])(s) && ((s.year===1101 && s.month>=11) || (s.year===1102 && s.month===1)),
      text:s => '厂子停了三天。说是能源要重新分配，可配给站门口的队伍一天比一天长。有人来叫你去卡托加：那边在闹，缺人手。',
      choices:[
        { t:'去卡托加', r:s => { s.place='圣骏堡'; s.add({will:2,fame:1}); s.startCampaign('katorga'); return '你跟着去了。卡托加那边的墙外，已经堆了不少东西。'; } , when:s => s.year===1101 },
        { t:'留在厂里等开工', r:s => { s.add({wealth:1,will:-1}); return '你留下了。第四天，厂子开了半天，又停了。'; } },
        { t:'去听审会看看', when:s => s.year===1102, r:s => { s.add({know:3,fame:1}); s.flag('kt_hearing'); return '你挤进旁听席。里面的人在问一个从卡托加出来的女孩，问得很慢。'; } },
      ]
    },
{
      id:'place_countryside_grain', cities: ['乡下'], settlement:['town', 'wild'], w:6, once:false, season:[2],
      cond:s => s.country==='乌萨斯' && careerIn(['农人','牧民','流民','工人'])(s) && s.age>=14,
      text:s => '收粮的车停在村口，秤是官秤。管事的说今年的价就这个价，谁不交就是抗命。',
      choices:[
        { t:'照数交了', r:s => { s.add({will:1,wealth:-1}); return '你把该交的交了。剩下的够不够过冬，得看明年。'; } },
        { t:'藏一半起来', r:s => { s.add({fars:2,wealth:1}); if (s.chance(0.3)) { s.add({wealth:-3,vit:-3}); return '他们搜了出来。粮拉走了，你也被带走问了半天。'; } return '你把一半埋在了后院。管事的人称完就走了。'; } },
        { t:'帮邻居一起藏', roles:['civilian','student','noble','infected','retired'], r:s => { s.add({fame:3,will:2,wealth:-1}); if (s.chance(0.2)) { s.flag('wanted'); return '村里有人去报了。名单上记了四户，你也在里面。'; } return '你们几家把粮食匀了匀。那个冬天没人饿死。'; } }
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
      id:'ursus_zamos', w:7, once:true,
      cond:s => s.country==='乌萨斯' && inYears(1102, 1102)(s) && s.month<=2 && s.career!=='军人' &&
                (careerIn(['游击队员', '流民'])(s) || !s.career) && (s.infected || s.has('reunion')) && s.age>=16,
      text:s => '消息传来：扎莫列斯的动力层坏了，整座城动不了。上头说，先把人送出去；也有人说，守着城，让城里的人先走。',
      choices:[
        { t:'护送平民出城', r:s => { s.add({fame:3,will:4,vit:-2}); if (s.chance(0.3)) { s.add({vit:-7}); return '你护着队伍走出城墙，回头时天已经亮了。有人在你背上哭了一路。'; } return '队伍走出去了。你们在城外分了最后一点水。'; } },
        { t:'留下修动力层', r:s => { s.add({know:4,will:3}); if (s.chance(0.35)) { s.add({vit:-6}); s.expose(8); return '动力层没修好，你们的命先折进去一半。最后是有人拿自己的源石技艺烧了它。'; } return '动力层还是没起来，但你们把时间拖到了足够长。'; } },
        { t:'走，别管这城了', r:s => { s.add({will:-2,wealth:1}); s.exile(); return '你走了。后来听说那座城最后撞在了要塞上，也听说有人活着出来了。'; } }
      ]
    },
{
      id:'ursus_reunion_seed', w:7, once:true,
      cond:s => s.country==='乌萨斯' && s.infected && inYears(1093, 1095)(s) && s.age>=14 && !s.has('reunion') && !careerIn(['整合运动','游击队员','图林追随者'])(s),
      text:s => '冻原上有人在收人。他们说得很慢，说感染者不该这样活着。说话的是个年轻女人，身后跟着几个拿旧弩的人。',
      choices:[
        { t:'跟着走', r:s => { s.setCareer('整合运动',0); s.flag('reunion'); s.place = (s.year >= 1096 ? '切尔诺伯格' : '乡下'); s.add({fame:3,will:3,wealth:-1}); return '你跟着走了。营地里有火，有汤，还有一面还没缝完的旗。'; } },
        { t:'留下，我还有家', r:s => { s.add({will:2}); return '你没走。她也没劝，只塞给你一小包药，说冷了就烧点东西取暖。'; } }
  ]
    },



/* 切尔诺伯格 · 收治区旁 */
    {
      id:'place_chernobog_ward', cities: ['切尔诺伯格'], settlement:['mobile', 'town'], w:6, once:true,
      cond:s => s.country==='乌萨斯' && s.place==='切尔诺伯格' && s.year<=1096 && s.age>=15,
      text:s => '收治区的围栏外蹲着几个人，等里面的人把药递出来。哨塔上的灯每三十秒扫一次。',
      choices:[
        { t:'替他们把药递进去', r:s => { s.add({will:3,fame:1}); if (s.chance(0.3)) { s.add({vit:-4}); s.expose(6); return '你被搜了身。药没送进去，手上多了几道口子。'; } return '你把药从铁丝网的破口塞进去。里面的人说了声谢谢，很轻。'; } },
        { t:'把这事报给哨塔', r:s => { s.add({wealth:1,fame:-3}); s.flag('informer'); return '哨塔的人下来带走了两个。你拿到了赏钱，走的时候没回头。'; } },
        { t:'走开，别惹麻烦', r:s => { s.add({know:1,will:-1}); return '你快步走过去了。那个破口一直在你脑子里。'; } }
      ]
    },

    {
      id:'infected_sweep', w:7, once:false,
      cond:s => s.infected && s.age>=16 && ['乌萨斯','维多利亚'].includes(s.country) && !careerIn(['内卫','干员','军人'])(s) && inYears(1096, 1103)(s),
      text:s => s.country === '维多利亚' ? '巡警按名册查证件。名单是提前写好的，念到名字的人被叫到一边。' : '纠察在挨户清查，说是查证件。名单是提前写好的，念到名字的人被带出去。',
      choices:[
        { t:'从后门走', r:s => { s.add({fars:3,vit:-2}); s.expose(4); if (s.risk(0.15)) { s.add({fame:-2,wealth:-2}); return '你从后门出去，正撞上另一队。东西被收了，人挨了两下。'; } return '你从后门出去，绕着走了一整条街。'; } },
        { t:'把证件递上去', r:s => { s.add({will:2,know:1}); if (s.risk(0.25)) { s.add({vit:-4,wealth:-3}); return '他看完证件，让你跟他走一趟。三天后你被放出来。'; } return '他看了很久，把证件还给你，挥手让你过去。'; } },
        { t:'把邻居家的孩子藏起来', roles:['civilian','student','noble','infected','retired'], r:s => { s.add({fame:3,will:3,vit:-2}); if (s.risk(0.2)) { s.add({fame:-3,wealth:-2}); return '藏人的事被发现了。你被带去问了话，孩子被带走。'; } return '你把孩子塞进夹墙。清查的人进来转了一圈。'; } }
      ]
    },
{
      id:'ursus_ethnic', w:7, once:true,
      cond:s => s.country==='乌萨斯' && s.race.n!=='乌萨斯' && s.age>=14,
      text:s => '你的证件上写着「乌萨斯国民」。街上的人不这么叫你，他们叫你「异族」——按他们的说法，乌萨斯是两个词：一个是国民，一个是民族。你只占前一个。',
      choices:[
        { t:'去办一张更硬的身份证明', r:s => { s.add({wealth:-2,know:3,will:1}); return '你跑了几趟，最后拿到一张盖了三个章的纸。它没用，但你带在身上。'; } },
        { t:'换个街区住', r:s => { s.add({wealth:-2,fars:2,fame:1}); return '新街区的人也不热情，但至少没人天天把这个词挂在嘴上。'; } },
        { t:'回他一句', r:s => { s.add({fame:2,will:2}); if (s.chance(0.35)) { s.add({vit:-4,fame:-2}); return '对方动了手。最后是你们两个都被带去局里，只有你被记了名字。'; } return '你回了一句。对方愣了一下，没接话，走了。'; } },
        { t:'记住那张脸', r:s => { s.add({will:3,fars:1}); return '你没说话，只是记住了他的脸、他的靴子和他的门牌号。这种东西你记得住很多。'; } }
      ]
    },
{
      id:'ursus_sarkaz_hate', w:8, once:true,
      cond:s => s.country==='乌萨斯' && s.race.n==='萨卡兹' && s.age>=10,
      text:s => '墙上的告示换了新的，上面写着「清除潜伏的祸根」。当天夜里，隔壁那家萨卡兹的窗户被砸了，没人报官。',
      choices:[
        { t:'把旧证件都烧了', r:s => { s.add({will:3,know:2,fame:-1}); return '你烧了一整夜。灰烬里还有没烧干净的图案，你用脚碾碎了。'; } },
        { t:'搬走，往萨卡兹多的地方去', r:s => { s.exile(); s.add({will:2,wealth:-3}); return '你们搬走了。新地方也不太平，但至少没人天天在你门口写东西。'; } },
        { t:'去把告示撕了', r:s => { s.add({fame:-2,will:5}); if (s.chance(0.4)) { s.add({vit:-6}); return '你撕了。第二天告示贴了两张，你被叫去问话，回来时少了两颗牙。'; } return '你撕了。有人看见了，什么也没说，第二天早上又贴上新的。'; } }
      ]
    }
];
