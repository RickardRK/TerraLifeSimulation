/* 战役阶段的「视角专属追加选项」。
   不改原选项，只按职业视角在末尾加一条：读起来像是只有这行人才想得到的那一步。 */
import type { Perspective } from '../career/perspective';

type Extra = { t: string; r: (s: any) => string };

export const STAGE_EXTRAS: Record<string, Record<number, Partial<Record<Perspective, Extra>>>> = {
  /* ───────── 切尔诺伯格（整合运动视角） ───────── */
  chernobog: {
    1: {
      combat: { t: '按老规矩布火力点', r: s => { s.add({ fars: 2, vit: 1 }); return '你把两个火力点摆在岔口两侧。上次这么摆，活下来的人多三个。'; } },
      labor: { t: '带人先摸黑去把水管关了', r: s => { s.add({ know: 2, fars: 1 }); s.flag('cg_water'); return '你知道那片区的总阀在哪。关掉之后，至少不会淹到地下室。'; } }
    },
    2: {
      combat: { t: '把队伍按班拆开', r: s => { s.add({ fars: 2, will: 2 }); return '一个班跟一个班，谁也别落单。'; } },
      labor: { t: '去找还能用的车', r: s => { s.add({ know: 2, wealth: 1 }); return '你在车场找到两台还能动的。钥匙在值班室的抽屉里。'; } }
    },
    3: {
      combat: { t: '先把自己的那份让出去', r: s => { s.add({ will: 3, vit: -1, fame: 2 }); return '你把自己的半份分了。没人说什么，但队伍没散。'; } },
      margin: { t: '去街上找还能吃的东西', r: s => { s.add({ fars: 3, vit: 1 }); if (s.risk(0.15)) { s.add({ vit: -2 }); return '你翻了三家店，被流弹擦了一下。'; } return '你翻了两家空店，在第三家的地窖里找到半袋面粉。'; } }
    },
    4: {
      combat: { t: '带人贴墙压上去', r: s => { s.add({ vit: -2, fars: 3, fame: 2 }); return '贴着墙走，履带看不见。'; } },
      mind: { t: '去听那喊你名字的人是谁', r: s => { s.add({ know: 3, will: -1 }); s.flag('cg_voice'); return '你听出来了。是以前同一个队的人。'; } }
    },
    5: {
      labor: { t: '带人往地基层的检修口', r: s => { s.add({ fars: 3, vit: 1 }); s.flag('cg_base'); return '检修口只有一个人宽，但通向地基层。你干过这个，知道位置。'; } },
      combat: { t: '把能动的车都发动起来', r: s => { s.add({ fars: 2, will: 2 }); return '车灯照出去的时候，街上的人跟着光走。'; } }
    },
    6: {
      combat: { t: '把人数报给还能听见的人', r: s => { s.add({ know: 2, will: 2 }); return '你把剩下的名字一个个念出来。念完，没人再问守什么。'; } },
      mind: { t: '写下来，哪怕没人看', r: s => { s.add({ will: 3, know: 2 }); s.flag('cg_record'); return '你写在纸片上，塞进衣服里。'; } }
    },
    7: {
      combat: { t: '带人先过，回头接应', r: s => { s.add({ vit: -2, fame: 3, will: 2 }); return '你先过去，把后面的人一批批带过来。'; } },
      margin: { t: '自己先穿过去', r: s => { s.add({ fars: 3, will: -1 }); return '你贴着墙过去了。回头看，封锁线上已经没人。'; } }
    },
    8: {
      combat: { t: '把队伍重新编一下', r: s => { s.add({ will: 3, fame: 2 }); return '你把人按还能走的、走不动的、不愿意走的，分了三拨。'; } },
      labor: { t: '先找水，再找路', r: s => { s.add({ vit: 2, know: 1 }); return '你在空地边上找到一口井。井水有味道，但能喝。'; } }
    }
  },

  /* ───────── 切尔诺伯格（平民视角） ───────── */
  chernobog_civil: {
    1: {
      labor: { t: '去关掉楼里的总闸', r: s => { s.add({ know: 2, fars: 1 }); return '你摸黑把电和煤气的总闸关了。这栋楼后来没起火。'; } },
      trade: { t: '先把铺子里的货搬出来', r: s => { s.add({ wealth: 2, vit: -1 }); return '你搬了两箱。第三箱太重，你放弃了。'; } }
    },
    2: {
      combat: { t: '去看军队的队形', r: s => { s.add({ fars: 2, know: 2 }); return '你看了一眼弩箭的方向，判断他们不会放箭——只是不让过。'; } },
      margin: { t: '从巷子底下绕', r: s => { s.add({ fars: 3, vit: -1 }); if (s.risk(0.15)) { s.add({ vit: -2 }); return '你在巷子里摔了一跤，膝盖磕破了。'; } return '你从排水沟边上的窄道绕了过去。'; } }
    },
    3: {
      labor: { t: '去问收治区的人', r: s => { s.add({ know: 3, fame: 1 }); return '收治区的人说今早送来一个孩子，手里攥着铁皮盒子。'; } },
      mind: { t: '把楼道里的人名记下来', r: s => { s.add({ know: 2, will: 2 }); s.flag('cc_names'); return '你记了十几个名字。后来这份名单有用。'; } }
    },
    4: {
      labor: { t: '带人从地下管网走', r: s => { s.add({ fars: 3, vit: 1 }); s.flag('cc_pipe'); return '你知道管网的方向，也知道哪里塌了。'; } },
      combat: { t: '带人抢在落石前清出通道', r: s => { s.add({ vit: -2, fame: 2 }); return '你把堵住楼道的东西搬开。手在抖，但通道通了。'; } }
    },
    5: {
      trade: { t: '拿钱去换水', r: s => { s.add({ wealth: -2, vit: 2 }); return '你用钱换了两瓶水。换水的人没抬价，这很难得。'; } },
      margin: { t: '去河边自己挑', r: s => { s.add({ vit: -1, fars: 2 }); s.expose(4); return '河边的水不干净。你挑回来半桶。'; } }
    },
    6: {
      mind: { t: '把这一段写下来', r: s => { s.add({ know: 3, will: 2 }); s.flag('cc_wrote'); return '你写了几页。写完才发现，纸上有灰。'; } },
      trade: { t: '报一个能换到活路的职业', r: s => { s.add({ wealth: 2, will: -1 }); return '你报了一个体面的说法。登记的人看了你一眼，写了上去。'; } }
    }
  },

  /* ───────── 远北·矿工 ───────── */
  miner_camp: {
    1: {
      labor: { t: '把矿灯都点上', r: s => { s.add({ will: 3, fame: 1 }); return '你把矿灯一盏盏点上。队伍长，灯看得见。'; } },
      combat: { t: '先安排人守夜', r: s => { s.add({ fars: 2, vit: 1 }); return '你把人分成三班。夜里没出事。'; } }
    },
    3: {
      labor: { t: '教他们用矿灯打信号', r: s => { s.add({ know: 2, will: 2 }); return '矿灯闪三下是退，闪两下是来。老矿工都懂。'; } }
    }
  },

  /* ───────── 圣骏堡·皇宫 ───────── */
  blade_camp: {
    1: {
      combat: { t: '把皇宫的门一道道关上', r: s => { s.add({ will: 3, vit: -1 }); return '你把能关的门都关了。门挡不住它，但能拖一点时间。'; } },
      mind: { t: '先去找皇帝在哪', r: s => { s.add({ know: 2, fars: 2 }); return '你问了三个近侍，才问出皇帝的位置。'; } }
    },
    3: {
      combat: { t: '把还站着的同僚编成一队', r: s => { s.add({ will: 3, fame: 2 }); return '你把散在殿里的人收拢起来。还有人愿意听命令。'; } }
    }
  },

  /* ───────── 卡托加（工人视角） ───────── */
  katorga: {
    1: {
      labor: { t: '先去看厂里的告示', r: s => { s.add({ know: 2, fars: 1 }); s.flag('kt_notice'); return '告示上写着停工的补偿办法，字很小。你抄了一份。'; } },
      margin: { t: '跟着人群走，不站前面', r: s => { s.add({ fars: 2, will: 1 }); return '你走在中间。前面的人在喊，你在数墙角。'; } }
    },
    2: {
      labor: { t: '说自己是替班来的', r: s => { s.add({ fars: 3, will: 1 }); if (s.risk(0.2)) { s.add({ fame: -2 }); return '他们查了排班表。表上没有你的名字。'; } return '他们翻了排班表，挥手让你走。'; } },
      mind: { t: '把问话的顺序记下来', r: s => { s.add({ know: 3, will: 1 }); return '你记住他们先问名字、再问名单、最后问谁喊的第一句。'; } }
    },
    3: {
      labor: { t: '带路去看连接处', r: s => { s.add({ fars: 3, vit: 1 }); s.flag('kt_link'); return '连接处在哪个位置，你比来拆的人清楚。'; } },
      combat: { t: '先把老人孩子送过去', r: s => { s.add({ will: 3, fame: 2, vit: -2 }); return '你把人一批批往墙那边送。'; } }
    },
    4: {
      labor: { t: '找能垫脚的东西', r: s => { s.add({ know: 2, vit: 1, fame: 1 }); return '你搬来几块板子垫在雕像上。后面的人好爬了些。'; } },
      combat: { t: '在墙头接人', r: s => { s.add({ vit: -3, fame: 3, will: 2 }); if (s.risk(0.25)) { s.add({ vit: -4 }); return '你在墙头接了十几个人，最后自己滑了下去。'; } return '你在墙头接人，接到手腕发麻。'; } }
    },
    5: {
      labor: { t: '回去看看厂子还在不在', r: s => { s.add({ know: 2, will: 2 }); return '厂子的门开着，里面空了。'; } },
      mind: { t: '把这一夜写下来', r: s => { s.add({ know: 3, will: 2 }); s.flag('kt_record'); return '你写了两页。写完，天已经亮了。'; } }
    }
  },

  /* ───────── 泽尔格勒（军人视角） ───────── */
  zerograd: {
    1: {
      combat: { t: '先看撤离路线', r: s => { s.add({ fars: 2, know: 1 }); s.flag('zg_route'); return '你把三条能撤的路记在脑子里。'; } },
      mind: { t: '问一句这城住着多少人', r: s => { s.add({ know: 2, will: 1 }); return '回答说：登记在册的十一万。你看着空街，没再问。'; } }
    },
    2: {
      combat: { t: '先去石墙看地形', r: s => { s.add({ fars: 3, vit: 1 }); return '你把石墙的高度、门的位置都看了一遍。'; } },
      labor: { t: '去问工兵那墙是怎么砌的', r: s => { s.add({ know: 3 }); return '工兵说：从外面砌的，里面的人砌不了。'; } }
    },
    3: {
      combat: { t: '把拦人的命令拖一拖', r: s => { s.add({ will: 3, fame: 2 }); if (s.risk(0.2)) { s.add({ fame: -2 }); return '你拖得太久，被上面记了一笔。'; } return '你说还在确认身份。等确认完，队伍已经过去了。'; } },
      mind: { t: '看清她的样子', r: s => { s.add({ know: 2, will: 1 }); return '她走得不快，像在数人。'; } }
    },
    4: {
      combat: { t: '带人先占掩体', r: s => { s.add({ vit: -1, fars: 2, fame: 2 }); return '你先占了街角的掩体。后面撤下来的人有地方躲。'; } },
      labor: { t: '带人把平民往地窖送', r: s => { s.add({ will: 3, fame: 2 }); return '你把几十个人塞进地窖，关上铁门。'; } }
    },
    5: {
      mind: { t: '把病历本上的数字记住', r: s => { s.add({ know: 3, will: 2 }); s.flag('zg_numbers'); return '你记了几页数字。后来这些数字比报告管用。'; } },
      combat: { t: '替她把门挡住', r: s => { s.add({ vit: -2, fame: 3, will: 2 }); return '你站在门口。来的人看了你一眼，走了。'; } }
    },
    6: {
      combat: { t: '先下去看里面有什么', r: s => { s.add({ vit: -3, fame: 2, will: 3 }); s.expose(8); if (s.risk(0.2)) { s.add({ vit: -3 }); return '你下去看了。上来的时候咳得很厉害。'; } return '你看见了。上来之后，你一句话也没说。'; } },
      labor: { t: '去问那门是怎么锁的', r: s => { s.add({ know: 2, fars: 2 }); return '锁在外面，钥匙在带队的口袋里。'; } }
    },
    7: {
      mind: { t: '把报告写成两份', r: s => { s.add({ know: 3, will: 2 }); s.flag('zg_two'); return '一份交上去，一份自己留着。'; } },
      combat: { t: '把名单核一遍', r: s => { s.add({ know: 2, will: 2 }); return '你核到一半，把笔放下了。'; } }
    }
  },

  /* ───────── 伦蒂尼姆·决战 ───────── */
  londinium_final: {
    1: {
      labor: { t: '去问工人地下结构怎么走', r: s => { s.add({ know: 3, fars: 1 }); return '工人画了张草图，标出三处塌方。'; } },
      mind: { t: '把地下的人数列一下', r: s => { s.add({ know: 2, will: 1 }); return '你数到两千就不数了。'; } }
    },
    2: {
      combat: { t: '先设警戒线再救人', r: s => { s.add({ fars: 3, vit: -1 }); return '你先让人守住两个口，再进去救。'; } },
      labor: { t: '找撬棍和千斤顶', r: s => { s.add({ vit: 2, know: 1 }); return '你从工地上找来两根撬棍。有了这个，压住的人能出来。'; } }
    },
    3: {
      combat: { t: '把两翼的墙炸开', r: s => { s.add({ fars: 3, vit: -2, fame: 2 }); if (s.risk(0.25)) { s.add({ vit: -3 }); return '墙塌得比算的多，你被埋了半截。'; } return '墙一开，锤砧的钳口就合不上了。'; } },
      mind: { t: '算他们的补给还能撑几天', r: s => { s.add({ know: 3, will: 2 }); return '你算出来：三天。后来确实是三天。'; } }
    },
    4: {
      trade: { t: '去把仓库的粮交出来', r: s => { s.add({ wealth: -2, fame: 3, will: 2 }); return '你把仓里的粮食交了。公爵的人记了你的名字。'; } },
      labor: { t: '带援军走最近的巷子', r: s => { s.add({ fars: 3, vit: -1 }); return '你带的是条近路，也是条窄路。'; } }
    },
    5: {
      mind: { t: '把这几天的死者名字收齐', r: s => { s.add({ will: 3, know: 3 }); s.flag('lf_roll'); return '你收了两百多个名字。有的只有姓。'; } },
      trade: { t: '重新把铺子开起来', r: s => { s.add({ wealth: 3, will: 1 }); return '你开了门。第一个进来的人什么也没买，只是站着。'; } }
    }
  },

  /* ───────── 伦蒂尼姆·王庭 ───────── */
  sarkaz_court: {
    1: {
      combat: { t: '先打他们的旗手', r: s => { s.add({ fars: 3, vit: -2, fame: 3 }); if (s.risk(0.2)) { s.add({ vit: -3 }); return '旗手倒了，但你也中了一下。'; } return '旗一倒，王庭的队形乱了一瞬。'; } },
      mind: { t: '辨他们的旗号', r: s => { s.add({ know: 3, will: 1 }); return '你认出两面旗：一面是王庭的，一面是雇佣兵的。'; } }
    },
    2: {
      labor: { t: '带人去撬战舰的舱门', r: s => { s.add({ vit: -2, fame: 2 }); return '舱门变形了。你们用撬棍撬开一条缝。'; } },
      combat: { t: '先打坠落点周围', r: s => { s.add({ vit: -2, fars: 2, fame: 2 }); return '先把周围清了，再救人。'; } }
    },
    3: {
      combat: { t: '往缺口扔火油', r: s => { s.add({ fars: 2, vit: -2, fame: 3 }); if (s.risk(0.25)) { s.add({ vit: -4 }); return '火反扑过来，你被燎了半张脸。'; } return '火把潮水烧出一道缝。'; } },
      margin: { t: '从后墙翻出去搬人', r: s => { s.add({ fars: 3, will: 2 }); return '你翻出去，把还活着的人一个个拖到墙后。'; } }
    },
    4: {
      combat: { t: '跟罗德岛的人对一下位置', r: s => { s.add({ fars: 2, know: 2, fame: 2 }); return '你们对了一遍位置，约好谁先动。'; } },
      mind: { t: '把城里的地图给他们', r: s => { s.add({ know: 3, fame: 2 }); s.flag('sc_map'); return '你把记在脑子里的巷子画了出来。'; } }
    },
    5: {
      combat: { t: '跟着撤军看他们的队形', r: s => { s.add({ know: 3, fars: 2 }); return '撤得整齐，说明还有下一场。'; } },
      trade: { t: '趁乱把粮价压下来', r: s => { s.add({ wealth: 3, fame: -1 }); return '你把囤粮的价压了下去。有人骂你，也有人谢你。'; } }
    }
  },

  /* ───────── 小丘郡 ───────── */
  small_hill: {
    1: {
      labor: { t: '去看名单上有没有熟人', r: s => { s.add({ know: 2, will: 2 }); if (s.chance(0.3)) { s.flag('sh_friend'); return '名单上有一个名字你认得。'; } return '名单上没有你认得的人。'; } },
      trade: { t: '把店门关严，货藏起来', r: s => { s.add({ wealth: 2, will: 1 }); return '你把货藏进地窖，门上挂了锁。'; } }
    },
    2: {
      combat: { t: '去街口数他们的人', r: s => { s.add({ fars: 3, know: 1 }); return '你数了：两门炮，一个排。'; } },
      mind: { t: '把听到的日子记下来', r: s => { s.add({ know: 2, will: 2 }); return '你记了日期。后来这张纸成了证据。'; } }
    },
    3: {
      labor: { t: '带人往旧仓库的夹层', r: s => { s.add({ fars: 3, vit: 1 }); return '旧仓库有个夹层，你知道怎么进。'; } },
      combat: { t: '去把塌口的人扒出来', r: s => { s.add({ vit: -3, fame: 3, will: 2 }); if (s.risk(0.2)) { s.add({ vit: -3 }); return '你扒出两个人，第三下被埋了半身。'; } return '你扒出三个人。'; } }
    },
    4: {
      mind: { t: '把伤亡一笔笔记下来', r: s => { s.add({ know: 3, will: 3 }); s.flag('sh_record'); return '你记了三十几户。'; } },
      labor: { t: '带人先修能住的房子', r: s => { s.add({ vit: 2, fame: 2 }); return '你们先修了两间。有屋顶，就有人回来住。'; } }
    }
  }
};
