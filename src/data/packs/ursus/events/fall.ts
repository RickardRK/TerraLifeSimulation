import type { EventDef } from "../../../../types";
import { atPlace, careerIn, inYears } from "../../../cond";
import { NON_SOLDIER } from "../../../actors";
import { URSUS_DISTRICTS, placesAt } from "../../../misc";
import { ARMIES } from "../../../armies";

/* 乌萨斯事件：帝国末日与新乌萨斯（卡托加、圣骏堡陷落、政变、听证、1102 清算）（25 个事件） */
export const URSUS_EVENTS_FALL: EventDef[] = [
{
      id:'ursus_inspector', w:6, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && atPlace(['圣骏堡', '切尔诺伯格', '泽尔格勒', '布列斯克', '新城'])(s) && s.year<=1102 && s.age>=14,
      text:s => {
        const agents = s.year >= 1102 ? '特辖局' : '第三局';
        return careerIn(['军人', '内卫'])(s)
          ? `街口停着一辆黑色的车，没熄火。车上的人不下车，也不问话——${agents}来办一件事。营里昨天少了一个人，今天没人提他的名字。`
          : `街口停着一辆黑色的车，没熄火。车上的人不下车，也不问话——${agents}来办一件事。整条街的窗户都关上了，连牙兽都不叫。`;
      },
      choices:[
        { t:'低头，快步走开', r:s => { s.add({fars:1,will:1}); return '你走过去，全程没人看你一眼。这大概是那天最好的运气。'; } },
        { t:'把隔壁的人藏进地窖', roles:NON_SOLDIER, when:s => !careerIn(['军人','内卫'])(s), r:s => { s.add({will:5,fame:2}); if (s.chance(0.35)) { s.add({vit:-6,fame:-2}); return '门被敲开了。你挨了一顿打，人被带走，你们都没再提这件事。'; } return '车停了一夜，天亮前走了。人还在。'; } },
        { t:'说一个名字', roles:NON_SOLDIER, when:s => !careerIn(['军人','内卫'])(s), r:s => { s.add({wealth:1,fame:-4,will:-2}); return '你说了。车开走的时候，有人从窗帘缝里看你。之后那家的人再没出现过。'; } },
        { t:'回营报告，让军需官去处理', roles:['soldier'], r:s => { s.add({will:2,know:1}); return '你回营报告。军需官听完，只把册子合上，说：这事不用你管，也别再问。'; } },
        { t:'绕到街角，看他们进了谁家', roles:['soldier'], r:s => { s.add({know:3,fars:2}); if (s.chance(0.25)) { s.add({fame:-2}); return '你看见他们进了营部后院。第二天，后院的值班表换了名字。'; } return '你看清了门牌，也看清了门口站岗的人是谁。'; } }
      ]
    },
{
      id:'new_ursus_1102', w:8, once:true,
      cond:s => s.country==='乌萨斯' && s.year===1102 && s.month>=4 && s.month<=6 && s.age>=16,
      text:s => '皇帝下了退位诏书，帝国的名字被摘了下来，换成「新乌萨斯」。街上有人在拆牌子，也有人在捡牌子。',
      choices:[
        { t:'留下来，看看新的会是什么样', r:s => { s.add({will:4,fame:2}); return '你留下来。新政府的告示换了三种写法，你只看懂了最后一种：照旧干活。'; } },
        { t:'去报名，进新军', roles:['civilian','student','noble','infected','retired'], r:s => { s.setCareer('军人',1); s.flags.delete('deserter'); s.add({fame:3,vit:2}); return '你去报了名。登记的人问你为什么来，你说：总得有人站着。新政权发了大赦令，旧军籍上的污点一笔勾销。'; } },
        { t:'趁乱离开这个国家', r:s => { s.exile(); s.add({wealth:-3,will:2}); return '你走了。过境的时候，边检的人只看了一眼你的证件，就挥手放行。'; } }
      ]
    },
{
      id:'ursus_tutor', w:7, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.estate==='贵族' && s.age>=7 && s.age<=13,
      text:s => '家里请的先生教你读帝国史。书上说，伊戈尔大帝是「从养熊人变成了皇帝」。他让你背这一段，又问你：那他原来的名字呢？',
      choices:[
        { t:'照书上背', r:s => { s.add({know:3,fame:1}); return '你背得很熟。先生点点头，在纸上写了一个「可」。'; } },
        { t:'说书上没写', r:s => { s.add({know:4,will:3}); return '先生看了你很久，说：对，书上没写。这句话你别在别处说。'; } },
        { t:'反问：那我们家的名字呢', r:s => { s.add({will:4,know:2}); return '他笑了一下，说你们家的名字写在另一本书上——那本书不给孩子看。'; } }
      ]
    },
{
      id:'ursus_yurodstvo', w:6, once:true,
      cond:s => s.country==='乌萨斯' && inYears(1099, 1102)(s) && s.age>=14,
      text:s => '广场上有个赤脚的人在讲道，说皇帝会死，说帝国会烂，说这些话的人已经死了。听的人越来越多，军警来得越来越慢。',
      choices:[
        { t:'听完', r:s => { s.add({will:4,fame:2}); return '你听完才走。那天晚上，你第一次觉得这块地可能真的会变。'; } },
        { t:'扔两个铜板', r:s => { s.add({wealth:-1,will:2}); return '铜板落在碗里。他抬头看了你一眼，说：你会记得今天。'; } }
  ]
    },
{
      id:'ursus_saint_enters', w:8, once:true, pri:1, after:['E:ursus_capital_falls'], before:['Y1103'],
      cond:s => s.country==='乌萨斯' && s.place==='圣骏堡' && s.year===1102 && s.month>=2 && s.month<=3 && s.age>=14,
      text:s => '城门开了。不是被撞开的，是负责防务的沃尔金娜公爵从里面打开的。队伍最前面是个年轻女人，宫里的人叫她纳斯塔霞，女大公对外说她是乌萨斯的皇女。队伍里有人低声说：那不是人，是圣愚。街上的人先是不敢出声，后来有人跪下，然后整条街都跪了。',
      choices:[
        { t:'跟着跪下', r:s => { s.add({fame:2,will:2}); return '你也跪了。队伍走过去的时候，你听见有人在哭，也听见有人在笑。'; } },
        { t:'关窗，躲进屋里', roles:['civilian','student','noble','infected','retired'], r:s => { s.add({will:2,know:1}); return '你把窗户关死。外面响了很久，像过节，又像别的东西。'; } },
        { t:'趁乱去抢仓库', r:s => { s.add({wealth:3,fame:-3}); if (s.chance(0.3)) { s.add({vit:-5}); s.flag('wanted'); return '你抢到了一袋面，也挨了一棍。第二天城门口贴了通缉，画得不太像你。'; } return '仓库的门早就被撬开了。你扛走一袋面，没人管你。'; } },
        { t:'上街去看看，谁在管事', r:s => { s.startCampaign('forward'); s.add({will:2,fame:1}); return '你出了门。街上的人比你想的多，也比你想的安静。'; } }
      ]
    },
{
      id:'ursus_capital_falls', w:9, once:true, must:1102, month:2, pri:1,
      cond:s => s.country==='乌萨斯' && s.place==='圣骏堡' && s.age>=14,
      text:s => careerIn(['军人', '内卫'])(s)
        ? '圣骏堡打起来了。营里吹了集合号，可命令迟迟没有下来；街上已经有人开始搬路障，也有人在往城外走。'
        : '圣骏堡打起来了。第一天还有人赌三天就结束，第三天没人赌了，所有人都去找面粉和火柴。',
      choices:[
        { t:'守着家，哪也不去', roles:['civilian','student','noble','infected','retired'], when:s => !careerIn(['军人','内卫'])(s), r:s => { s.add({will:4,wealth:-2}); if (s.chance(0.3)) { s.add({vit:-6}); return '你家被搜过两次，墙上有弹孔。人都在，这已经算运气好。'; } return '你没出门。第八天，街上安静了，安静得不像城。'; } },
        { t:'去广场，看是谁赢了', when:s => !careerIn(['军人','内卫'])(s), r:s => { s.add({know:3,fame:2}); return '你去看了。旗子换了，念的名字也换了。人群里有哭的，也有笑的。'; } },
        { t:'带着家人往南走', roles:['civilian','student','noble','infected','retired'], when:s => !careerIn(['军人','内卫'])(s), r:s => { s.exile(); s.add({will:3,wealth:-3}); return '你们往南走。半路上碰到很多人，都是往南走的。'; } },
        { t:'把存粮分给邻居', roles:['civilian','student','noble','infected','retired'], when:s => !careerIn(['军人','内卫'])(s), r:s => { s.add({wealth:-2,fame:3,will:2}); return '你把面分成小份，挨家送。有人接了就走，有人抱着袋子哭了。'; } },
        { t:'回营，等集合号', roles:['soldier'], when:s => careerIn(['军人','内卫'])(s), r:s => { s.flag('coup_barracks'); s.add({will:3,fame:2}); return '你回到营里。营门口已经有人站岗，但谁也不说是谁下的命令。'; } },
        { t:'上街看哪边在调兵', roles:['soldier'], when:s => careerIn(['军人','内卫'])(s), r:s => { s.flag('coup_scout'); s.add({know:3,fars:3}); return '你在街角站了一下午。中央军往皇宫去，另一拨人往广场去，谁也不看谁。'; } },
        { t:'脱下军装，先护住家里人', roles:['soldier'], when:s => s.career === '军人', r:s => { s.leaveCareer(); s.setCareer('流民',0); s.flag('deserter'); s.add({fars:3,will:2,fame:-2}); return '你把军装塞进柜子最底层。出门时，街上已经没人认得出你。'; } }
      ]
    },
{
      id:'place_capital_petition', cities:['圣骏堡'], w:6, once:true, settlement:['mobile'],
      cond:s => s.country==='乌萨斯' && s.place==='圣骏堡' && s.age>=18,
      text:s => '官署外的石阶上坐满了人，手里都捏着纸。有人从早上坐到天黑，只为了让里面的人把纸接过去。',
      choices:[
        { t:'排队递上去', r:s => { s.add({will:3,know:1}); if (s.chance(0.3)) { s.add({wealth:-2}); return '纸被接了，然后没有下文。你在石阶上认识的一个人说：这就叫接了。'; } return '你递上去了。三个月后，你收到一张盖了章的纸，上面写着一行看不懂的话。'; } },
        { t:'找门路塞点东西', r:s => { if (s.stats.wealth>=2) { s.add({wealth:-2,fame:1}); return '东西递进去，第二天就有了回话。回话很短：可以。'; } s.add({will:1}); return '你摸遍衣袋，凑不出像样的东西。'; } },
        { t:'把纸贴在告示栏上', r:s => { s.add({fame:2,will:2}); if (s.chance(0.3)) { s.flag('registered'); s.add({fame:-3}); return '贴出去两个时辰就有人来撕。撕的人记住了你的脸。'; } return '纸在告示栏上贴了一整天。有人停下来读，读完就走了。'; } }
      ]
    },
{
      id:'zerograd_offer', w:9, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.infected && s.year===1102 && s.month>=1 && s.month<=2 && s.age>=16 && s.career!=='图林追随者',
      text:s => '泽尔格勒开了口子：接收感染者，管住、管药、管饭。消息沿着铁路一路传过来，安置点里人人都在说这四个字——「新家园」。去的人多，回来的人少，但没人细究为什么。',
      choices:[
        { t:'上车，去泽尔格勒', r:s => { s.startCampaign('zerograd_taint'); s.place='泽尔格勒'; s.flag('zerograd'); s.add({wealth:-1,know:1}); return '列车开了两天。到站时有人发给你一张卡片，上面写着编号，不写名字。'; }},
        { t:'先打听清楚', r:s => { s.add({fars:3,know:2}); if (s.chance(0.5)) { s.flag('zerograd_warned'); return '你问了三个回来的人。第一个说好，第二个不说话，第三个把手背给你看——整片都在发亮。'; } return '你打听了一圈，只打听到「去了的人都说好」。这话本身就够可疑。'; } },
        { t:'不去，离远一点', r:s => { s.add({fars:2,will:2}); return '你没去。后来听说那里确实管药，也听说城底下是空的。'; } }
      ]
    },
{
      id:'zerograd_truth', w:9, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.has('zerograd') && s.place==='泽尔格勒' && s.year===1102 && s.age>=16,
      text:s => '入冬之后你被编进了「能源开发」的班次。下去的地方不是车间，是石墙里面：一层层排着的不是机器，是人，手背都亮着。你终于明白「管药」是什么意思——药是拿来吊住命的，命是拿来填那座城的。',
      choices:[
        { t:'抄下编号，把名单带出去', r:s => { s.flag('zerograd_leak'); s.add({know:3,will:3,fame:-2}); if (s.chance(0.4)) { s.add({vit:-6}); s.expose(8); return '你把编号抄在衬里。出闸的时候被搜了一次，你不知道自己是运气好还是被放了一马。'; } return '你把编号抄在衬里带出去了。后来有人拿着同一份名单来找过你。'; } },
        { t:'跟图林走', r:s => { s.flag('zerograd_leave'); s.setCareer('游击队员',0); s.add({will:4,fame:2,vit:-2}); s.place='乡下'; return '集结那天她站在车顶上说了三句话。你跟着走了。回头时，城还在那儿，亮得像一台没关的机器。'; } , when:s => s.place!=='乡下' },
        { t:'留下来，先把药拿到手', r:s => { s.add({vit:3,will:-2,fame:-1}); s.expose(6); return '你留下来了。药是真的，剂量也是真的。只是每一片都要用别的东西换。'; } }
      ]
    },
{
      /* 《时间啊，向前！》：冬季资源调配紧急法（1102.1.23）之后一个多月，圣骏堡已在城头换过一轮旗。 */
      id:'time_forward', w:9, once:true, pri:1, month:3,
      cond:s => s.country==='乌萨斯' && s.place==='圣骏堡' && s.year===1102 && s.age>=16,
      text:s => '三月的一天，城里的岗哨换了人。有人在传：女大公回来了，皇女的车驾跟着她。也有人说，这只是开始。',
      choices:[
        { t:'上街去看看', r:st => { st.startCampaign('forward'); st.add({will:2}); return '你出了门。街上的人比你想的多，也比你想的安静。'; } },
        { t:'先回家，把家人聚齐', r:st => { st.add({fars:2,will:2}); return '你把家里人叫到一起。那天晚上，谁都没睡。'; } },
        { t:'趁乱离开这座城', r:st => { st.exile(); st.add({fars:3,wealth:-2}); return '你走了。城里的消息，你是在别处听说的。'; } }
      ]
    },
{
      id:'ursus_1102_call', w:9, once:true, pri:2,
      cond:s => s.country==='乌萨斯' && s.year===1102 && s.month>=1 && s.month<=2 && s.age>=15 && s.infected && s.place!=='泽尔格勒' && s.career!=='图林追随者',
      text:s => '铁路沿线又贴了告示：泽尔格勒接收感染者，管住、管药、管饭。去的人多，回来的人少，但没人细究为什么。',
      choices:[
        { t:'上车', r:s => { s.place='泽尔格勒'; s.flag('zerograd'); s.startCampaign('zerograd_taint'); s.add({will:1}); return '列车开了两天。到站时有人发给你一张卡片，上面写着编号，不写名字。'; }},
        { t:'先打听打听', r:s => { s.add({know:2,fars:2}); return '你问了几个回来的人。他们说得含糊，你也就不再问了。'; } },
        { t:'不去，离远一点', r:s => { s.add({fars:3,will:1}); return '你没去。后来消息传回来，你庆幸过，也难受过。'; } }
      ]
    },
{
      id:'ursus_1102_capital', w:8, once:true, pri:2,
      cond:s => s.country==='乌萨斯' && s.year===1102 && s.month===2 && s.age>=15 && s.place!=='圣骏堡',
      text:s => '二月，圣骏堡那边的消息越来越乱：城里戒严，车队进出，有人说女大公要动手，也有人说皇帝撑不住了。往那边去的人有，往回走的更多。',
      choices:[
        { t:'去圣骏堡', r:s => { s.place='圣骏堡'; s.add({will:2,fars:1}); s.startCampaign('forward'); return '你进了城。街上岗哨很多，看人的眼神都不一样。'; }},
        { t:'留在原地', r:s => { s.add({fars:3,will:1}); return '你留下了。后来那些事，你是在别处听说的。'; } }
      ]
    },
{
      id:'ursus_1101_trouble', w:9, once:true, pri:2,
      cond:s => s.country==='乌萨斯' && s.year===1101 && s.month>=10 && s.age>=15 && (s.birthCountry==='乌萨斯' || s.year - (s.lastMoveYear || 0) >= 3),
      text:s => '这一年事情一桩接一桩：远北戒严，矿工往边境走，卡托加那边封了区。每一个消息后面都跟着一句：缺人。',
      choices:[
        { t:'去卡托加', when:s => !careerIn(['文官','议员','商人'])(s) && s.estate!=='贵族', r:s => { s.place='圣骏堡'; s.add({will:2,fame:2}); s.startCampaign('katorga'); return '你去了卡托加。街上的人在搬东西，也有人在墙上写字。'; }},
        { t:'留下来', r:s => { s.add({fars:3,will:1}); return '你留下了。消息一条条来，你一条条听。'; } }
      ]
    },
{
      id:'ursus_worker_strike', w:11, once:true, pri:2,
      cond:s => s.country==='乌萨斯' && s.age>=16 && careerIn(['工人','矿工','农人'])(s) && !atPlace(['切尔诺伯格','泽尔格勒'])(s) && ((s.year===1101 && s.month>=11) || (s.year===1102 && s.month===1)),
      text:s => '厂子停了三天。说是能源要重新分配，可配给站门口的队伍一天比一天长。有人来叫你去卡托加：那边在闹，缺人手。',
      choices:[
        { t:'去卡托加', r:s => { s.place='圣骏堡'; s.add({will:2,fame:1}); s.startCampaign('katorga'); return '你跟着去了。卡托加那边的墙外，已经堆了不少东西。'; } , when:s => s.year===1101 },
        { t:'留在厂里等开工', r:s => { s.add({wealth:1,will:-1}); return '你留下了。第四天，厂子开了半天，又停了。'; } },
        { t:'去听审会看看', r:s => { s.add({know:3,fame:1}); s.flag('kt_hearing'); return '你挤进旁听席。里面的人在问一个女学生，问得很慢。'; } },
      ]
    },
{
    id:'new_ursus_settle', w:7, once:true, pri:2,
    cond:s => s.country==='乌萨斯' && s.place==='圣骏堡' && s.year===1102 && s.month>=4 && s.month<=6 && s.age>=18 && s.has('coup_rebel') && !s.has('coup_loyal'),
    text:s => '新乌萨斯的告示贴满了街。有人认出你那天在广场上，走过来握了握手，什么也没说。也有人绕开你走。',
    choices:[
      { t:'去新政府登记', r:s => { s.add({fame:3,will:2}); return '登记的人查了名单，抬头看了你一眼，说：那天你在。然后给你盖了章。'; } },
      { t:'不登记，先看看', r:s => { s.add({fars:3,will:1}); return '你没去。街上的人一半在庆祝，一半在收拾东西。'; } },
      { t:'离开圣骏堡', r:s => { s.place='乡下'; s.add({fars:2,will:2,wealth:-1}); return '你出了城。回头看的时候，城墙上的旗已经换了。'; } }
    ]
  },
{
    id:'new_ursus_purge', w:8, once:true, pri:2,
    cond:s => s.country==='乌萨斯' && s.place==='圣骏堡' && s.has('coup_loyal') && s.year===1102 && s.month>=4 && s.month<=6 && s.age>=18,
    text:s => '新政府的名单贴到了第三批。有人来通知你去「办个手续」，时间定在明天上午。通知的人很客气，走的时候还替你把门带上了。',
    choices:[
      { t:'按时去', r:s => { s.add({will:2}); s.add({fame:-4,wealth:-3,will:-2}); return '你去了。那间屋子很干净，桌上放着一份写好的东西。签完字，名字被划掉，人被送去北边，编制里再没有你。'; } },
      { t:'连夜离开圣骏堡', r:s => { s.place='乡下'; s.leaveCareer(); s.setCareer('流民',0); s.add({fars:4,will:3,wealth:-2}); return '你走得很快，只带了一个包。出城的时候，岗哨在打瞌睡。'; } },
      { t:'把身份证明烧了，留下', r:s => { s.add({fars:3,know:2,will:1}); if (s.risk(0.35)) { s.add({fame:-3,wealth:-4,vit:-2}); return '你把纸烧了，灰倒进下水道。第三天，有人敲门——你被查出来，送去了北边。'; } s.flag('new_ursus_hidden'); return '你把纸烧了。之后很多年，你都用另一个名字活着。'; } }
    ]
  },
{
    id:'zerograd_reckoning', w:7, once:true, pri:1,
    cond:s => s.country==='乌萨斯' && atPlace(['泽尔格勒','乡下','新城','圣骏堡'])(s) && inYears(1102, 1102)(s) && s.age>=16 && (s.has('zerograd_leak') || s.has('zerograd_leave') || s.has('zerograd_warned')),
    text:s => s.has('zerograd_warned')
      ? '有人找到你，说那天你提醒过的人，有几个活下来了。他们问你：要不要一起走。'
      : s.has('zerograd_leak')
        ? '你带出来的那张纸，被人认出来了。来的人没抢，只说：这东西会害死你。'
        : '你离开泽尔格勒之后，再没回去过。有人在路上叫住你，问你城里到底出了什么事。',
    choices:[
      { t:'跟他们走', r:s => { s.place='乡下'; s.add({fars:3,will:2}); return '你跟着走了。走的都是那天没死的人。'; } },
      { t:'把纸交出去', r:s => { s.add({fame:-2,wealth:2,will:1}); return '你把纸交了出去。换来的钱不多，但够走一段路。'; } },
      { t:'什么也不说', r:s => { s.add({will:2,fars:1}); return '你什么也没说。后来没人再问。'; } }
    ]
  },
{
      id:'katorga_wall_1101', w:12, once:true, pri:3, month:12, must:1101,
      cond:s => s.country==='乌萨斯' && s.place==='圣骏堡' && careerIn(['工人','矿工','农人','流民','拾荒'])(s) && s.age>=14,
      text:s => '十二月，舞会照办。卡托加区那边封了路，说是为了「安全」。厂里有人低声说：这次封的不是路，是人。',
      choices:[
        { t:'去卡托加看看', r:s => { s.add({will:2,fars:1}); s.place='圣骏堡'; s.startCampaign('katorga_wall'); return '你往卡托加走。越走人越多，没人说话。'; } },
        { t:'留在厂里等消息', r:s => { s.add({wealth:1,know:1}); return '你留下了。消息一条比一条坏。'; } },
        { t:'回家，把门关好', r:s => { s.add({will:1,fars:2}); return '你把门关好。外面响了一夜。'; } },
      ]
    },
{
      id:'student_new_ursus', w:10, once:true, pri:2, month:4, must:1102,
      cond:s => s.country==='乌萨斯' && s.place==='圣骏堡' && careerIn(['工人','文官','学者','商人','农人','流民'])(s) && s.age>=16,
      text:s => '四月，圣骏堡的告示换了三种写法。有人在大堂门口发传单，说这次要开一场真的公民大会。',
      choices:[
        { t:'去大会门口听', r:s => { s.add({will:2,know:2}); s.startCampaign('new_ursus_order'); return '你去了。门口站了很多人，没有人拦。'; } },
        { t:'回厂里干活', when:s => !careerIn(['农人'])(s), r:s => { s.add({wealth:2,will:1}); return '你回去干活。告示贴了几天，也就没人再看了。'; } },
        { t:'先打听名单上有没有熟人', r:s => { s.add({know:2,fars:2}); return '你打听到几个名字。有一个你认得。'; } },
      ]
    },
{
      id:'ursus_law_1102', w:8, once:true, pri:2, month:1,
      cond:s => s.country==='乌萨斯' && s.year===1102 && s.month===1 && s.age>=16,
      text:s => '一月二十三日，公民大会通过《冬季资源调配紧急法》。同一份告示上写着：帝国议会即刻解散。街上有人把告示念了三遍。',
      choices:[
        { t:'把告示抄下来', r:s => { s.add({know:3,will:1}); return '你抄了一遍。念的人看了看你，没有说什么。'; } },
        { t:'去问厂里以后怎么开工', r:s => { s.add({know:2,fars:1,wealth:1}); return '厂里的人说：等新章程。章程一直没有下来。'; } },
        { t:'不关心，回去过日子', r:s => { s.add({will:1,wealth:1}); return '你没再去看那面墙。日子照旧，只是物价又涨了一回。'; } },
      ]
    },
{
      id:'ursus_rebellion_news', w:6, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && inYears(1074, 1076)(s) && s.age>=8,
      text:s => '报纸上写「平叛」，酒馆里说「内战」。运兵的车从街上过，一趟一趟，车上的人都不说话。',
      choices:[
        { t:'听人把话说完', r:s => { s.add({know:2,will:1}); return '你听完才走。说话的人末了补了一句：这仗打完，军队要少一半。'; } },
        { t:'回家', r:s => { s.add({fars:1,will:1}); return '你回家了。外面的车声一直响到后半夜。'; } },
      ]
    },
{
      id:'ursus_bloodpeak_news', w:6, once:true, pri:1, month:12,
      cond:s => s.country==='乌萨斯' && s.year===1072 && s.month===12 && s.age>=8,
      text:s => '东边的仗打完了。报纸上只写「战略转移」，酒馆里说，血峰下面埋了整整一代人。',
      choices:[
        { t:'把报纸叠好', roles:['student'], r:s => { s.add({know:2,will:1}); return '你把报纸叠好，收进抽屉。上面那行字，你记了很久。'; } },
        { t:'去问从前线回来的人', r:s => { s.add({know:3,fars:2}); return '回来的人说得断断续续。最后一句是：别去东边。'; } }
      ]
    },
{
      id:'ursus_peterheim_news', w:6, once:true, pri:1, month:12,
      cond:s => s.country==='乌萨斯' && s.year===1096 && s.place!=='切尔诺伯格' && s.age>=8,
      text:s => '切尔诺伯格出事之后，有消息说城里的学校被从外面钉死了，学生们在楼里守了七天。',
      choices:[
        { t:'把消息传出去', r:s => { s.add({know:2,fame:1,will:1}); return '你逢人便说。有人听，有人让你小声点。'; } },
        { t:'听过就算', r:s => { s.add({fars:1}); return '你听过了。后来再没人提起那些学生。'; } }
      ]
    },
{
      id:'ursus_katorga_wall', w:6, once:true,
      cond:s => s.country==='乌萨斯' && s.place==='圣骏堡' && s.year>=1102 && s.age>=15 && !careerIn(['军人','内卫'])(s),
      text:s => '撤离通道被临时封死了。有人用铁器砸开新砌的水泥墙，墙后面是一间没有窗的工房——里面全是人，都是加工源石染了病、被留在这里自生自灭的。',
      choices:[
        { t:'把人扶出来', r:s => { s.add({fame:4,will:4}); s.expose(6); return '你扶出来七个。他们在光下面眯着眼睛，像很久没见过太阳。'; } },
        { t:'先走，回头再说', r:s => { s.add({will:2,fame:-2}); return '你走了。回头的时候，墙洞里有手伸出来，又缩回去。'; } },
        { t:'记下这件事，带出去', r:s => { s.add({know:4,fame:3}); if (s.chance(0.3)) { s.add({vit:-4}); return '你把工房的样子记在本子上，连同墙上用指甲刻的字。'; } return '你记住了。后来这份记录被抄了很多份。'; } }
      ]
    },
{
      id:'ursus_hearing_1102', w:7, once:true, pri:2, month:1,
      cond:s => s.country==='乌萨斯' && s.year===1102 && s.age>=16 && s.place==='圣骏堡',
      text:s => '一月，卡托加事件的听证会开了。报纸上说这是「依法问责」，街上的人说，名单上的人早就换了三回。',
      choices:[
        { t:'去旁听', r:s => { s.add({know:3,will:1}); return '你挤进旁听席。里面的人在问一个女学生，问得很慢。'; } },
        { t:'把听到的记下来', r:s => { s.add({know:2,fame:1,will:1}); return '你记了几页。后来有人来问你，是从哪听来的。'; } },
        { t:'不关心，回去干活', r:s => { s.add({wealth:1,will:1}); return '你回去干活。听证会开了三天，报纸登了三行。'; } },
      ]
    },

  /* ───────── 1102 新乌萨斯清算：商人 / 贵族 / 旧官员 ───────── */
  {
    id:'ursus_purge_merchant', w:7, once:true, pri:2,
    cond:s => s.country==='乌萨斯' && inYears(1102, 1103)(s) && s.month>=3 && s.age>=20 && s.career==='商人',
    text:s => '新政府的清查组进了商会。有人把你三年前的一笔账翻出来，问那批货最后去了哪里。你没做过那笔账，但账上有你的名字。',
    choices:[
      { t:'交出账本，配合清查', r:s => { s.add({wealth:-3,will:1,know:1}); if (s.risk(0.2)) { s.die('死在清查组的审讯室里'); return '你把账本交了上去。第三天，来的人换了面孔，问题也换了。'; } return '你把账本交了上去。他们翻了两天，最后让你签了一份「自愿补缴」。'; } },
      { t:'把账本烧了', r:s => { s.add({fars:2,will:2}); if (s.risk(0.4)) { s.add({wealth:-4,fame:-2}); return '火刚点起来，清查组就进了院子。你被带走问了一夜，账本没烧干净。'; } return '账本烧了。灰倒进排水沟，但你知道，商会的副本不止一本。'; } },
      { t:'找新政府的熟人', r:s => { s.add({wealth:-2,fame:1,fars:2}); if (s.risk(0.3)) { s.add({fame:-3}); return '熟人收了礼，第二天就装不认识你。清查组还是来了。'; } return '熟人替你递了一句话。清查组换了问法，最后只罚了一笔钱。'; } },
      { t:'连夜离开首都', r:s => { s.place='乡下'; s.add({wealth:-2,fars:3,will:2}); return '你把铺子托给伙计，连夜出了城。后来听说清查组又来了两次。'; } }
    ]
  },
  {
    id:'ursus_purge_noble', w:7, once:true, pri:2,
    cond:s => s.country==='乌萨斯' && inYears(1102, 1103)(s) && s.month>=3 && s.age>=20 && s.estate==='贵族',
    text:s => '新乌萨斯不认旧封地。清查名单贴到官署门口，你家的姓在上面，后面跟着一串田亩和佃户的名字。',
    choices:[
      { t:'主动交出封地', roles:['noble'], r:s => { s.estate='平民'; s.add({wealth:-5,will:2,fame:-1}); return '你把地契和印信一起交了上去。新政府给你留了一间宅子，没留头衔。'; } },
      { t:'投靠新政府', r:s => { s.add({wealth:-3,fame:2,will:-1}); if (s.risk(0.25)) { s.die('被旧贵族的人当成叛徒'); return '你投了。当天夜里，旧宅的门被人从外面锁上。'; } return '你投了。新政府收下了你的名字，也收下了你家的马厩。'; } },
      { t:'烧掉地契，带家人走', roles:['civilian','student','noble','infected','retired'], r:s => { s.leaveCareer(); s.setCareer('流民',0); s.estate='平民'; s.place='乡下'; s.add({wealth:-4,fars:3,will:3}); return '你烧了地契。火光里，你父亲留下的那枚印章裂成了两半。'; } },
      { t:'留在宅子里，等他们来', r:s => { s.add({will:3,fame:1}); if (s.risk(0.5)) { s.die('在旧宅里被清算'); return '他们来的时候没有敲门。你坐在客厅里，听见楼上有人开始搬东西。'; } return '他们来了，又走了。宅子空了一半，你还在。'; } }
    ]
  },
  {
    id:'ursus_purge_official', w:6, once:true, pri:2,
    cond:s => s.country==='乌萨斯' && inYears(1102, 1103)(s) && s.month>=4 && s.age>=20 && careerIn(['文官','议员'])(s),
    text:s => '清查旧档案的人在你签过字的文件里发现了一页不该留的东西。第二天，你的办公桌被挪到了走廊尽头。',
    choices:[
      { t:'把档案交出去', r:s => { s.leaveCareer(); s.setCareer('流民',0); s.add({know:2,will:1}); return '你把档案交了。他们让你回家等通知，通知一直没有来。'; } },
      { t:'改掉自己的签字', r:s => { s.add({know:3,fars:2,will:-1}); if (s.risk(0.35)) { s.die('在档案室被灭口'); return '你改到第三页的时候，档案室的门从外面关上了。'; } return '你改完了。那页纸后来被装进了另一本卷宗，没人再翻到。'; } },
      { t:'揭发同僚，换自己', r:s => { s.add({fame:-3,will:-2,wealth:1}); if (s.risk(0.3)) { s.add({fame:-2}); return '你揭发了三个人。清查组收下了名单，也收下了你的档案。'; } return '你揭发了三个人。他们被带走了，你换了一间朝南的办公室。'; } },
      { t:'递辞呈，离开首都', r:s => { s.leaveCareer(); s.setCareer('流民',0); s.place='乡下'; s.add({fars:3,will:2}); return '你递了辞呈。没有人挽留，也没有人问你为什么。'; } }
    ]
  },

];
