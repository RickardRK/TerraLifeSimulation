/* 战役：进入后时间放慢到「天」，按 PRTS 时间线推进。
   每个阶段有正文与选项，选项改变兵力/补给/位置，走完回到月度时间。 */
import type { CampaignDef } from '../../campaigns/types';

export const CAMPAIGNS_TARA: Record<string, CampaignDef> = {
  tara_rise: {
    id: 'tara_rise',
    name: '塔拉',
    intensity: 3,
    year: 1098,
    month: 9,
    stages: [
      {
        text: '街坊在说：维多利亚的课本里，我们的城市几百年前还不叫这个名字。也有人说，说这些没用，工钱还是那么点。',
        choices: [
          { t: '跟着说这些', r: s => { s.add({ will: 2, fame: 1 }); s.flag('tr_talk'); return '你在酒馆里说了很久。有人听，也有人让你小声点。'; } },
          { t: '不掺和，去做工', r: s => { s.add({ wealth: 2, will: -1 }); return '你去上工。工头今天没提工钱的事，也就没人提。'; } },
          { t: '去听深池的人讲话', r: s => { s.add({ will: 3, fame: 2, know: 1 }); s.flag('tr_deep'); return '深池的人在广场上讲话。他们说要让塔拉人拿回自己的东西。'; } }
        ],
        choicesBy: {
          labor: [
            { t: '说：工钱的事，课本里没写', r: s => { s.add({ fame: 2, will: 2 }); return '你说完，几个人笑了。笑完还是得去做工。'; } },
            { t: '把祖辈的事讲给小辈听', r: s => { s.add({ know: 3, fame: 1 }); return '你讲了半宿。有人听着听着就睡着了。'; } },
            { t: '攒钱，准备走', r: s => { s.add({ wealth: 2, fars: 2 }); s.flag('tr_save'); return '你开始攒钱。每月存一点，谁也没告诉。'; } }
          ],
          margin: [
            { t: '打听哪儿能拿到通行证', r: s => { s.add({ fars: 3, know: 1 }); return '你打听到一个名字。那人收钱，也收人情。'; } },
            { t: '去城边看看能不走', r: s => { s.add({ fars: 2, vit: -1 }); return '城边的卡子加了一层。你退了回来。'; } },
            { t: '先找个地方住下', r: s => { s.add({ will: 1, wealth: -1 }); return '你租了半间屋。屋顶漏水。'; } }
          ],
          combat: [
            { t: '问清楚深池什么时候动手', r: s => { s.add({ know: 3, will: 2 }); return '对方说：等消息。你问：等到什么时候。他没答。'; } },
            { t: '把能打的人记下来', r: s => { s.add({ fars: 2, fame: 2 }); s.flag('tr_list'); return '你记了几个名字：退伍的、当过巡防的、会使弩的。'; } },
            { t: '先去把家里的人送到乡下', r: s => { s.add({ will: 3, fars: 1 }); return '你把人送走。回来的时候，城里已经贴了新告示。'; } }
          ]
        }
      },
      {
        text: '驻军进了街区，说要搜人。名单上都是塔拉人的名字。有人开始往城外送孩子。',
        choices: [
          { t: '把名单撕下来', r: s => { s.add({ will: 3, fame: 2 }); if (s.risk(0.25)) { s.die('死在丘郡的墙根下'); return '你刚撕下来，后面就有人喊了一声。'; } return '名单没了，搜的人照样搜。'; } },
          { t: '把孩子送出城', r: s => { s.add({ will: 3, fame: 2, vit: -2 }); s.flag('tr_send'); return '你把两个孩子送到城外亲戚家。回来时街上已经空了。'; } },
          { t: '待在家里，别动', r: s => { s.add({ fars: 1, will: -2 }); return '你把门关好。外面响了很久。'; } }
        ]
      },
      {
        text: '深池在城里招人。他们说要打回伦蒂尼姆，说这次不一样。有人跟着走了，也有人留在街上看着。',
        choices: [
          { t: '跟着走', r: s => { s.add({ vit: 3, fame: 2, will: 2 }); s.flag('tr_join'); return '你跟着队伍走了。发下来的武器是旧的，但比没有强。'; } },
          { t: '留在城里', r: s => { s.add({ will: 2, know: 2 }); return '你留下了。街上的人越来越少，来来去去都是熟面孔。'; } },
          { t: '去问一句：打完之后呢', r: s => { s.add({ know: 3, fars: 2 }); return '没人回答你。有人说打完再说，也有人说打完就没有「之后」了。'; } }
        ]
      },
      {
        text: '秋天，消息传来：威灵顿公爵宣布塔拉独立。城里的塔拉人放了一夜的焰火，也有人关着窗。',
        choices: [
          { t: '上街去', r: s => { s.add({ fame: 3, will: 3 }); s.flag('tr_street'); return '街上全是人。有人哭，有人笑，有人只是站着。'; } },
          { t: '回家，把门关上', r: s => { s.add({ fars: 2, will: 1 }); return '你把门关上。外面热闹，你想的是下个月的账。'; } },
          { t: '去问独立了会怎样', r: s => { s.add({ know: 3, will: 2 }); return '你去问。有人说得清，有人说清了也没用。'; } }
        ]
      },
      {
        text: '独立之后，日子照旧。工钱没涨，驻军换了个番号。有人说这只是开始，也有人说这就是全部了。',
        choices: [
          { t: '留下来看看', r: s => { s.add({ will: 2, fame: 1 }); s.flag('tr_stay'); return '你留下了。新政府的告示换了三种写法，你只看懂最后一种：照旧干活。'; } },
          { t: '回乡下种地', r: s => { s.place = '乡下'; s.add({ fars: 2, vit: 2 }); return '你回了乡下。地还是那块地，租子换了个收的人。'; } },
          { t: '离开塔拉', r: s => { s.place = '开斯特'; s.add({ fars: 3, wealth: -2 }); return '你走了。走的时候，城门口已经换了岗。'; } }
        ]
      }
    ]
  },

  karatown: {
    id: 'karatown',
    name: '卡拉顿',
    intensity: 2,
    year: 1097,
    month: 11,
    stages: [
      {
        text: '你推门进了夏栎小姐的店。店里能给的只有一块炸鳞肉、一碗寡淡的土豆汤、一杯没什么味道的果酒。角落里有几个人在小声说话，说的是议会。',
        choices: [
          { t: '去店里坐一会儿', r: s => { s.add({ will: 2, vit: 1 }); s.flag('kt_shop'); return '你在角落坐下。有人在小声说议会的事，说了几句就停了。'; } },
          { t: '直接回家睡觉', r: s => { s.add({ vit: 2 }); return '你回了家。锅炉的声音隔着两条街还能听见。'; } },
          { t: '去社区看看', r: s => { s.add({ fars: 2, know: 1 }); s.flag('kt_community'); return '感染者社区里什么都有：修鞋的、卖药的、替人写信的。'; } }
        ],
        choicesBy: {
          labor: [
            { t: '进去要一碗汤，坐到换班', r: s => { s.add({ vit: 2, will: 1 }); return '汤是淡的，但热。你坐到换班的人陆续进来。'; } },
            { t: '把防护设备洗干净再交班', r: s => { s.add({ vit: -1, know: 2 }); return '你洗了很久。水是黑的。'; } },
            { t: '跟人换下一班', r: s => { s.add({ wealth: 1, will: 1 }); return '你把班换了。明天连着上两班。'; } }
          ],
          margin: [
            { t: '去社区蹭个铺位', r: s => { s.add({ fars: 2, wealth: -1 }); return '社区里有空铺。没人问你从哪儿来。'; } },
            { t: '打听谁被带走了', r: s => { s.add({ know: 3, will: 1 }); return '你打听到两个名字，都是厂里的。'; } },
            { t: '把值钱的东西藏在身上', r: s => { s.add({ fars: 1, wealth: 2 }); return '你把东西缝进衣里。走路的时候不敢快走。'; } }
          ],
          mind: [
            { t: '去听议会那场辩论', r: s => { s.add({ know: 3, fame: 1 }); s.flag('kt_debate'); return '你听了两个小时。提案没过，但有人开始记那个术师的名字。'; } },
            { t: '把告示抄下来', r: s => { s.add({ know: 2, will: 1 }); return '你抄了三张告示，日期都写清楚。'; } },
            { t: '去找写传单的人', roles:['student'], r: s => { s.add({ fame: 2, know: 2 }); return '你找到一个油印的小房间。里面的人问你会不会写字。'; } }
          ]
        }
      },
      {
        text: '夜里保安在追一个小偷，追进了感染者社区。他们边走边骂，说今天就是把这里掀个底朝天也要把人揪出来。',
        choices: [
          { t: '把那个人藏起来', r: s => { s.add({ will: 3, fame: 1, vit: -2 }); s.flag('kt_hide'); if (s.risk(0.25)) { s.add({ vit: -4, wealth: -2 }); return '保安搜到了你家门口。你挡着，挨了两下。'; } return '你把人塞进柴房。保安转了两圈，走了。'; } },
          { t: '站远点看', r: s => { s.add({ fars: 2, will: -1 }); return '你站在街对面。最后保安队长说算了，人散了。'; } },
          { t: '给保安指路', r: s => { s.add({ wealth: 1, fame: -3 }); s.flag('kt_point'); return '你指了。第二天，社区里的人看你的眼神变了。'; } }
        ]
      },
      {
        text: '议会在讨论一份关于感染者的议案。提的人是个年轻的术师，说话很快，把在座的人一个个都得罪了。散会时她骂了一句：那帮议员根本就是一群蠢货。',
        choices: [
          { t: '去听下一场', r: s => { s.add({ know: 3, fame: 1 }); s.flag('kt_council'); return '你又去听了一场。提案还是没过，但有人开始记她的名字。'; } },
          { t: '在门口发传单', roles:['student'], r: s => { s.add({ fame: 2, will: 2 }); if (s.risk(0.15)) { s.add({ fame: -3 }); return '传单被没收了，你被带到一边问了半小时。'; } return '你发了两百张。有人接了，有人绕开。'; } },
          { t: '不关心，回去上工', r: s => { s.add({ wealth: 1, will: -1 }); return '你回去上工。议案的事，你是从别人嘴里听说的。'; } }
        ]
      },
      {
        text: '城外四十公里的荒地上有一场葬礼。主持的是从高多汀来的德鲁伊，来的人不多，大多是感染者。她说：他骗过了死亡，夺走了它唾手可得的胜利。',
        choices: [
          { t: '去送一程', r: s => { s.add({ will: 3, know: 2, vit: -1 }); s.flag('kt_funeral'); return '你站在荒地边上。太阳升起来，这只是泰拉荒地上一次平凡的葬礼。'; } },
          { t: '帮着挖坑', r: s => { s.add({ vit: -3, will: 2, fame: 1 }); return '你挖了很久。土是硬的，下面是石头。'; } },
          { t: '没去', r: s => { s.add({ fars: 1, wealth: 1 }); return '你没去。那天你照常上工，锅炉照常响。'; } }
        ]
      },
      {
        text: '年底，整合运动的人从骸骨荒原那边过来，带着一车土豆。他们说：一辆房车里就能种出这么多。有人问那技术叫什么，他们说不清。',
        choices: [
          { t: '跟他们走', r: s => { s.leaveCareer(); s.setCareer('整合运动', 0); s.flag('reunion'); s.add({ will: 3, fame: 2 }); return '你跟着他们走了。车斗里全是土豆，坐着不硌人。'; } },
          { t: '留下来，把技术学下来', r: s => { s.add({ know: 4, wealth: 1 }); s.flag('kt_farm'); return '你跟着学了半个月。他们走了，你留下了。'; } },
          { t: '留下，什么也不变', r: s => { s.add({ will: 1, fars: 1 }); return '你留下了。第二天照常上工。'; } }
        ]
      }
    ]
  },

  tara_home: {
    id: 'tara_home',
    name: '纳斯尔纱·还火（塔拉线）',
    intensity: 1,
    year: 1098,
    month: 11,
    stages: [
      {
        text: '夏末节前，送葬的队伍在城外集合。广场上的红龙雕像还没有完工，铁架下堆着锅碗和斧头。守灵人抬着棺椁，棺椁上烧着紫火。他们只说一句：跟着走完，不出声，也别回头。',
        choices: [
          { t: '在城里找活干', r: s => { s.add({ wealth: 2, vit: 1 }); s.flag('th_work'); return '城里到处在修东西。招工的牌子挂了半条街，锤子声从早响到晚。'; } },
          { t: '去找失散的家人', r: s => { s.add({ will: 3, fars: 2 }); s.flag('th_family'); if (s.risk(0.15)) { s.add({ will: -2 }); return '你问了很多人。有人摇头，有人不说话，最后是一个孩子给你指了方向。'; } return '你找到了。他没认出你，先认出了你的口音。'; } },
          { t: '去城门口看看新旗', r: s => { s.add({ fame: 2, know: 1 }); s.flag('th_flag'); return '新旗挂在城门上。颜色很亮，风一吹就展开，像刚烧起来的东西。'; } }
        ]
      },
      {
        text: '街上没有笛声，也没有战鼓。守灵人唱起一首很旧的歌，词听不清，调子像从很远的地方回来。有人跟着哼，哼着哼着就忘了词。',
        choices: [
          { t: '跟着说', r: s => { s.add({ fame: 2, will: 2 }); s.flag('th_fire'); return '你跟着说了几句。旁边的人看了你一眼，点了点头。唱到后面，歌词已经不重要了。'; } },
          { t: '不接话', r: s => { s.add({ fars: 3, know: 1 }); return '你没接话。那个人自己说了下去，声音越来越低。'; } },
          { t: '去问那是什么', r: s => { s.add({ know: 3, will: -1 }); return '有人低声说了几句。你听懂了，也不完全懂。'; } }
        ]
      },
      {
        text: '还火仪式开始。火堆燃起来，守灵人把烛火摆在火边，说：把火还给死者。念悼词的是个年轻女人，稿子不是她写的。',
        choices: [
          { t: '去搭话', r: s => { s.add({ will: 3, fame: 1 }); s.flag('th_deep'); return '他们问你从哪儿来，做什么的。你说完，他们让你第二天再来。'; } },
          { t: '躲开', r: s => { s.add({ fars: 2, will: -1 }); return '你绕开了。后来听说他们那一晚带走了几个人。'; } },
          { t: '去报给城里的新官', r: s => { s.add({ wealth: 2, fame: -3 }); s.flag('th_inform'); return '新官记了你的名字，说以后有事还找你。'; } }
        ]
      },
      {
        text: '台阶上站着两个德拉克女人，都是白发。一个身上的紫火还旺着，一个刚从北边回来，衣角带着灰。谁也没有先开口。守灵人退到一边：两条红龙之间的事，他们不介入。',
        choices: [
          { t: '跟着喊', r: s => { s.add({ fame: 3, will: 3 }); return '你喊了。喊到嗓子哑，回家路上还在想那句话。'; } },
          { t: '站后面看', r: s => { s.add({ fars: 2, know: 2 }); return '你站在人群后面。前面的人在喊，后面的人在算明天的账。'; } },
          { t: '回家，把门关上', r: s => { s.add({ will: 1, fars: 2 }); return '你回了家。外面的声音一直响到很晚，后来停了。'; } }
        ]
      }
    ]
  },
  tara_coup: {
    id: 'tara_coup',
    name: '纳斯尔纱·守灵夜（深池线）',
    intensity: 4,
    year: 1098,
    month: 11,
    stages: [
      {
        text: '夏末节前，纳斯尔纱的夜来得很早。广场上的红龙雕像还没有完工，铁架下堆着锅碗和斧头。守灵人抬着棺椁从雕像旁走过，棺椁上烧着紫火。火光照在每一扇窗上，窗后有人看，有人把帘子放下。',
        choices: [
          { t: '跟着送葬的队伍走', r: s => { s.add({will:3,fame:2}); return '你跟着走。没有人出声，也没有人回头。火在棺椁上烧，没有声音。'; } },
          { t: '去还火仪式帮忙', r: s => { s.add({know:2,will:2,fame:1}); return '你帮着搬柴。火点起来的时候，整条街都亮了，又慢慢暗下去。'; } },
          { t: '去打听今晚会出什么事', r: s => { s.add({fars:3,know:2}); return '你打听到一个名字。那人说：今晚有客来。火里烧的不只是死人。'; } },
        ]
      },
      {
        text: '还火仪式上，念悼词的人换了。有人说殿下来了；也有人说，今晚要等的，是从北边回来的那条红龙。守灵人把一支支蜡烛投进火堆，火没有变大，也没有变小。',
        choices: [
          { t: '站到队伍前面去', r: s => { s.add({fame:3,will:3}); return '你站到前面。念悼词的人看了你一眼，点了点头。你听见身后有人把蜡烛折断。'; } },
          { t: '留在人群里看', r: s => { s.add({know:2,fars:2}); return '你留在人群里。有人在你旁边低声说：她回来了。你没回头。'; } },
          { t: '去找那个从北边回来的人', r: s => { s.add({fars:3,know:3}); return '你在一间旧屋外看见她。白发上落着灰，她站着，没有进门。'; } },
        ]
      },
      {
        text: '夜里，涅梅丝拖着红龙的棺椁从长街那头过来。紫火映在每一扇窗上，守灵人的挽歌一句接一句。堡垒的门一直关着；阶下的人越聚越多，没有人喊口号。歌停了，只有火在烧。',
        choices: [
          { t: '守在殿外', r: s => { s.add({vit:-2,fame:3,will:3}); if (s.risk(0.25)) { s.die('死在纳斯尔纱的夜里'); return '你守到天亮。天亮之前，有人先动了手。'; } return '你守到天亮。殿里的灯一直亮着，台阶下有人跪着，也有人站着。'; } },
          { t: '把消息传出去', r: s => { s.add({know:3,fars:3,fame:2}); return '你把消息送了出去。送信的人没回来，可城里的人开始把门一扇扇打开。'; } },
          { t: '护着普通人回家', r: s => { s.add({will:4,fame:3,vit:-2}); return '你把人一批批送回家。最后一户关门前，屋里的人说了句什么，你没听清。'; } },
        ]
      },
      {
        text: '天亮时，堡垒的门开了。广场上的红龙雕像还在烧，库林没有看到它完工。守灵人把最后一捧灰收进罐里。拉芙希妮站在阶前，没有戴冠，也没有带兵；旧部把袖标一只只摘下来，放在阶下。城里的人开始把窗一扇扇打开。',
        choices: [
          { t: '留下来，听她说完', r: s => { s.add({will:3,fame:2}); return '你留了下来。新的名字慢慢被人记住，像火灭之后留在墙上的那层黑。'; } },
          { t: '把袖标收起来', r: s => { s.leaveCareer(); s.setCareer('流民',0); s.add({fars:3,will:2}); return '你把袖标收进箱底。后来再没戴过。'; } },
          { t: '回小丘郡，过自己的日子', r: s => { s.place='小丘郡'; s.add({will:2,fars:2}); return '你回了小丘郡。那里的墙还没修完，风里有灰。'; } },
        ]
      },
    ]
  },

  deep_pool_camp: {
    id: 'deep_pool_camp',
    name: '塔拉·深池',
    intensity: 3,
    year: 1098,
    month: 8,
    stages: [
      {
        text: '你被派去城里的塔拉街区。任务是：认人、认路、认哪些人会开口。有人给你一张名单，名字旁边画着圈。',
        choices: [
          { t: '按名单走一遍', r: s => { s.add({ fars: 3, know: 2 }); s.flag('dp_walk'); return '你走了一天。名单上画圈的那几个，有两个已经搬走了。'; } },
          { t: '先去找旧识', r: s => { s.add({ fame: 2, will: 2 }); s.flag('dp_old'); return '你找到几个从前认识的人。他们请你喝了碗汤，问你还回不回去。'; } },
          { t: '把名单抄一份藏起来', r: s => { s.add({ fars: 3, will: 1 }); s.flag('dp_copy'); return '你把名单抄了一份，藏在只有你知道的地方。'; } }
        ]
      },
      {
        text: '集会上，讲话的人说：深池的火要烧穿那座虚假的庞然大物。台下有人喊，也有人只是看着。',
        choices: [
          { t: '跟着喊', r: s => { s.add({ fame: 3, will: 3 }); return '你喊了。喊完之后，手心是湿的。'; } },
          { t: '站后面听', r: s => { s.add({ fars: 2, know: 2 }); return '你站在后面。讲话的人说得很好，你在想的是别的事。'; } },
          { t: '去问下一步', r: s => { s.add({ know: 3, will: 1 }); s.flag('dp_ask'); return '你去问。对方说：等消息。'; } }
        ]
      },
      {
        text: '命令下来：那几天，塔拉街区要「先动起来」。具体怎么做，没人写在纸上。',
        choices: [
          { t: '照着做', r: s => { s.add({ vit: -3, fame: 3, will: 2 }); s.flag('dp_act'); if (s.risk(0.3)) { s.die('死在塔拉街区的行动里'); return '你们动了。对面比预想的快。'; } return '你们动了。街区被封了两天，之后谁也不再提。'; } },
          { t: '只做外围，不进去', r: s => { s.add({ fars: 3, will: 1 }); return '你在外围接应。里面的声音你听得很清楚。'; } },
          { t: '把消息透给街上的人', r: s => { s.add({ fame: -2, will: 4 }); s.flag('dp_leak'); return '你把消息透了出去。第二天，街上空了一半。'; } }
        ],
        choicesBy: {
          combat: [
            { t: '照着做，但只做一半', r: s => { s.add({ will: 2, fame: 1 }); s.flag('dp_half'); return '你带人砸了两扇门。第三扇你没砸。'; } },
            { t: '先去名单上的人家', r: s => { s.add({ fame: 2, will: 2, fars: 1 }); s.flag('dp_protect'); return '你先去了名单上那几家。能走的人，你先让他们走。'; } },
            { t: '去问「先动起来」到底是谁的命令', r: s => { s.add({ know: 3, will: 1 }); s.flag('dp_ask_order'); return '问到的回答是：上面。你再问哪一个上面，对方就不说了。'; } }
          ]
        }
      },
      {
        text: '城里在传，威灵顿公爵要宣布塔拉独立。街上已经有人提前挂了旗，也有人在收拾行李。',
        choices: [
          { t: '上街', r: s => { s.add({ fame: 3, will: 2 }); s.flag('dp_street'); return '街上全是人。有人哭，有人笑，也有人只是站着。'; } },
          { t: '回去复命', r: s => { s.add({ will: 2, know: 2 }); return '你回去复命。上头说：这只是开始。'; } },
          { t: '把袖标收起来', r: s => { s.leaveCareer(); s.setCareer('流民', 0); s.add({ fars: 3, will: 1 }); return '你把袖标收进包里。走出很远才敢回头。'; } }
        ]
      }
    ]
  },

};
