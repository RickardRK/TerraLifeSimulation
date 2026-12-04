/* 战役：进入后时间放慢到「天」，按 PRTS 时间线推进。
   每个阶段有正文与选项，选项改变兵力/补给/位置，走完回到月度时间。 */
import type { CampaignDef } from '../../campaigns/types';

/* 在役军人在 1099 年不是退伍兵：给一个不要求退役视角的通用选项组。 */
const SERVING_CHOICES = [
  { t: '随部队留在城外', r: (s: any) => { s.add({will:2,fame:1}); return '你留在城外。城里的告示换了，营地还没有。'; } },
  { t: '去军营报到', r: (s: any) => { s.add({know:2,will:2}); return '你去报到。名册上你的名字还在，番号也还在。'; } }
];

export const CAMPAIGNS_VICTORIA: Record<string, CampaignDef> = {

  small_hill: {
    id: 'small_hill',
    name: '小丘郡',
    intensity: 3,
    year: 1097,
    month: 9,
    stages: [
      {
        text: '驻军把街区围了，说是搜人。他们在墙上贴了名单，名单上都是塔拉人的名字。有人开始往后巷跑。',
        choices: [
          { t: '跟着人群往后巷跑', r: s => { s.add({ vit: -2, fars: 2 }); s.flag('sh_run'); return '后巷挤满了人。有人在砸一扇锁着的铁门。'; } },
          { t: '把名单撕下来', r: s => { s.add({ will: 3, fame: 2 }); s.flag('sh_tear'); if (s.risk(0.3)) { s.die('死在丘郡的墙根下'); return '你刚把名单扯下来，后面有人喊了一声。'; } return '你把纸揉成一团塞进衣里。有人朝你点了点头。'; } },
          { t: '回家，把门关好', r: s => { s.add({ fars: 1, will: -1 }); return '你把门闩上。外面响了很久。'; } }
        ],
        choicesBy: {
          combat: [
            { t: '把名单撕下来', r: s => { s.add({ will: 3, fame: 2 }); if (s.risk(0.25)) { s.die('死在丘郡的墙根下'); return '你刚撕下来，后面就有人喊了一声。'; } return '名单没了，搜的人照样搜。'; } },
            { t: '把名单上的人叫走', r: s => { s.add({ fame: 3, will: 3, vit: -2 }); return '你挨家敲门。走出来的人不多，但都记住了你。'; } },
            { t: '去街口挡一下', r: s => { s.add({ vit: -3, fame: 2 }); if (s.risk(0.25)) { s.die('死在小丘郡的街口'); return '你挡住了一队人，然后被另一队绕过去了。'; } return '你把街口堵了半小时，够别人走完。'; } }
          ],
          margin: [
            { t: '跟着人群往巷子里走', r: s => { s.add({ fars: 2, will: 2 }); return '你跟着走。巷子里有人在砸锁。'; } },
            { t: '找条没人的路', r: s => { s.add({ fars: 3, vit: -1 }); return '你挑了条最窄的路。'; } },
            { t: '留在原地看', r: s => { s.add({ know: 2, will: -1 }); return '你站在墙根，看着名单一个个被念出来。'; } }
          ]
        }
      },
      {
        text: '第二天，街上空了。驻军撤到街口，架起了东西。有人说那是炮，也有人说只是吓唬人。',
        choices: [
          { t: '去街口看', r: s => { s.add({ fars: 3, know: 1 }); s.flag('sh_look'); return '你隔着两条街看。那东西的炮口是朝里的。'; } },
          { t: '挨家敲门叫大家走', r: s => { s.add({ will: 4, fame: 3, vit: -2 }); s.flag('sh_warn'); return '你敲了十几户。走了一半，另一半说你疯了。'; } },
          { t: '先把自己家收拾好', r: s => { s.add({ wealth: 1, fars: 1 }); return '你把能带的都塞进一个包，然后坐下来等。'; } }
        ]
      },
      {
        text: '炮响的时候，第一发打在旧仓库。第二发更近。街上全是灰，有人在喊名字。',
        choices: [
          { t: '往地下室跑', r: s => { s.add({ vit: -2, will: 1 }); s.expose(8); s.flag('sh_cellar'); if (s.risk(0.2)) { s.die('死在小丘郡的地下室里'); return '地下室塌了一半。'; } return '地下室挤了三十几个人。上面在响，下面在数数。'; } },
          { t: '去把邻居家的孩子带出来', roles:['civilian','student','noble','infected','retired'], r: s => { s.add({ vit: -4, fame: 4, will: 3 }); s.expose(10); if (s.risk(0.3)) { s.die('死在小丘郡的街上'); return '你冲进去，没出来。'; } return '你抱着孩子跑出来。回头时，那栋楼塌了。'; } },
          { t: '翻墙出城', r: s => { s.place = '乡下'; s.add({ fars: 3, vit: -3 }); s.flag('sh_leave'); return '你从西边的矮墙翻出去。身后还在响。'; } }
        ]
      },
      {
        text: '炮停了。有人说是「演习事故」，也有人说是误判。街区的房子塌了半条街，名单上的名字划掉了一半。',
        choices: [
          { t: '留下来清点', r: s => { s.flag('sh_stay'); s.add({ will: 3, fame: 2, vit: -2 }); return '你在废墟里数了三天。名字记满了一页纸。'; } },
          { t: '去城里把这件事说出去', r: s => { s.flag('sh_tell'); s.add({ fame: 4, will: 2 }); s.expose(4); if (s.risk(0.15)) { s.die('死在去城里的路上'); return '你走到半路，被拦下了。'; } return '你把名字和日期写在纸上，交给了城里一个愿意听的人。'; } },
          { t: '离开这里，重新开始', r: s => { s.place = '乡下'; s.add({ fars: 3, will: 1 }); return '你走了。走的时候没回头。'; } }
        ]
      }
    ]
  },


  small_hill_siege: {
    id: 'small_hill_siege',
    name: '小丘郡·驻军',
    intensity: 4,
    year: 1097,
    month: 9,
    stages: [
      {
        text: '驻军在小丘郡已经待了快十年。城不大，靠农业和几个轻工把人养着，平时没多少外人来——直到深池的人出现。',
        choices: [
          { t: '照常巡逻', r: s => { s.add({ fars: 2, vit: 1 }); s.flag('shp_patrol'); return '你们照常巡逻。街上的人看你们的眼神和以前不太一样。'; } },
          { t: '去查那批源石制品', r: s => { s.add({ know: 2, fars: 2 }); s.flag('shp_check'); return '仓库里的账对不上。管事的说只是记错了，你不信。'; } },
          { t: '写报告，请求增援', r: s => { s.add({ know: 3 }); return '报告递上去了。回话是：先按现状处置。'; } }
        ]
      },
      {
        text: '深池先动了手。他们熟悉每一条巷子，你们不熟。通讯断了以后，能听见的只有零星的交火声和喊声。',
        choices: [
          { t: '守住街口', r: s => { s.add({ vit: -3, fame: 3, will: 2 }); s.flag('shp_hold'); if (s.risk(0.3)) { s.die('死在小丘郡的街口'); return '你们守到天黑。最后一个人倒下的时候，街口还在你们手里。'; } return '你们守住了。增援来的时候，街上已经没有活人了。'; } },
          { t: '带人撤向旧塔', r: s => { s.add({ fars: 3, vit: -2 }); s.flag('shp_tower'); return '你们退到旧卸货塔。从塔顶能看见地块外的情况。'; } },
          { t: '去找失踪的通讯兵', r: s => { s.add({ fame: 2, will: 3 }); if (s.risk(0.25)) { s.die('死在小丘郡的巷子里'); return '你找到他的发报机，没找到人。'; } return '你把人带回来了。他手里还攥着没发完的电文。'; } }
        ]
      },
      {
        text: '深池把抓到的军官带走了，其中一个据说是队长。剩下的命令是：无论如何，把情报送出去。',
        choices: [
          { t: '自己去送', r: s => { s.add({ vit: -3, fame: 3, will: 3 }); s.flag('shp_run'); if (s.risk(0.3)) { s.die('死在小丘郡的封锁线上'); return '你带着电文往外跑，跑到一半就听见后面有人追上来。'; } return '你跑出去了。电文交上去的时候，纸已经被汗浸透了。'; } },
          { t: '掩护别人去送', r: s => { s.add({ fame: 2, will: 2, vit: -2 }); s.flag('shp_cover'); return '你留下掩护。跑出去的是个年轻的通讯兵。'; } },
          { t: '烧掉电文，带人躲起来', r: s => { s.add({ fars: 3, will: -1 }); return '你烧了电文。三天后你们才出来，那时候小丘郡已经不是原来的样子了。'; } }
        ]
      },
      {
        text: '事后，官方对外宣布：小丘郡事件是一场军队演习事故。所有受伤和生病的平民都得到了赔偿和安置——至少文件里是这么写的。',
        choices: [
          { t: '照文件写报告', r: s => { s.add({ know: 2, wealth: 1, will: -2 }); s.flag('shp_report'); return '你照文件写了。写完把笔放下，坐了很久。'; } },
          { t: '把看见的写下来，另存一份', r: s => { s.add({ will: 3, fame: -1 }); s.flag('shp_truth'); if (s.risk(0.15)) { s.add({ fame: -3 }); return '那份东西被人发现了。你被调去了一个很远的驻地。'; } return '你另存了一份。放在谁也不会去翻的旧档案里。'; } },
          { t: '申请调离小丘郡', r: s => { s.place = '乡下'; s.add({ fars: 2, will: 1 }); return '调令批下来了。你走的时候，城门口还在查证件。'; } }
        ]
      }
    ]
  },



  reunion_londinium_camp: {
    id: 'reunion_londinium_camp',
    name: '伦蒂尼姆·整合运动',
    intensity: 3,
    year: 1098,
    month: 8,
    stages: [
      {
        text: '九把地图摊在桌上。她说这次收的人不只是感染者：被赶出厂的、交不起租的、没户口的，都算。口号也换了——受压迫的不只是感染者。',
        choices: [
          { t: '去收人', r: s => { s.add({ fame: 3, will: 2 }); s.flag('rl_recruit'); return '你走街串巷。开门的有，泼水的也有。九说这就够了。'; } },
          { t: '去联系城里的旧人', r: s => { s.add({ know: 2, fars: 2 }); s.flag('rl_contact'); return '你找到几个从前一起打过仗的人。他们有的还在，有的不在了。'; } },
          { t: '先摸清撤退的路', r: s => { s.add({ fars: 4 }); s.flag('rl_path'); return '你把能走的路走了一遍，记在脑子里。'; } }
        ]
      },
      {
        text: '城里的自救军派人来接头。他们说救人的事可以一起干，但规矩要讲清楚：谁的名单，谁负责。',
        choices: [
          { t: '答应合作', r: s => { s.add({ fame: 2, will: 2 }); s.flag('rl_alliance'); return '两边握了手。名单合成了一份。'; } },
          { t: '只换情报', r: s => { s.add({ know: 3, fars: 2 }); return '你们只换了情报，没合兵。这样各自都留了退路。'; } },
          { t: '不合作，自己干', r: s => { s.add({ will: 3, fame: -1 }); s.flag('rl_alone'); return '你说不必了。对方没多说，走了。'; } }
        ]
      },
      {
        text: '行动那天，巷子里打成一团。萨卡兹守着的那个路口，冲了三次才撕开。',
        choices: [
          { t: '顶在最前面', r: s => { s.add({ vit: -4, fame: 4, will: 3 }); s.flag('rl_front'); if (s.risk(0.3)) { s.die('死在伦蒂尼姆的巷战里'); return '你顶在最前面。后面的人跟着喊，然后你没听见了。'; } return '路口撕开了。你们把人带出来二十几个。'; } },
          { t: '带人从侧面绕', r: s => { s.add({ fars: 3, vit: -2, fame: 2 }); s.flag('rl_flank'); return '你们从侧面绕。萨卡兹把正面守得很死，侧面只有一个班。'; } },
          { t: '在后方接应', r: s => { s.add({ will: 2, fars: 1 }); return '你在后方接人。一个个数过去，少了一个就多问一句。'; } }
        ]
      },
      {
        text: '撤的时候，九说：这一趟不算胜利，但也不算白来。有人问下一次呢，她没回答。',
        choices: [
          { t: '跟着队伍走', r: s => { s.add({ will: 3, fame: 1 }); s.flag('rl_stay'); return '你跟着走了。队伍比来时短。'; } },
          { t: '留在城里', r: s => { s.place = '伦蒂尼姆'; s.add({ fars: 3, will: 2 }); s.flag('rl_inside'); return '你留下了。城里的名单还长着。'; } },
          { t: '脱离队伍', r: s => { s.flag('left_reunion'); s.leaveCareer(); s.setCareer('流民', 0); s.add({ fars: 3, will: 1 }); return '你把袖标收进包里。走出很远才敢回头。'; } }
        ]
      }
    ]
  },
  small_hill_deep: {
    id: 'small_hill_deep',
    name: '小丘郡·深池',
    intensity: 4,
    year: 1097,
    month: 9,
    stages: [
      {
        text: '小丘郡的宴会上，炸弹响了。塔拉诗人死在当场，驻军开始挨家搜人。',
        choices: [
          { t: '按计划去接应', r: s => { s.add({fars:2,will:2}); return '你穿过两条巷子。接应的人没来，你等了半小时。'; } },
          { t: '先去看伤者', r: s => { s.add({will:3,fame:2,vit:-2}); return '你从桌子底下拖出两个人。一个还活着，一个已经不动了。'; } },
          { t: '把带来的东西藏起来', r: s => { s.add({know:2,fars:2}); return '你把东西藏进柴堆。搜的人从旁边走过去，没有看见。'; } },
        ]
      },
      {
        text: '深池的人从巷子里出来。驻军说我们是「鬼魂部队」，说我们只在夜里出现。',
        choices: [
          { t: '在夜里动手', r: s => { s.add({vit:-2,fame:3,will:3}); if (s.risk(0.25)) { s.die('死在小丘郡的巷子里'); return '你们摸黑过去。对面也带着灯。'; } return '你们摸了三个岗哨。天亮前撤了回来。'; } },
          { t: '带人守住街口', r: s => { s.add({will:3,fame:2,vit:-2}); return '你们守到天亮。街上已经没有人了。'; } },
          { t: '去把名单上的人带走', r: s => { s.add({fame:3,will:4,vit:-2}); return '你带出来七个人。名单上还有九个名字。'; } },
        ]
      },
      {
        text: '驻军把炮口转向街区。上面说这是「演习事故」。',
        choices: [
          { t: '冲回去救人', r: s => { s.add({vit:-4,fame:4,will:3}); s.expose(8); if (s.risk(0.35)) { s.die('死在小丘郡的炮火里'); return '你冲进去。你出来的那条路塌了。'; } return '你背出来两个孩子。第三次回头时，那栋楼塌了。'; } },
          { t: '带人往城外撤', r: s => { s.add({fars:4,will:2,vit:-2}); return '你们从西边的矮墙翻出去。身后还在响。'; } },
          { t: '把现场记下来', r: s => { s.add({know:4,fame:2}); return '你记了名字、街道和日期。写完，把纸缝进衣里。'; } },
        ]
      },
      {
        text: '蔓德拉带着人往城外走。她说：这一笔先记下。',
        choices: [
          { t: '跟着走', r: s => { s.add({will:3,fame:2}); return '你跟着走了。回头的时候，小丘郡还在冒烟。'; } },
          { t: '留下来还有事要做', r: s => { s.add({know:3,fame:2,fars:2}); return '你留了下来。城里有人要你带句话。'; } },
          { t: '把袖标收起来', r: s => { s.leaveCareer(); s.setCareer('流民',0); s.add({fars:4,will:2}); return '你把袖标收进包里。后来再没戴过。'; } },
        ]
      },
    ]
  },
  royal_tomb: {
    id: 'royal_tomb',
    name: '诸王长眠之所',
    intensity: 3,
    year: 1098,
    month: 7,
    stages: [
      {
        text: '阿勒黛把地图摊在桌上：诸王长眠之所，就在伦蒂尼姆下面。',
        choices: [
          { t: '跟着去看', r: s => { s.add({will:2,fars:2}); return '你跟着去了。地图上的路比城里的巷子还长。'; } },
          { t: '先问要冒多大风险', r: s => { s.add({know:3,fars:1}); return '阿勒黛说：下面有的东西，比上面还危险。'; } },
          { t: '留下来望风', r: s => { s.add({fars:3,will:2}); return '你留在入口。地底下传来的声音，很久才停。'; } },
        ]
      },
      {
        text: '地下墓道比想象中深。墙上刻着名字，很多已经磨平了。',
        choices: [
          { t: '把名字抄下来', r: s => { s.add({know:4,will:2}); return '你抄了两页。抄到最后，纸不够了。'; } },
          { t: '继续往深处走', r: s => { s.add({fars:3,vit:-2}); return '你们走了很久。前面的灯一直没灭。'; } },
          { t: '在岔路口做个记号', r: s => { s.add({know:2,fars:3,will:1}); return '你做了记号。回来的时候，记号还在。'; } },
        ]
      },
      {
        text: '蒸汽骑士的甲胄不在原处。石台上只剩旧械和拖行的痕迹。',
        choices: [
          { t: '绕开它，继续走', r: s => { s.add({fars:2,will:2}); return '你们顺着拖行的痕迹往里走。石台上没有声音。'; } },
          { t: '把甲胄的情况记下来', r: s => { s.add({know:4,fars:2}); return '你记下石台上的旧械和纹章。后来这份记录被抄了很多份。'; } },
          { t: '试着推一下甲胄', r: s => { s.add({vit:1,will:1,know:1}); return '石台上只有一层灰。你退了一步，灰落下来。'; } },
        ]
      },
      {
        text: '国剑在石台上。阿勒黛伸手去拿，又把手收了回来。',
        choices: [
          { t: '把剑留给该拿的人', r: s => { s.add({will:3,fame:2}); return '你退到一边。拿剑的人走过去，脚步很轻。'; } },
          { t: '挡住追来的人', r: s => { s.add({vit:-3,fame:4,will:3}); if (s.risk(0.25)) { s.die('死在诸王长眠之所'); return '你挡了一会儿。后面的路塌了。'; } return '你挡住追兵。后面的人带着剑走了。'; } },
          { t: '把回去的路记清楚', r: s => { s.add({fars:3,know:3}); return '你把路记在脑子里。后来有人靠这条路活了下来。'; } },
        ]
      },
    ]
  },
  ghost_hat: {
    id: 'ghost_hat',
    name: '灰礼帽',
    intensity: 3,
    year: 1098,
    month: 9,
    stages: [
      {
        text: '灰礼帽的人在仓库等你。他们没有说自己是谁，只说开斯特公爵想谈一桩事。',
        choices: [
          { t: '听他们说完', r: s => { s.add({know:3,fars:2}); return '他们说了很久。最后一句是：信送出去，钱少不了你的。'; } },
          { t: '先问代价', r: s => { s.add({know:2,will:2}); return '他们说：代价就是不能让别人知道。'; } },
          { t: '不接', r: s => { s.add({fars:2,will:1}); return '你转身走了。走到门口，有人叫住你，加了一倍的钱。'; } },
        ]
      },
      {
        text: '信要送到城外。城门口的盘查换了一批人，袖标也换了。',
        choices: [
          { t: '走熟路出城', r: s => { s.add({fars:3,know:1}); return '你走了从前运货的路。路上多了两道卡。'; } },
          { t: '把信缝进衣服里', r: s => { s.add({know:2,fars:2,vit:-1}); return '你把信缝好。过卡的时候，搜的人只看了看你的脸。'; } },
          { t: '找人替你送', r: s => { s.add({wealth:-2,fars:2,fame:1}); return '你找了个人。他把信揣进怀里，没有问是什么。'; } },
        ]
      },
      {
        text: '城外的接应点在一座废弃的教堂。里面的人没有点灯。',
        choices: [
          { t: '把信交出去', r: s => { s.add({will:2,know:2}); return '接信的人点点头。他打开信看了一眼，又合上。'; } },
          { t: '先看信里写了什么', r: s => { s.add({know:4,fame:-1}); if (s.risk(0.2)) { s.add({vit:-3}); return '你拆了信。里面的东西比你想象的更麻烦。'; } return '你看完把信重新封好。封口比原来的浅了一点。'; } },
          { t: '把信留下，人走', r: s => { s.add({fars:3,will:2,fame:-1}); return '你把信放在石台上，走了。身后没有人叫住你。'; } },
        ]
      },
      {
        text: '开斯特的人收下了信。过了几天，城里的风向就变了。',
        choices: [
          { t: '继续做这一行', r: s => { s.add({wealth:3,know:2,fars:1}); return '你继续做。后来有人管你们叫「灰礼帽的人」。'; } },
          { t: '拿钱走人', r: s => { s.add({wealth:4,will:2}); return '你拿了钱。走出很远，才把那顶帽子扔掉。'; } },
          { t: '把见过的事记下来', r: s => { s.add({know:3,will:2,fame:-1}); return '你记了下来。这本东西后来被谁拿走，你不知道。'; } },
        ]
      },
    ]
  },
  steam_knight: {
    id: 'steam_knight',
    name: '圣王会西部大堂',
    intensity: 5,
    year: 1098,
    month: 10,
    stages: [
      {
        text: '十月的伦蒂尼姆，各方的人都在往圣王会西部大堂前赶。城里的旗子已经换过几轮。',
        choices: [
          { t: '跟着队伍往大堂走', r: s => { s.add({will:2,fame:2}); return '你跟着走。街上的人比你想的多。'; } },
          { t: '先去工坊看看还有没有甲胄', r: s => { s.add({know:3,fars:1}); return '工坊里还剩两副甲胄。一副是坏的，一副没有主人。'; } },
          { t: '把家里人安置好', r: s => { s.add({fars:2,will:2}); return '你把家里人送到城外。回来时，城门已经关了半边。'; } },
        ]
      },
      {
        text: '食腐者之王站在战场中央。他走过的地方，地面像被吃掉了一层。',
        choices: [
          { t: '从侧面压上去', r: s => { s.add({vit:-4,fame:4,will:3}); if (s.risk(0.35)) { s.die('死在圣王会西部大堂前'); return '你从侧面压上去。地面塌了。'; } return '你们压上去。他没退，但也没有再往前。'; } },
          { t: '掩护典范军的人', r: s => { s.add({fame:3,will:4,vit:-2}); return '你掩护他们过去。回头的时候，旗子已经插上了。'; } },
          { t: '去把不能打的人带出来', r: s => { s.add({fame:2,will:3,vit:-3}); return '你带出来十几个人。有一个人一直在找自己的孩子。'; } },
        ]
      },
      {
        text: '最后的蒸汽骑士在战斗中倒下。有人喊了一声，整个阵地都静了一下。',
        choices: [
          { t: '把甲胄的旗子接过来', r: s => { s.add({fame:4,will:3,vit:-2}); return '你接过旗子。旗子比想象中重。'; } },
          { t: '冲上去补位', r: s => { s.add({vit:-4,fame:3,will:3}); if (s.risk(0.35)) { s.die('死在大堂前的缺口'); return '你冲上去。缺口合上了，你没有出来。'; } return '你补上缺口。后面的人跟着上来了。'; } },
          { t: '把倒下的人拖回来', r: s => { s.add({will:4,fame:2,vit:-2}); return '你拖回来两个人。第三个太重了。'; } },
        ]
      },
      {
        text: '旗子降下来的时候，城里安静了很久。战争结束了。',
        choices: [
          { t: '留在城里，看看后面会怎样', r: s => { s.add({will:3,fame:2}); return '你留了下来。城里的告示换了新的写法。'; } },
          { t: '回部队复命', roles:['soldier'], r: s => { s.add({wealth:2,fame:1,will:2}); return '你回去复命。册子上的名字，有人被圈了起来。'; } },
          { t: '离开伦蒂尼姆', r: s => { s.place='乡下'; s.add({fars:3,will:2}); return '你走了。走出很远，还能看见城头的烟。'; } },
        ]
      },
    ]
  },
  parliament_vote: {
    id: 'parliament_vote',
    name: '西涅塞德大堂',
    intensity: 2,
    year: 1098,
    month: 12,
    perspOf: career => ['议员', '文官'].includes(career) ? 'council' : null,
    stages: [
      {
        text: '王冠在演说时被人拿走了。消息传出来的时候，街上没有人相信。',
        choices: [
          { t: '去大堂外面看看', r: s => { s.add({fars:2,know:1}); return '你去了。大堂外面站了很多人，没有人说话。'; } },
          { t: '先打听王冠的下落', r: s => { s.add({know:3,fars:1}); return '你打听到几个说法。没有一个说得清。'; } },
          { t: '回去做自己的事', r: s => { s.add({will:1,wealth:1}); return '你回去做自己的事。街上的人还在议论。'; } },
        ],
        choicesBy: {
          council: [
            { t: '去议会厅听', r: s => { s.add({know:3,fame:2,will:2}); return '议会厅里吵成一团。王冠案、废君主制、公爵的兵，全挤在同一张桌上。'; } }
          ]
        },
      },
      {
        text: '黛安被带上来的时候，大堂里没有人说话。亚历山德莉娜议长坚持按议会的判决办。',
        choices: [
          { t: '去旁听判决', r: s => { s.add({know:3,fame:1}); return '你站在门外听。里面的人说话很慢，像在念一份很长的名单。'; } },
          { t: '在人堆里问一句：这公平吗', r: s => { s.add({will:2,fame:1,know:1}); return '有人回答你，有人瞪你。最后谁也没有走。'; } },
          { t: '去街上看民众怎么说', r: s => { s.add({know:2,fars:2}); return '街上的人说得比里面直接。'; } },
        ],
        choicesBy: {
          council: [
            { t: '坐在席上听判决', r: s => { s.add({know:3,fame:2,will:2}); return '你坐在席上。判决念完，没有人鼓掌，也没有人敢先走。'; } }
          ]
        },
      },
      {
        text: '晚饭宣言那天，西涅塞德大堂外面站满了人。亚历山德莉娜议长说：维多利亚将废除君主制。',
        choices: [
          { t: '在人群里听完', r: s => { s.add({will:3,fame:1}); return '你听完了。人群安静了一下，然后有人开始鼓掌。'; } },
          { t: '把演说记下来', r: s => { s.add({know:3,will:2}); return '你记了满满一页。有些话你记得比纸还清楚。'; } },
          { t: '先走，怕出事', r: s => { s.add({fars:3,will:1}); return '你先走了。身后传来一阵声音，你没有回头。'; } },
        ],
        choicesBy: {
          council: [
            { t: '列席听宣言', r: s => { s.add({know:3,fame:2,will:2}); return '你在席上。宣言念完，有人站起来，有人坐着没动。'; } }
          ]
        },
      },
      {
        text: '维多利亚废除了君主制。街上有人说这是开始，也有人说只是换了个说法。',
        choices: [
          { t: '留下来，看看会变成什么样', r: s => { s.add({will:3,know:2}); return '你留了下来。第二年春天，城里的旗子又换了一次。'; } },
          { t: '离开首都，回乡下', r: s => { s.place='乡下'; s.add({fars:3,will:2}); return '你回了乡下。城里的事，你是从报纸上看的。'; } },
          { t: '去做点实事', r: s => { s.add({fame:2,know:3,will:2}); return '你去做事。日子比演说长。'; } },
        ],
        choicesBy: {
          council: [
            { t: '收下新议程', r: s => { s.add({know:3,fame:2,will:2}); return '你手里多了一份新议程。上面的字还没有干。'; } }
          ]
        },
      },
    ]
  },
  londinium_joint: {
    id: 'londinium_joint',
    name: '伦蒂尼姆·联合战役',
    intensity: 5,
    year: 1098,
    month: 7,
    perspOf: (career, s) => {
      const DUKE = ['温德米尔公爵领','威灵顿公爵领','开斯特公爵领','高多汀公爵领'];
      if (career === '军人') return (s && s.careerTier >= 2 && DUKE.includes(s.army)) ? 'duke' : 'guard';
      if (career === '自救军') return 'selfsave';
      if (career === '深池') return 'deep';
      if (career === '王庭军') return 'court';
      return null;
    },
    stages: [
      {
        text: '七月，伦蒂尼姆城外的军队越聚越多。城里的萨卡兹岗哨没有撤，自救军在巷子里发名单，公爵的舰队停在城外。',
        choices: [
          { t: '照常上工，路上数岗哨', r: s => { s.add({know:2,will:1}); return '你数了路上的岗哨。数到第七个，就不数了。'; } },
          { t: '去自救军的据点听消息', r: s => { s.add({fars:2,fame:1}); return '你去了。厂房里坐满了人，没人高声说话。'; } },
          { t: '先把家里人送出城', r: s => { s.add({will:2,fars:2}); return '你把家里人送走了。回来时，城门口换了岗。'; } },
        ],
        choicesBy: {
          duke: [
            { t: '随舰队入城', r: s => { s.add({fame:2,vit:-1}); return '舰队进了城。街边的人抬头看，没有人欢呼。'; } },
            { t: '留在城外等命令', r: s => { s.add({fars:3,know:1}); return '你留在城外。命令没来，消息一条比一条坏。'; } },
          ],
          guard: [
            { t: '归队守城墙', r: s => { s.add({will:2,fame:1}); return '你归了队。城墙上的副炮还指着城外。'; } },
            { t: '先安置家里人', r: s => { s.add({fars:2,will:1}); return '你把家里人安置好。回营房的时候，天已经黑了。'; } },
          ],
          selfsave: [
            { t: '去工厂集合', r: s => { s.add({fame:2,will:1}); s.flag('joint_selfsave'); return '厂房里已经坐满了人。有人把名单递给你。'; } },
            { t: '先去摸清这一片的路', r: s => { s.add({fars:3,know:2}); return '你把巷子走了一遍，记下几个出口。'; } },
          ],
          deep: [
            { t: '跟着队伍进城', r: s => { s.add({will:2,fame:1}); return '你们进了城。队伍里有人低声唱着塔拉的老歌。'; } },
            { t: '留在城外接应', r: s => { s.add({fars:2,know:1}); return '你留在城外。城里的动静，你隔着墙听。'; } },
          ],
          court: [
            { t: '在营房待命', r: s => { s.add({will:2}); return '你在营房待命。命令没下来，队列里没人说话。'; } },
            { t: '上街征粮', r: s => { s.add({wealth:1,fame:1,will:-1}); return '你们上街征粮。门开得很慢，粮搬得很快。'; } },
          ],
        }
      },
      {
        text: '八月，诺伯特区和主城区断开。广播说这是临时措施，街上的人说这是被扔下了。',
        choices: [
          { t: '往外撤', r: s => { s.add({fars:3,will:2}); return '你往城外走。路上的人越来越多，方向都一样。'; } },
          { t: '留下照看邻居', roles:['civilian','student','noble','infected','retired'], r: s => { s.add({fame:2,will:3,vit:-1}); return '你留了下来。邻居家的窗户一直没有关。'; } },
          { t: '去找还能用的通讯站', r: s => { s.add({know:3,fars:2}); return '你找到一间酒店，顶楼的机器还能响。'; } },
        ],
        choicesBy: {
          duke: [
            { t: '把舰队往那片地块靠', r: s => { s.add({fame:2,vit:-2}); return '舰队靠过去了。城墙上的人开始喊。'; } },
            { t: '等命令再动', r: s => { s.add({fars:3,will:-1}); return '你没有动。城里的消息一条比一条急。'; } },
          ],
          guard: [
            { t: '按命令封住路口', r: s => { s.add({will:2,fame:1,vit:-1}); return '你们把路封了。里面的人隔着铁马看你们。'; } },
            { t: '放走几个看着不像的', r: s => { s.add({will:3,fame:-2}); if (s.risk(0.2)) { s.add({vit:-3}); return '你放人走的时候被看见了。名单上多了一个名字。'; } return '你让开半步。他们过去时，没有人回头。'; } },
          ],
          selfsave: [
            { t: '去酒店找电台', r: s => { s.add({know:3,fars:2}); return '你爬上顶楼。机器还能响，电池只剩一格。'; } },
            { t: '带人从西边撤', r: s => { s.add({fars:4,will:2,vit:-1}); return '你们从西边走。走出去的时候，天已经亮了。'; } },
          ],
          deep: [
            { t: '趁乱收人', r: s => { s.add({fame:3,will:2}); return '你走街串巷。开门的有，泼水的也有。'; } },
            { t: '先摸清撤退的路', r: s => { s.add({fars:4}); return '你把能走的路走了一遍，记在脑子里。'; } },
          ],
          court: [
            { t: '按命令封路', r: s => { s.add({will:2,fame:1}); return '你们把路封了。里面的人隔着铁马看你们。'; } },
            { t: '装作没看见', r: s => { s.add({fars:3,will:1}); return '你把脸转开。身后的人一个个过去。'; } },
          ],
        }
      },
      {
        text: '八月，天上那艘飞空艇又出动了。它飞过的地方，屋顶被掀开一层。',
        choices: [
          { t: '躲进地下室', roles:['civilian','student','noble','infected','retired'], r: s => { s.add({fars:2,vit:1}); return '你钻进地下室。上面响了很久，灰从缝里落下来。'; } },
          { t: '抬头看它往哪飞', r: s => { s.add({know:2,fars:1}); return '你看见它往西边去了。后来西边起了火。'; } },
          { t: '去救火', r: s => { s.add({vit:-2,fame:3,will:2}); s.expose(6); if (s.risk(0.2)) { s.die('死在伦蒂尼姆的火里'); return '你冲进去。房梁塌了下来。'; } return '你救出两个人。第三个没能拉动。'; } },
        ],
        choicesBy: {
          duke: [
            { t: '追上去', r: s => { s.add({vit:-2,fame:2,will:2}); if (s.risk(0.3)) { s.add({vit:-6}); return '你们追得太近。舰身挨了一下。'; } return '你们追了一段。它始终在前面一点。'; } },
            { t: '把它出现的位置记下来', r: s => { s.add({know:3,fars:2}); return '你记下时间、方向。后来这些记录被抄了很多份。'; } },
          ],
          guard: [
            { t: '守炮位', r: s => { s.add({will:2,fame:1}); return '你守在炮位上。炮口朝上，够不着它。'; } },
            { t: '去把伤员拖下来', r: s => { s.add({fame:2,will:2,vit:-2}); return '你拖了一下午。拖下来的人，有一半还有气。'; } },
          ],
          selfsave: [
            { t: '把伤员送进地下室', r: s => { s.add({fame:2,will:2,vit:-1}); return '你一趟趟往下送人。地下室很快满了。'; } },
            { t: '去名册上确认还活着的人', r: s => { s.add({know:3,will:1}); return '你对了一遍名单，划掉了几个名字。'; } },
          ],
          deep: [
            { t: '趁乱动手', r: s => { s.add({vit:-2,fame:2,will:2}); if (s.risk(0.25)) { s.die('死在伦蒂尼姆的巷战里'); return '你们趁乱摸过去。对面也带着灯。'; } return '你们摸了两个岗哨。天亮前撤了回来。'; } },
            { t: '带人往城外撤', r: s => { s.add({fars:3,will:2}); return '你们往城外撤。身后还在响。'; } },
          ],
          court: [
            { t: '按命令顶上去', r: s => { s.add({vit:-3,fame:2,will:2}); if (s.risk(0.25)) { s.die('死在伦蒂尼姆的巷子里'); return '你顶上去。前面的人倒了。'; } return '你们顶了一阵。回头的时候，街已经空了。'; } },
            { t: '把库房看住', r: s => { s.add({wealth:1,will:1,fame:-1}); return '你守着库房。外面怎么打，你没有出去。'; } },
          ],
        }
      },
      {
        text: '八月，前线的消息传回来：温德米尔公爵的旗舰被王庭突袭，公爵战死。戴菲恩接过了那把剑。',
        choices: [
          { t: '听人把消息说完', r: s => { s.add({know:2,will:1}); return '你听完了。说话的人最后说：城里的仗，要变了。'; } },
          { t: '去街上看看', r: s => { s.add({fars:2,will:2}); return '街上很安静。旗子降了一半，又升回去。'; } },
          { t: '把消息传出去', r: s => { s.add({fame:2,know:2}); return '你把消息传了几家。传到后来，说法已经变了样。'; } },
        ],
        choicesBy: {
          duke: [
            { t: '上旗舰，跟到最后', r: s => { s.add({vit:-4,fame:4,will:3}); if (s.risk(0.35)) { s.die('死在温德米尔的旗舰上'); return '你挡住第一条走廊。第二条塌了。'; } return '你守到舰身倾斜。撤出来的人，比上去的少一半。'; } },
            { t: '收拢残部，退回要塞', r: s => { s.add({will:3,fame:2,vit:-2}); return '你把能带回来的人都带回来了。戴菲恩在要塞门口等你。'; } },
          ],
          guard: [
            { t: '收拢城防军旧部', r: s => { s.add({fame:2,will:2}); return '你找到几个没脱军装的。他们跟着你走了。'; } },
            { t: '去把城墙缺口补上', r: s => { s.add({vit:-2,will:2,know:1}); return '你们补了一夜的墙。第二天，墙还在。'; } },
          ],
          selfsave: [
            { t: '去接从城墙上下来的人', r: s => { s.add({fame:3,will:3,vit:-2}); return '你接回来二十几个人。名字记满了一页。'; } },
            { t: '把消息发出去', r: s => { s.add({know:3,fame:1}); return '你把消息发出去。电台响了一整夜。'; } },
          ],
          deep: [
            { t: '把消息带给塔拉人', r: s => { s.add({fame:2,will:2,know:1}); return '你走了几条街。听完的人，有的哭，有的不说话。'; } },
            { t: '留在城里，等下一步', r: s => { s.add({fars:2,will:2}); return '你留在了城里。街上的气氛变了。'; } },
          ],
          court: [
            { t: '把捷报报上去', r: s => { s.add({fame:2,will:-1,wealth:1}); return '你把捷报交上去。上头批了一个字：好。'; } },
            { t: '等新命令', r: s => { s.add({will:1,fars:2}); return '你等新命令。命令没来，城里的旗子又换了。'; } },
          ],
        }
      },
      {
        text: '九月，银石崖那边打了一仗。开斯特的旗舰被击毁，典范军在前线举起了国剑。',
        choices: [
          { t: '排队领配给', r: s => { s.add({vit:-1,will:2}); return '你排了一整天，领到半袋面。'; } },
          { t: '跟人去仓库抢', r: s => { s.add({vit:-2,wealth:2,fame:-1}); if (s.risk(0.2)) { s.die('死在伦蒂尼姆的仓库前'); return '仓库的门是铁做的。推的时候，后面有人开了铳。'; } return '仓库里比想象的空。你抢到一袋豆子和半桶油。'; } },
          { t: '去照顾伤员', r: s => { s.add({fame:2,will:2,vit:-1}); return '你看了一天伤员。有人一直在喊一个名字。'; } },
        ],
        choicesBy: {
          duke: [
            { t: '随联军推进', r: s => { s.add({fame:3,vit:-3,will:2}); if (s.risk(0.3)) { s.die('死在银石崖的推进里'); return '你们往前推。前面的人倒了，后面的人接着上。'; } return '你们推进了三道街。前面是城外了。'; } },
            { t: '在侧翼压住阵脚', r: s => { s.add({fars:3,will:2,vit:-2}); return '你们在侧翼压住阵脚。正面的人冲了出去。'; } },
          ],
          guard: [
            { t: '守住街口', r: s => { s.add({will:3,fame:2,vit:-2}); if (s.risk(0.2)) { s.die('死在伦蒂尼姆的街口'); return '你们守到天黑。最后一个人倒下的时候，街口还在你们手里。'; } return '你们守住了。天黑之后，对面退了。'; } },
            { t: '送伤员下去', r: s => { s.add({fame:2,will:2,vit:-1}); return '你送了一晚上伤员。抬下来的人比名单上少。'; } },
          ],
          selfsave: [
            { t: '把粮分给还在街上的人', r: s => { s.add({fame:3,will:3,wealth:-2}); return '你把粮分了。有人接了就走，有人抱着袋子哭了。'; } },
            { t: '带人去抢药', r: s => { s.add({vit:-2,fame:2}); if (s.risk(0.2)) { s.add({vit:-4,fame:-1}); return '你们撞上了另一拨人。药撒了一半。'; } return '你们搬回来两箱药。够撑一阵。'; } },
          ],
          deep: [
            { t: '跟着威灵顿的战线走', r: s => { s.add({fame:2,will:2}); return '你们跟着战线走。前面是塔拉的旗子。'; } },
            { t: '留在城内接应', r: s => { s.add({fars:3,know:2}); return '你留在城内。城外的炮声近了又远。'; } },
          ],
          court: [
            { t: '随王庭收缩', r: s => { s.add({will:2,vit:-1,fame:-1}); return '你们往城墙方向收缩。街上的人看着你们，没有让路。'; } },
            { t: '去石墙那边', r: s => { s.add({fars:2,know:2}); return '你们往石墙走。墙上的门还锁着。'; } },
          ],
        }
      },
      {
        text: '十月，圣王会西部大堂前的决战开始了。各方的人都在往那里赶。',
        choices: [
          { t: '上街去看', r: s => { s.add({fars:2,will:2}); return '你上了街。街上的人比你想的多，也比你想的安静。'; } },
          { t: '留在家里', r: s => { s.add({will:1,wealth:1}); return '你留在家里。外面的声音一直响到后半夜。'; } },
          { t: '去救火', r: s => { s.add({vit:-2,fame:3,will:2}); if (s.risk(0.2)) { s.die('死在大堂前的火里'); return '你冲进去。房梁塌了下来。'; } return '你救出两个人。街上的人都在往一个方向跑。'; } },
        ],
        choicesBy: {
          duke: [
            { t: '冲大堂', r: s => { s.add({vit:-4,fame:5,will:3}); if (s.risk(0.35)) { s.die('死在圣王会西部大堂前'); return '你冲上去。前面是空的，后面也是。'; } return '你们冲进大堂前的广场。旗子一面面立起来。'; } },
            { t: '掩护典范军', r: s => { s.add({fame:3,will:3,vit:-2}); return '你掩护典范军过去。回头的时候，旗子已经插上了。'; } },
          ],
          guard: [
            { t: '守最后一道街口', r: s => { s.add({fame:3,will:4,vit:-3}); if (s.risk(0.3)) { s.die('死在伦蒂尼姆的最后一道街口'); return '你们守到天黑。最后一个人倒下的时候，街口还在你们手里。'; } return '你们守住了。后面的人接着上来了。'; } },
            { t: '带人往外撤', r: s => { s.add({fars:3,will:2,vit:-1}); return '你带着人往外撤。街上已经没人了。'; } },
          ],
          selfsave: [
            { t: '跟典范军进城', r: s => { s.add({fame:3,will:3,vit:-2}); return '你跟着典范军进城。街上的人从门缝里看你们。'; } },
            { t: '抢救伤员', r: s => { s.add({fame:2,will:3,vit:-2}); return '你救了一晚上人。有人拉着你的手说了很久的话。'; } },
          ],
          deep: [
            { t: '在城门口接应', r: s => { s.add({fame:2,will:2,fars:2}); return '你在城门口接应。出来的人一批接一批。'; } },
            { t: '往城外撤', r: s => { s.add({fars:3,will:2}); return '你往城外撤。回头的时候，大堂方向的火还没灭。'; } },
          ],
          court: [
            { t: '守大堂外围', r: s => { s.add({vit:-3,fame:2,will:2}); if (s.risk(0.35)) { s.die('死在大堂外围'); return '你守在外围。缺口合上的时候，你没出来。'; } return '你们守了一阵。回头的时候，后面已经没有旗子了。'; } },
            { t: '摘了徽记混进城', roles:['noble'], r: s => { s.leaveCareer(); s.setCareer('流民',0); s.add({fars:4,will:3}); return '你把徽记扔进河里。城里的风一吹，没人知道你从前跟着谁。'; } },
          ],
        }
      },
      {
        text: '十月，战争结束了。萨卡兹的旗子降下来，城头的旗换了新的。城里的人开始清点还剩什么。',
        choices: [
          { t: '留下来看看后面会怎样', r: s => { s.add({will:3,fame:1}); return '你留了下来。城里的告示换了新的写法。'; } },
          { t: '回乡下', r: s => { s.place='乡下'; s.add({fars:3,will:2}); return '你回了乡下。城里的事，你是从报纸上看的。'; } },
          { t: '把名字记下来', r: s => { s.add({know:3,will:2}); return '你记了满满一页。有些名字只记得一半。'; } },
        ],
        choicesBy: {
          duke: [
            { t: '回领地去', roles:['noble'], r: s => { s.place='温德米尔'; s.add({will:3,fame:1}); return '你回了领地。领地上的人在等一个能管事的人。'; } },
            { t: '留在城里，等新的命令', r: s => { s.add({will:2,know:2}); return '你留在了城里。新的命令换了签发的名字。'; } },
          ],
          guard: [
            { t: '去城防军新名册上找自己的名字', r: s => { s.add({fame:1,will:2}); return '你的名字在第二页。后来你才知道，那本册子是给活人看的。'; } },
            { t: '脱下制服，回乡下', r: s => { s.leaveCareer(); s.setCareer('流民',0); s.place='乡下'; s.add({fars:3,will:2}); return '你脱了制服。走回家的时候，街上已经没有人看旗子了。'; } },
          ],
          selfsave: [
            { t: '留在自救军，继续做事', r: s => { s.add({will:3,fame:2}); return '你留了下来。自救军还在，只是事情换了一种做法。'; } },
            { t: '回家', r: s => { s.leaveCareer(); s.setCareer('流民',0); s.add({fars:3,will:2}); return '你回了家。家里人问你在外面做了什么，你说没什么。'; } },
          ],
          deep: [
            { t: '回塔拉去', r: s => { s.place='小丘郡'; s.flag('dp_return'); s.add({fars:3,will:2}); return '你回了塔拉。小丘郡的墙还没修完；深池的袖标你没有交。'; } },
            { t: '留在伦蒂尼姆', r: s => { s.add({will:2,fars:2}); return '你留在了伦蒂尼姆。城里的口音换了一种。'; } },
          ],
          court: [
            { t: '跟着王庭撤', r: s => { s.leaveCareer(); s.setCareer('流民',0); s.place='乡下'; s.add({fars:3,will:2}); return '你跟着队伍往边境走。走到一半，队伍就散了。'; } },
            { t: '留下，把徽记摘了', roles:['noble'], r: s => { s.leaveCareer(); s.setCareer('流民',0); s.place='伦蒂尼姆'; s.add({will:3,know:2}); return '你把徽记扔进河里。城里的风一吹，没人知道你从前跟着谁。'; } },
          ],
        }
      },
    ]
  },

  steam_armor: {
    id: 'steam_armor',
    name: '蒸汽甲胄·备用甲',
    intensity: 4,
    year: 1098,
    month: 10,
    stages: [
      {
        text: '工坊里这副甲胄比老工匠还老。林奇爵士把最后一件能用的甲胄带去了大堂，只留下这一副备用甲——缺蒸汽阀，缺燃料，骨架上的漆一碰就掉。',
        choices: [
          { t: '按老工匠说的，一件件修', r: s => { s.add({know:3,will:2}); return '你们修了两天。甲胄的腿动了一下，声音像一头很老的兽。'; } },
          { t: '去拆工坊里别的旧机器', r: s => { s.add({know:2,fars:2,vit:-1}); return '你拆下一堆齿轮和管子。老工匠看了一眼，说：凑合能用。'; } },
          { t: '问一句：林奇为什么把它留下', r: s => { s.add({know:2,will:2}); return '老工匠说：他说这副甲胄太旧，带上去也是拖累；可要是城里还有人想用，就留给他。'; } },
        ]
      },
      {
        text: '十月二日，圣王会西部大堂前的决战打响了。老工匠把甲胄的阀门拧开，蒸汽从接缝里喷出来，甲胄站起来了。',
        choices: [
          { t: '穿上它，去大堂前', r: s => { s.add({vit:-2,fame:2,will:2}); return '甲胄很沉。你走了半条街，才找到自己的步子。'; } },
          { t: '把它推上板车，送到前线', r: s => { s.add({fars:2,will:2,vit:-2}); return '你们几个人推着板车走。路上的人都往两边让。'; } },
          { t: '留在工坊，把阀门关上', r: s => { s.add({know:2,will:1}); return '你把阀门关上。外面的声音，隔着一层铁皮也听得见。'; } },
        ]
      },
      {
        text: '你穿着甲胄到大堂前的时候，阵中那具黑色的蒸汽甲胄正冲向萨卡兹的中军。那是查尔斯·林奇——最后一位蒸汽骑士。他倒下去的时候，整条街都安静了一瞬。',
        choices: [
          { t: '挡在平民前面', r: s => { s.add({fame:4,will:4,vit:-3}); if (s.risk(0.3)) { s.die('死在圣王会西部大堂前'); return '甲胄替你挡了碎片。第二下没挡住。'; } return '你把甲胄挡在人群前。碎片打在铁皮上，像下了一场雹子。'; } },
          { t: '把甲胄推到缺口上，堵住它', r: s => { s.add({fame:3,will:3,vit:-4}); if (s.risk(0.35)) { s.die('死在蒸汽甲胄里'); return '甲胄撑在缺口上。对面压过来的时候，你没能出来。'; } return '甲胄卡在缺口里，挡住了一会儿。够后面的人把人拖走了。'; } },
          { t: '去把林奇拖回来', r: s => { s.add({will:5,fame:3,vit:-3}); if (s.risk(0.25)) { s.die('死在大堂前的阵中'); return '你走到一半，阵线又合上了。'; } return '你把他拖回来的时候，那副黑色甲胄已经不出声了。'; } },
        ]
      },
      {
        text: '仗打完了。甲胄的燃料只够再站一小时。议会来登记旧军产，老工匠坐在门口，等你说把它交给谁。',
        choices: [
          { t: '交给议会登记', r: s => { s.add({fame:2,know:2}); s.flag('steam_armor_given'); return '议会的人把编号登记下来。老工匠在边上看着，没说话。'; } },
          { t: '交给林奇的旧部', r: s => { s.add({will:3,fame:1}); s.flag('steam_armor_kept'); return '几个穿旧军装的人把甲胄推走了。后来听说他们把它擦干净，收了起来。'; } },
          { t: '留在工坊，记下位置', r: s => { s.add({know:3,will:2}); s.flag('steam_armor_kept'); return '你把甲胄推回角落，用帆布盖好。'; } },
        ]
      },
    ]
  },
  londinium_after: {
    id: 'londinium_after',
    name: '伦蒂尼姆·战后',
    intensity: 3,
    year: 1098,
    month: 12,
    perspOf: (career, s) => {
      if (career === '军人') return (s && s.has('retired')) ? 'veteran' : 'serving';
      if (career === '自救军') return 'veteran';
      if (['议员','文官'].includes(career)) return 'council';
      if (career === '商人') return 'trade';
      if (career === '学者') return 'mind';
      return null;
    },
    stages: [
      {
        text: '十二月，城里的仗打完了。萨卡兹的军队往边境撤了，城头上换了自己的旗。街上的废墟还没清完，配给站门口排着长队，宵禁还没撤。',
        choices: [
          { t: '去配给站排队', r: s => { s.add({vit:-1,will:2}); return '你排了一整天，领到半袋面。回家路上，看见有人蹲在废墟边上哭。'; } },
          { t: '去废墟里找还能用的东西', r: s => { s.add({wealth:2,fars:2,vit:-1}); return '你翻了两间塌了半边的屋子。找到一只没坏的锅。'; } },
          { t: '回自己原来的住处看看', r: s => { s.add({fars:2,will:2}); return '你的房子还在，窗玻璃碎了，门被人撬开过。你把门重新钉上。'; } },
        ],
        choicesBy: {
          serving: SERVING_CHOICES,
          veteran: [
            { t: '去营房报到', r: s => { s.add({will:2,fame:1}); return '营房里空了一半的床位。登记的人看了你一眼，说：先等着。'; } },
            { t: '去酒馆听退役兵的消息', r: s => { s.add({know:2,fars:2}); return '酒馆里坐满了穿旧军装的人。没人提番号，都在说抚恤和药。'; } },
          ],
          council: [
            { t: '去议会的临时办公处看看', r: s => { s.add({know:2,fame:1}); return '办公处设在旧王室出租的房子里。走廊上堆着没归完档的卷宗。'; } },
            { t: '先去见原来的同僚', r: s => { s.add({fars:2,know:2}); return '几个老同僚还在。他们问你：这次议会不会又散吧。'; } },
          ],
        }
      },
      {
        text: '十二月八日，临时公共卫生行政官梅杰女士去世。广播里说她是矿石病急性发作；同一天，哥伦比亚赤心医疗的埃利西奥到了伦蒂尼姆。药还是不够，疗养院挤满了人。',
        choices: [
          { t: '去临时物资办公室排队', r: s => { s.add({vit:-1,will:1,know:1}); return '队伍从门口排到了街角。窗口说号已经发完了。'; } },
          { t: '去黑市问价', r: s => { s.add({wealth:-3,know:2,fars:1}); if (s.risk(0.15)) { s.add({vit:-2}); return '你买到一盒抑制剂。回来路上被人跟了一段，你把盒子塞进衣里。'; } return '黑市的价钱比上个月又翻了一倍。你还是买了。'; } },
          { t: '去疗养院帮忙', r: s => { s.add({fame:2,will:2,vit:-2}); s.expose(6); return '疗养院里连走廊都摆着床。你帮着抬了一下午人。'; } },
        ],
        choicesBy: {
          serving: SERVING_CHOICES,
          veteran: [
            { t: '把配给让给伤员', r: s => { s.add({fame:2,will:3,vit:-1}); return '你把自己那份放了回去。旁边的人看了你一眼，没说什么。'; } },
            { t: '去疗养院找老战友', r: s => { s.add({fars:2,know:1}); if (s.risk(0.1)) { s.add({vit:-2}); return '你找到了两个，还有一个的床位已经空了。'; } return '你找到了老战友。他问你外面的仗打完了没有，你说打完了。'; } },
          ],
          council: [
            { t: '去查药物的账', r: s => { s.add({know:3,fame:1}); return '账上对不上的地方很多。你把能记的记了下来。'; } },
            { t: '去见赤心医疗的人', r: s => { s.add({know:2,fars:2,fame:1}); return '埃利西奥说话很快，满口都是流程和单据。你听着，觉得他至少是真想做事。'; } },
          ],
        }
      },
      {
        text: '议会把办公地搬进了西涅塞德大堂——那是旧王室出租过的房子。王冠在演说时被人拿走了，议会正在查。通缉令上多了一个名字：铣痕。',
        choices: [
          { t: '去看通缉令', r: s => { s.add({fars:2,know:1}); return '通缉令上画得不太像。围观的人说：她以前可不是这样的。'; } },
          { t: '装作没看见', r: s => { s.add({will:1,fars:1}); return '你绕开了告示栏。城里的事，你不太想掺和。'; } },
          { t: '回家', r: s => { s.add({will:1,wealth:1}); return '你回了家。外面的风声过了很久才停。'; } },
        ],
        choicesBy: {
          serving: SERVING_CHOICES,
          veteran: [
            { t: '去议会厅外等消息', r: s => { s.add({know:2,fars:2}); return '厅外的长椅上坐着人。有人低声说：这次公决，怕是又要死一个。'; } },
            { t: '去找铣痕', r: s => { s.add({fars:3,know:2,fame:-1}); if (s.risk(0.25)) { s.add({vit:-4}); return '你按传闻走到地下工厂附近。有人在暗处用弩指着你。'; } return '你见到了她。她问你为什么来。你说不上来。'; } },
          ],
          council: [
            { t: '去旁听公决', r: s => { s.add({know:3,fame:1}); return '你站在门外听。里面的人在念一份很长的名单，念到一半停了。'; } },
            { t: '和王冠案的人谈', r: s => { s.add({know:2,fars:2,fame:-1}); return '对方说：王冠不重要，重要的是谁还认它。'; } },
          ],
        }
      },
      {
        text: '十二月二十一日，亚历山德莉娜议长在酒馆见了典范军的退役兵，答应永久保留他们的番号；同一天，她与替停工工厂请愿的工厂主马修争执，一拳打在他鼻梁上。城里开始分不清谁在替谁说话。',
        choices: [
          { t: '去酒馆听', r: s => { s.add({know:2,fars:1}); return '酒馆里挤满了穿旧军装的人。有人拍桌子，也有人一直不说话。'; } },
          { t: '去街上看看', r: s => { s.add({fars:2,will:1}); return '街口围了一圈人。你挤进去的时候，事情已经散了。'; } },
          { t: '留在家里', r: s => { s.add({will:1,wealth:1}); return '你留在家里。外面的声音一直响到天黑。'; } },
        ],
        choicesBy: {
          serving: SERVING_CHOICES,
          veteran: [
            { t: '去退役兵那边', r: s => { s.add({fame:2,will:3}); return '你站在人群里。有人问你：番号没了，我们还算什么。你答不上来。'; } },
            { t: '去议长那边', r: s => { s.add({know:3,fame:1,will:-1}); return '她坐在酒馆最里面。她说：维多利亚不能一直养着一支只会打仗的军队。'; } },
          ],
          council: [
            { t: '去议会处理争议', r: s => { s.add({know:3,fame:2}); return '会议开到半夜。结论是：先发抚恤，番号的事再议。'; } },
            { t: '去工人那边', r: s => { s.add({fars:2,know:2,fame:1}); return '工人把要求写在纸上。你看了很久，觉得每一条都不算过分。'; } },
          ],
        }
      },
      {
        text: '十二月二十六日，被指偷走王冠的黛安被判了死刑。格拉斯哥帮回到了诺伯特区。维多利亚废除了君主制，第一个新年快到了。',
        choices: [
          { t: '留下来看看', r: s => { s.add({will:3,fame:1}); return '你留了下来。城里的告示换了新写法，日子还得过。'; } },
          { t: '回乡下', r: s => { s.place='乡下'; s.add({fars:3,will:2}); return '你回了乡下。城里的事，你是从报纸上看的。'; } },
          { t: '去诺伯特区', r: s => { s.place='伦蒂尼姆'; s.add({fars:2,will:2}); return '你去了诺伯特区。街口有人在挂新的牌子。'; } },
        ],
        choicesBy: {
          serving: SERVING_CHOICES,
          veteran: [
            { t: '去给林奇和死在城里的人点一盏灯', r: s => { s.add({will:4,fame:1}); return '你把灯放在墙根。旁边已经放了几盏，有些还亮着。'; } },
            { t: '去典范军的名册上找名字', r: s => { s.add({know:3,will:2}); return '名册很长。你找到自己的名字，也找到几个不在了的。'; } },
          ],
          council: [
            { t: '去新议会旁听', r: s => { s.add({know:3,fame:1}); return '新议会的第一场会开得很短。散会的时候，没人往外跑。'; } },
            { t: '收拾东西，离开伦蒂尼姆', r: s => { s.place='乡下'; s.add({fars:3,will:2}); return '你把能带走的都带走了。出城的时候，回头看了一眼城墙。'; } },
          ],
        }
      },
    ]
  },
  londinium_1099: {
    id: 'londinium_1099',
    name: '新维多利亚·第一年',
    intensity: 2,
    year: 1099,
    month: 1,
    perspOf: (career, s) => {
      if (['军人','自救军'].includes(career)) return 'veteran';
      if (['议员','文官','商人','学者'].includes(career)) return 'council';
      return null;
    },
    stages: [
      {
        text: '维多利亚废掉君主制后的第一个新年。城里没有烟花，只有清理废墟的声音；配给站照常开门，药还是不够。',
        choices: [
          { t: '去广场看看', roles:['civilian','student','noble','infected','retired'], r: s => { s.add({fars:2,will:2}); return '广场上人不少，旗子换了新的，念名字的人念得很快。'; } },
          { t: '去工地找活', r: s => { s.add({wealth:2,vit:1}); return '工地缺人。你搬了一天石头，工钱按天结。'; } },
          { t: '留在家里', r: s => { s.add({will:1,wealth:1}); return '你留在家里。外面的声音比去年小了很多。'; } },
        ],
        choicesBy: {
          serving: SERVING_CHOICES,
          veteran: [
            { t: '去给死的人点一盏灯', r: s => { s.add({will:3,fame:1}); return '你把灯放在墙根。已经有很多盏了，有些还亮着。'; } },
            { t: '去退伍兵登记处', r: s => { s.add({know:2,wealth:1,will:-1}); return '登记处排着队。表格上问你会什么，你写了「打仗」。'; } },
          ],
          council: [
            { t: '去新议会看看', r: s => { s.add({know:3,fame:1}); return '新议会还在用临时的桌子。文件堆得比人高。'; } },
            { t: '去见公爵们的人', r: s => { s.add({wealth:2,know:2,fame:1}); return '公爵的人说话很客气。他们问你：新议会能撑多久。'; } },
          ],
        }
      },
      {
        text: '新议会开始筹备感染者登记：抚恤、工钱、税。公爵们的军队还驻在城外，每一条都要先谈。',
        choices: [
          { t: '去旁听议会', r: s => { s.add({know:3,fame:1}); return '你站在门外听。里面的人吵了很久，最后只通过了一条。'; } },
          { t: '把听到的传出去', r: s => { s.add({fame:2,know:2}); return '你抄了几份传单。有人接过去看了，也有人不肯接。'; } },
          { t: '回去做自己的事', r: s => { s.add({wealth:1,will:1}); return '你回去了。议会的事，离你很远，又好像很近。'; } },
        ],
        choicesBy: {
          serving: SERVING_CHOICES,
          veteran: [
            { t: '去问问抚恤的事', r: s => { s.add({know:2,will:2}); return '管抚恤的人说：名单还在核。你问什么时候核完，他说：等通知。'; } },
            { t: '去典范军的旧部看看', r: s => { s.add({fars:2,fame:1}); return '旧部还在。有人问你：番号的事，还有没有下文。'; } },
          ],
          council: [
            { t: '把公爵的条件记下来', r: s => { s.add({know:3,fame:1}); return '条件列了七条。每一条都写着「为维多利亚好」。'; } },
            { t: '去找感染者代表谈', r: s => { s.add({know:2,fame:2}); return '代表说话很慢。他说：登记可以，别只登记不管药。'; } },
          ],
        }
      },
      {
        text: '重建的工地上，工钱比战前低，药还是紧。工人开始问：仗打完了，我们的日子什么时候能变。',
        choices: [
          { t: '去工地干活', r: s => { s.add({vit:2,wealth:1}); return '你在工地干了一季。手上有茧，房子也长高了一层。'; } },
          { t: '去帮工人写请愿', r: s => { s.add({fame:2,know:2}); return '你写了一页纸。工人们挨个按了手印。'; } },
          { t: '去药房排队', r: s => { s.add({vit:-1,wealth:-1}); return '药房说抑制剂要等。你排了半天，只买到一点止咳药。'; } },
        ],
        choicesBy: {
          serving: SERVING_CHOICES,
          veteran: [
            { t: '去工地上带一班人', r: s => { s.add({fame:3,will:2,vit:-2}); return '你带了一班人。他们说你比工头讲道理，就是太严。'; } },
            { t: '去问药的事', r: s => { s.add({know:2,fars:2}); return '药的事绕了几道弯，最后绕回同一句话：等。'; } },
          ],
          council: [
            { t: '把工钱的事带进议会', r: s => { s.add({know:2,fame:2}); return '你提了一次。有人说：钱从哪来。'; } },
            { t: '去见赤心医疗的人', r: s => { s.add({know:3,fame:1}); return '埃利西奥还是那样，话说得快，单据摊了一桌。'; } },
          ],
        }
      },
      {
        text: '几个月过去了。伦蒂尼姆的废墟清了大半，议会还在，公爵们也在。药还是不够，但街上的铺子开了一半。',
        choices: [
          { t: '留下来，看看第二年', r: s => { s.add({will:3,fame:1}); return '你留了下来。城里的告示又换了一种写法。'; } },
          { t: '回乡下', r: s => { s.place='乡下'; s.add({fars:3,will:2}); return '你回了乡下。城里的事，你是从报纸上看的。'; } },
          { t: '把这几年的事记下来', r: s => { s.add({know:3,will:3}); return '你记了满满一本。有些名字只记得一半。'; } },
        ],
        choicesBy: {
          serving: SERVING_CHOICES,
          veteran: [
            { t: '去给死的人再点一盏灯', r: s => { s.add({will:3,fame:1}); return '灯还是放在墙根。今年的风小一点。'; } },
            { t: '去名册上找自己的名字', r: s => { s.add({know:2,will:2}); s.retiredFrom='军人'; s.leaveCareer(); s.flag('retired'); return '名册换了一本。你的名字在，旁边写着「退役」。'; } },
          ],
          council: [
            { t: '写一份这一年的事', r: s => { s.add({know:3,fame:1}); return '你写了十几页。写到梅杰女士那一节时，停了很久。'; } },
            { t: '准备下一年的议案', r: s => { s.add({know:2,fame:2,wealth:1}); return '你把议案摊在桌上。第一行写着：药。'; } },
          ],
        }
      },
    ]
  },
};

export const CAMPAIGNS_SARKAZ: Record<string, CampaignDef> = {
  sarkaz_retreat: {
    id: 'sarkaz_retreat',
    name: '萨卡兹大撤军',
    intensity: 3,
    year: 1098,
    month: 10,
    stages: [
      {
        text: '撤退令下来了。营地里有人在烧东西，也有人坐着不动。上头说：能走的都走，走不了的留下。',
        choices: [
          { t: '收拾东西，跟着撤', r: s => { s.add({ fars: 2, will: 1 }); s.flag('sr_go'); return '你把能带的都塞进包里。带不走的，堆在门口。'; } },
          { t: '留下断后', r: s => { s.add({ vit: 2, will: 3, fame: 2 }); s.flag('sr_rear'); if (s.risk(0.35)) { s.die('死在伦蒂尼姆的断后阵地上'); return '你留下了。后来的事，你没能看见。'; } return '你带了十几个人断后，最后撤出来七个。'; } },
          { t: '自己走，不跟他们', r: s => { s.add({ fars: 4, will: 1 }); s.flag('sr_alone'); return '你一个人走。队伍里没人拦你，也没人看你。'; } }
        ]
      },
      {
        text: '撤退要用「生命脊椎」——那些巨大的骸骨。伤员、老人、孩子，一个个往上抬。抬的人手不够，抬上去的位子也不够。',
        choices: [
          { t: '先把伤员抬上去', r: s => { s.add({ vit: -2, will: 3, fame: 2 }); s.flag('sr_lift'); return '你抬了二十几个。有一个在背上就没气了，你还是把他抬了上去。'; } },
          { t: '只带自己人', r: s => { s.add({ will: -2, fars: 2 }); return '你只带了自己那一队。别人的伤员在下面喊，你没回头。'; } },
          { t: '留下来照看走不了的', r: s => { s.add({ will: 4, fame: 3, vit: -3 }); s.flag('sr_stay'); if (s.risk(0.4)) { s.die('留在伦蒂尼姆，再没有离开'); return '你留下了。留下的人，大多没有后来。'; } return '你留下了，把他们挪到能挡风的地方。等你想走的时候，队伍已经远了。'; } }
        ]
      },
      {
        text: '队伍沿着河走。河面上漂着东西，河岸上的土是黑的。有人说：这片地已经浸满了血。',
        choices: [
          { t: '继续跟着走', r: s => { s.add({ will: 2, fars: 1 }); return '你跟着走。谁也没说话，只有骸骨的关节在响。'; } },
          { t: '去河边洗把脸', r: s => { s.add({ vit: -1, know: 2 }); s.expose(6); return '你蹲下去。水面上的倒影不是你想看的样子。'; } },
          { t: '回头看一眼城', r: s => { s.add({ will: 3, know: 2 }); s.flag('sr_look'); return '你回头看了一眼。城还在那儿，只是不再是你们的了。'; } }
        ]
      },
      {
        text: '河边有人在收尸，是一个年轻的萨卡兹姑娘。她把尸体一具具摆好，动作很轻。旁边的人没有说她的名字。',
        choices: [
          { t: '过去帮她', r: s => { s.add({ vit: -2, will: 3, fame: 2 }); s.flag('sr_help'); return '你帮她摆了一下午。她说了句谢谢，声音很小。'; } },
          { t: '搜一搜有没有能用的东西', r: s => { s.add({ wealth: 2, will: -3 }); s.flag('sr_loot'); return '你从几具尸体上找到了干粮和一把刀。她看着你，没有说话。'; } },
          { t: '走开', r: s => { s.add({ fars: 2, will: -1 }); return '你走开了。风把味道一直送到很远。'; } }
        ]
      },
      {
        text: '天快亮的时候，队伍停在一片空地上。有人说要往西走，有人说散了吧。你手里还攥着出发时带的东西。',
        choices: [
          { t: '跟着队伍往西', r: s => { s.flag('sr_west'); s.add({ fars: 3, will: 2 }); return '你跟着往西走。走出很远，才有人开始说话。'; } },
          { t: '留下来，换个名字', r: s => { s.place = '乡下'; s.add({ fars: 4, will: 1 }); s.flag('sr_rename'); return '你留下了。名字换了，过去的事也就不提了。'; } },
          { t: '回伦蒂尼姆', r: s => { s.place = '伦蒂尼姆'; s.leaveCareer(); s.setCareer('流民', 0); s.add({ vit: -2, will: 3, fame: 1 }); s.flag('sr_back'); return '你往回走。城门口查得很严，你把旧徽记留在城外。'; } }
        ]
      }
    ]
  }
};
