import type { CampaignDef } from '../../../campaigns/types';

export const CAMPAIGNS_FORWARD: Record<string, CampaignDef> = {
  forward: {
    id: 'forward',
    name: '时间啊，向前！',
    intensity: 3,
    year: 1102,
    month: 3,
    perspOf: (career: string, s?: any) => career === '学生' ? (!s || s.has('student_movement') || s.has('student_council') || s.has('student_organizer') || s.has('student_arrested') ? 'student' : null) : career === '整合运动' ? 'reunion' : career === '图林追随者' ? 'tulin' : (s && s.estate === '贵族') ? 'noble' : career === '军人' ? 'army' : null,
    stages: [
      {
        text: '二月末，圣骏堡的冬天还没结束。巴别尔大街的老剧院外，学生谢尔戈被特辖局逼上露台，随后坠下；他的罢工报纸成了罪证。卡托加区的工人继续停工，第五仓库的物资被工会悄悄转移。城里同时传来贵族府邸被查、特辖局挨家抓人的消息。',
        choices: [
          { t: '去卡托加，看看还能不能帮上忙', r: s => { s.flag('fw_katorga'); s.add({ will: 2, fame: 1 }); return '你走到卡托加。墙上的字还没干，门口已经有人在排队领东西。'; } },
          { t: '去第五仓库附近接应', r: s => { s.flag('fw_warehouse'); s.add({ fars: 2, vit: -1 }); return '仓库外面躺着一排空箱子。有人从后墙翻出来，把一卷名单塞进你手里。'; } },
          { t: '先送家里人出城', r: s => { s.flag('fw_family_out'); s.add({ fars: 3, will: 2 }); return '你把家里人送到城外的亲戚家，自己又回了城。城门口已经多了两道岗。'; } }
        ]
      },
      {
        text: '上个月的事还没有过去。谢尔戈的死让各工会联合罢工；学生联合大会在铁河区秘密开会，特辖局追查卡特琳娜名单上的线人。罗德岛已经安排了一批感染者从卡托加出口出城；城外又传来消息：整合运动的残部和第一集团军达成了协议，正往圣骏堡开来。',
        choices: [
          { t: '帮工人把剩下的东西藏起来', r: s => { s.flag('fw_hide'); s.add({ fame: 2, fars: 2 }); return '你把箱子和名单分开藏。第二天来搜的人只找到几只空袋。'; } },
          { t: '跟罗德岛的人去安排出城', r: s => { s.flag('fw_rhodes_route'); s.add({ know: 2, will: 2 }); return '你跟着走了两趟水渠。路上的人很多，但没有人大声说话。'; } },
          { t: '去城墙上看联合军到哪了', r: s => { s.flag('fw_wall_watch'); s.add({ fars: 3, know: 1 }); return '你看见远处有一条很长的队伍。旗子不多，但走得很稳。'; } }
        ]
      },
      {
        text: '联合军到了城外。整合运动从东侧城门入城，第一集团军随后从南侧压住城防；特辖局在铁河区和第五仓库设卡，贵族们开始烧信件、转移财产，工厂停了，面包房门口排到街角。',
        choices: [
          { t: '给进城的人带路', r: s => { s.flag('fw_guide'); s.add({ fame: 3, will: 2 }); return '你带着一支小队穿过两条巷子。他们记住了你的门牌号，说以后会还。'; } },
          { t: '去救被压在街垒下面的人', r: s => { s.flag('fw_rescue'); s.add({ vit: -3, fame: 3, will: 2 }); return '你搬开石块，拖出两个人。第三个只听见声音，没能拖出来。'; } },
          { t: '留在地窖里等外面安静', r: s => { s.flag('fw_shelter'); s.add({ will: 2, fars: 1 }); return '地窖里挤了上百人。有人数数，数到一半，外面忽然更响了。'; } }
        ]
      },
      {
        text: '第一集团军突然调转方向，对刚进城的整合运动动手。协议成了一张废纸；第五集团军和罗德岛在街口顶住，圣骏堡变成一场巷战。学生把谢尔戈的名字印上新的传单，贵族府邸门口挤满讨说法的人。',
        choices: [
          { t: '护着平民往地下走', r: s => { s.flag('fw_protect'); s.add({ fame: 3, will: 3, vit: -2 }); return '你把一群人领进旧仓库。门关上以后，外面的脚步来来回回走了很久。'; } },
          { t: '跟整合运动一起往城外撤', r: s => { s.flag('fw_withdraw'); s.add({ fars: 3, will: 2 }); return '你跟着橙色袖标往西走。走到城门时，身后已经烧红了半边天。'; } },
          { t: '去找第五集团军的人', r: s => { s.flag('fw_fifth'); s.add({ know: 3, fars: 2 }); return '第五集团军的人在街口架起防线。他们没问你属于哪一边，只让你把伤员往里送。'; } }
        ]
      },
      {
        text: '皇宫区起火。费奥多尔、圣愚纳斯塔霞、塔露拉和米拉娜的消息混在一起，没人说得清哪一条是真的；旧贵族的旗和旧帝国的旗一起在火里落了下来。',
        choices: [
          { t: '去皇宫外救人', r: s => { s.flag('fw_palace_rescue'); s.add({ vit: -3, fame: 4, will: 3 }); if (s.risk(0.3)) { s.add({ vit: -5 }); return '你冲进火场，背出一个人，又被落下的梁挡住。后来是别人把你拖出来的。'; } return '你从宫墙外拖出三个人。天亮时，你已经不记得他们的脸。'; } },
          { t: '躲进地下室，等火过去', roles:['civilian','student','noble','infected','retired'], r: s => { s.flag('fw_hide_fire'); s.add({ vit: -1, will: 2 }); return '你在地下室坐到天亮。外面安静下来以后，门缝里都是灰。'; } },
          { t: '去广场，看最后是谁在管事', r: s => { s.flag('fw_square'); s.add({ fars: 3, know: 2 }); return '广场上换了三拨人。最后一拨没有旗，也没有口号，只是开始搬尸体。'; } }
        ]
      },
      {
        text: '天亮，大火熄灭。乌萨斯的帝国时代结束，新政府还没有名字；学生准备复课，贵族府邸门口有人在挨个念名字：有人被带走，有人交出了庄园契书；工人开始清理街道。',
        choices: [
          { t: '留在城里，参与重建', r: s => { s.flag('fw_rebuild'); s.add({ fame: 2, will: 2, wealth: -1 }); return '你留下来搬石头。第一天结束时，街角清出了一条能走人的路。'; } },
          { t: '离开圣骏堡，去别处生活', r: s => { s.place = '乡下'; s.flag('fw_leave'); s.add({ fars: 3, will: 2 }); return '你出了城。回头看时，城墙上的旗已经没有了。'; } },
          { t: '去找失散的同伴', r: s => { s.flag('fw_find'); s.add({ fars: 3, fame: 1, will: 2 }); return '你沿着伤员被送走的方向一路问。有人说见过，有人说没有。'; } }
        ]
      }
    ]
  }
};

const FORWARD_PERSPECTIVE_CHOICES: Array<{ reunion: any[]; tulin: any[]; army: any[] }> = [
  {
    reunion: [
      { t: '去卡托加找九留下的记号', r: s => { s.flag('fw_reunion_mark'); s.add({ fars: 2, know: 1, will: 2 }); return '你只在墙根找到一截白色花枝，墙快塌了。'; } },
      { t: '跟雷德的人去接应仓库', r: s => { s.flag('fw_reunion_rede'); s.add({ fame: 2, will: 2, vit: -1 }); return '雷德的人从后墙翻进去。你留在外面接应，把出来的人一个个带走。'; } }
    ],
    tulin: [
      { t: '按约定的记号找米拉娜', r: s => { s.flag('fw_tulin_milana'); s.add({ know: 2, fame: 2 }); return '记号留在旧书摊的桌脚。你顺着找到米拉娜时，她正在把一叠名单分成三份。'; } },
      { t: '把卡德尔的人带进卡托加出口', r: s => { s.flag('fw_tulin_kadel'); s.add({ fars: 3, will: 2 }); return '你带着他们从水渠进城。卡德尔走在最后，把水面上的脚印一处处抹掉。'; } }
    ],
    army: [
      { t: '按城防军和卫戍军团的命令封锁仓库', r: s => { s.flag('fw_army_block'); s.add({ fame: 2, will: 1 }); return '你带人封了路口。仓库里面的人没有出来，外面的人也没有进去。'; } },
      { t: '把调令拿去给第五集团军看', r: s => { s.flag('fw_army_fifth'); s.add({ know: 3, fars: 2 }); return '第五集团军的军官看完调令，只问了一句：这命令是谁签的。'; } }
    ]
  },
  {
    reunion: [
      { t: '去卡托加出口接应九和西尔卡', r: s => { s.flag('fw_reunion_evac'); s.add({ fame: 3, will: 3, vit: -1 }); return '你在水渠口等到天亮。九走在最前面，肩上还背着一个走不动的人。'; } },
      { t: '帮塔露拉把话带进城里', r: s => { s.flag('fw_reunion_talulah'); s.add({ fars: 3, will: 2 }); return '你把话传给三处联络点。最后一处的人听完，把橙色袖标翻到里面。'; } }
    ],
    tulin: [
      { t: '帮罗德岛安排感染者出城', r: s => { s.flag('fw_tulin_rhodes'); s.add({ fame: 2, will: 3, vit: -1 }); return '你跟着医疗队走了一趟水渠。有人走不动，你就把他背到下一个出口。'; } },
      { t: '去查第一集团军的调动', r: s => { s.flag('fw_tulin_watch'); s.add({ know: 3, fars: 2 }); return '你在城墙下看了很久。第一集团军的旗号换了两次，第二回换得很快。'; } }
    ],
    army: [
      { t: '跟城防军去接应联合军', r: s => { s.flag('fw_army_joint'); s.add({ fame: 2, will: 2 }); return '你站在欢迎队伍里。来的队伍没有旗，只有很多人。'; } },
      { t: '拒绝向罢工工人动手', r: s => { s.flag('fw_army_refuse'); s.add({ will: 3, fame: -1 }); return '你把武器放低。带队的军官看了你一眼，没有当场追究。'; } }
    ]
  },
  {
    reunion: [
      { t: '给进城的整合运动带路', r: s => { s.flag('fw_reunion_guide'); s.add({ fame: 3, will: 2, know: 1 }); return '你带着他们穿过两条巷子。走到第三个路口时，前面已经有人把路障推开了。'; } },
      { t: '守住外城的撤退口', r: s => { s.flag('fw_reunion_hold'); s.add({ vit: -3, will: 3, fame: 2 }); return '你守在撤退口，把一批批人送出去。最后一批人过去时，天已经黑了。'; } }
    ],
    tulin: [
      { t: '给联合军带路，避开特辖局的卡', r: s => { s.flag('fw_tulin_guide'); s.add({ fars: 3, know: 2 }); return '你带着队伍绕开三个卡口。有人问你为什么认得这些路，你说以前送过信。'; } },
      { t: '在街口把伤员分出去', r: s => { s.flag('fw_tulin_triage'); s.add({ know: 2, fame: 2, will: 2 }); return '你把伤员分成两列：能走的往西，不能走的往地下室。没有人争。'; } }
    ],
    army: [
      { t: '按协议压住外城城防', r: s => { s.flag('fw_army_hold'); s.add({ fame: 2, will: 2, vit: -1 }); return '你按命令守住城防。第一集团军的旗就在不远处，和你同一边。'; } },
      { t: '去第五集团军的联络点', r: s => { s.flag('fw_army_liaison'); s.add({ know: 3, fars: 2 }); return '第五集团军的人没有多说，只给了你一张新的通行口令。'; } }
    ]
  },
  {
    reunion: [
      { t: '护着伤员往城外撤', r: s => { s.flag('fw_reunion_wounded'); s.add({ vit: -3, fame: 3, will: 2 }); return '你背着人往西走。身后的街口不断传来响声，谁也没有回头。'; } },
      { t: '接应被第一集团军切断的人', r: s => { s.flag('fw_reunion_cut'); s.add({ fars: 3, will: 3, fame: 2 }); return '你从侧巷摸回去，找到十几个人。带他们出来时，第一集团军的岗哨已经换了方向。'; } }
    ],
    tulin: [
      { t: '把图林的旧部带出巷战', r: s => { s.flag('fw_tulin_old'); s.add({ fame: 3, will: 3, vit: -2 }); return '你带着他们从屋顶走。最后一个人跳下来时，巷子两头都有人。'; } },
      { t: '去找米拉娜', r: s => { s.flag('fw_tulin_find_milana'); s.add({ fars: 3, know: 2 }); return '你在临时救护所找到米拉娜。她看见你，只问了一句：还有多少人没出来。'; } }
    ],
    army: [
      { t: '拒绝向整合运动动手', r: s => { s.flag('fw_army_standdown'); s.add({ will: 4, fame: -1 }); return '你把命令压下去。旁边的伍长看了你一眼，也把武器放低了。'; } },
      { t: '跟第五集团军一起反制第一集团军', r: s => { s.flag('fw_army_fifth2'); s.add({ fame: 3, will: 3, vit: -2 }); return '你跟着第五集团军的人调转方向。第一集团军的阵线没撑多久就散了。'; } }
    ]
  },
  {
    reunion: [
      { t: '去皇宫外找米拉娜和塔露拉', r: s => { s.flag('fw_reunion_palace'); s.add({ fars: 3, will: 2, fame: 1 }); return '你在宫墙外看见两个白发的身影。一个往里走，另一个在阶前停下。'; } },
      { t: '守住退路，让里面的人能出来', r: s => { s.flag('fw_reunion_exit'); s.add({ vit: -2, fame: 3, will: 3 }); return '你守住宫墙外的小门。出来的人一批接一批，你只认得其中的几张脸。'; } }
    ],
    tulin: [
      { t: '去皇宫附近找米拉娜', r: s => { s.flag('fw_tulin_palace'); s.add({ fars: 3, will: 2 }); return '你沿着伤员指的方向走。皇宫那边火烧得很高，米拉娜的名字被很多人同时提起。'; } },
      { t: '把最后一批伤员撤下去', r: s => { s.flag('fw_tulin_last'); s.add({ vit: -3, will: 3, fame: 2 }); return '你把最后一批人送进地下室。门关上时，外面的火光照亮了整条街。'; } }
    ],
    army: [
      { t: '守住皇宫外围，不再听城防军和卫戍军团的命令', r: s => { s.flag('fw_army_palace_hold'); s.add({ vit: -3, will: 3, fame: 2 }); return '你守在外围，没有再往前。第一集团军的传令兵来了三次，你都没有动。'; } },
      { t: '把武器交给第五集团军，去救火', r: s => { s.flag('fw_army_fire'); s.add({ will: 4, fame: 2, vit: -2 }); return '你把武器放在地上，跟第五集团军的人一起去抬水。'; } }
    ]
  },
  {
    reunion: [
      { t: '带剩下的人离开圣骏堡', r: s => { s.flag('fw_reunion_leave'); s.add({ fars: 3, will: 2, fame: 1 }); return '你带着人从西边的卡托加出口出城。走到城外，才有人开始问以后去哪。'; } },
      { t: '留在城里，把名字记下来', r: s => { s.flag('fw_reunion_names'); s.add({ know: 3, will: 2, fame: 2 }); return '你留在城里，把能记住的名字写下来。写了三天，纸不够了。'; } }
    ],
    tulin: [
      { t: '带剩下的人离开', r: s => { s.flag('fw_tulin_leave_city'); s.add({ fars: 3, will: 3, vit: -1 }); return '你带着人从卡托加出口出城。有人回头看了一眼，你没有。'; } },
      { t: '留在城里，把图林的名字写下来', r: s => { s.flag('fw_tulin_names'); s.add({ know: 4, will: 2, fame: 1 }); return '你不仅仅写了她的名字。又写满了半本。写到最后，手已经不听使唤了。'; } }
    ],
    army: [
      { t: '去新军登记，换一个番号', roles:['soldier'], r: s => { s.flag('fw_army_new'); s.add({ fame: 2, will: 2, wealth: 1 }); return '登记的人收了你的旧证件，发了一张新的。你看了很久才收起来。'; } },
      { t: '脱下军装，离开圣骏堡', roles:['soldier'], r: s => { s.flag('fw_army_leave'); s.place = '乡下'; s.add({ fars: 3, will: 2 }); return '你把军装叠好，放进柜子最底层。窗外的城还在响。'; } }
    ]
  }
];

const FORWARD_STUDENT_CHOICES: any[][] = [
  [
    { t: '去巴别尔大街老剧院找谢尔戈', r: s => { s.flag('fw_student_theatre'); s.add({ fame: 2, will: 2, fars: 1 }); return '你赶到老剧院时，谢尔戈已经在露台上。你看见他把报纸撒向人群。'; } },
    { t: '把刚印好的报纸藏进书箱', roles:['student'], r: s => { s.flag('fw_student_papers'); s.add({ know: 2, fars: 2 }); return '你把报纸一叠叠压进书箱。特辖局来查时，只翻到几本旧课本。'; } }
  ],
  [
    { t: '去铁河区参加学生联合大会', roles:['student'], r: s => { s.flag('fw_student_meeting'); s.add({ know: 3, fame: 2 }); return '会场在一间废弃的印刷所里。有人在墙上写下谢尔戈的名字，然后所有人站起来。'; } },
    { t: '给奥尔佳送一封信', r: s => { s.flag('fw_student_olga'); s.add({ fame: 2, will: 2 }); return '你把信送到奥尔佳手里。她看完之后，把信纸折得很小很小。'; } }
  ],
  [
    { t: '给进城的联合军带路，避开特辖局', r: s => { s.flag('fw_student_guide'); s.add({ fars: 3, know: 2, fame: 1 }); return '你带着他们穿过学校后面的小巷。有人认得你，但没有喊出你的名字。'; } },
    { t: '把谢尔戈的报纸继续传下去', roles:['student'], r: s => { s.flag('fw_student_leaflet'); s.add({ fame: 3, will: 3 }); return '你把报纸塞进每一扇能塞进去的门缝。第二天，街上有人开始念上面的句子。'; } }
  ],
  [
    { t: '把谢尔戈的名字印上新的传单', roles:['student'], r: s => { s.flag('fw_student_print'); s.add({ know: 2, fame: 3, will: 2 }); return '油墨不够，你只印了三百份。三百份里，有一份被贴到了特辖局门口。'; } },
    { t: '去救被抓进特辖局的学生', roles:['student'], r: s => { s.flag('fw_student_rescue'); s.add({ will: 3, vit: -2, fame: 2 }); return '你们在巷口拦住押送的人。门开的时候，里面的人几乎站不住。'; } }
  ],
  [
    { t: '去皇宫外记录这一夜', r: s => { s.flag('fw_student_record'); s.add({ know: 4, fars: 2 }); return '你躲在宫墙外的阴影里，把看到的每一件事写下来。写到后面，纸不够了。'; } },
    { t: '去找奥尔佳，把学生带走', roles:['student'], r: s => { s.flag('fw_student_olga2'); s.add({ fame: 2, will: 3, vit: -1 }); return '你找到奥尔佳时，她还站在原地。你拉住她的手，她没有挣开。'; } }
  ],
  [
    { t: '留下来，把学校重新开起来', roles:['student'], r: s => { s.flag('fw_student_school'); s.add({ know: 3, fame: 2, will: 2 }); return '教室的窗子碎了，你把桌子重新摆好。第二天来了七个学生。'; } },
    { t: '离开圣骏堡，继续把报纸办下去', roles:['student'], r: s => { s.place = '乡下'; s.flag('fw_student_leave'); s.add({ fars: 3, will: 2, know: 1 }); return '你带着油印机和一箱纸出城。走到第一个村庄时，你把第一份报纸贴在墙上。'; } }
  ]
];

const FORWARD_NOBLE_CHOICES: any[][] = [
  [
    { t: '去宫里向皇女表忠', roles: ['noble'], r: s => { s.flag('fw_noble_pledge'); s.add({ know: 2, fame: 1 }); if (s.risk(0.25)) { s.flag('fw_noble_listed'); s.add({ wealth: -3, fame: -2, will: 2 }); return '你在偏厅等到天黑。名单念到你的姓氏时，没有人抬头；第二天，府里的两间库房被封了。'; } return '你递上名帖，说了该说的话。出来时，街上的旗已经换了。'; } },
    { t: '把族谱和与瓦西里的信烧掉', roles: ['noble'], r: s => { s.flag('fw_noble_burn'); s.add({ fars: 3, will: 1 }); return '你把族谱和信一封封丢进壁炉。火光里，父亲的名字先黑了。'; } },
    { t: '先把现钱和地契送出城', roles: ['noble'], r: s => { s.flag('fw_noble_move'); s.add({ fars: 3, know: 1, wealth: -1 }); return '管家连夜出城。第二天，特辖局的人来问：府里少了几口箱子。'; } }
  ],
  [
    { t: '按女大公的摊派交精炼源石', roles: ['noble'], r: s => { s.flag('fw_noble_paid'); s.add({ fame: 2, wealth: -3, will: 1 }); return '你把仓库里的精炼源石交了出去。来收的人点了数，在本子上画了一个圈。'; } },
    { t: '拖一拖，把仓库的账做薄', roles: ['noble'], r: s => { s.flag('fw_noble_delay'); s.add({ know: 2, fars: 2 }); if (s.risk(0.3)) { s.flag('fw_noble_listed'); s.add({ wealth: -3, fame: -2 }); return '账本还没合上，特辖局的人就到了。他们不看账，只问你为什么拖。'; } return '你把账拖了三天。第四天来的人说：下不为例。'; } },
    { t: '去特辖局打听失踪名单', roles: ['noble'], r: s => { s.flag('fw_noble_inquiry'); s.add({ know: 3, fars: 2 }); if (s.risk(0.25)) { s.flag('fw_noble_listed'); s.add({ fame: -2, will: 2 }); return '你在走廊里看见自己的姓被写在一页新纸上。你没有再问第二遍。'; } return '你只问到几个名字。回家的路上，你觉得每条街都比平时安静。'; } }
  ],
  [
    { t: '开门，让特辖局和第四集团军搜府', roles: ['noble'], r: s => { s.flag('fw_noble_search'); s.add({ fame: -1, will: 2, wealth: -2 }); if (s.risk(0.2)) { s.flag('fw_noble_listed'); s.add({ fame: -3, will: 2 }); return '他们带走了两个管事，也在名单上添了你的名字。'; } return '他们搜了两个时辰。走的时候，把门留在了半开的位置。'; } },
    { t: '遣散仆役，烧掉最后几页名单', roles: ['noble'], r: s => { s.flag('fw_noble_clean'); s.add({ fars: 3, will: 2, wealth: -1 }); return '你把最后几页名单烧了，给每个人发了三个月的工钱。有人走前回头看了一眼。'; } },
    { t: '从后门把家人送去别院', roles: ['noble'], r: s => { s.flag('fw_noble_family_hide'); s.add({ fars: 3, wealth: -2 }); if (s.risk(0.2)) { s.flag('fw_noble_listed'); s.add({ fame: -2, will: 2 }); return '家人在别院落脚，但路上有人认出了车。第二天，特辖局来问车去的方向。'; } return '家人从后门走。你留下，把前厅的灯点着。'; } }
  ],
  [
    { t: '把府邸让给第四集团军，换一家人平安', roles: ['noble'], r: s => { s.flag('fw_noble_let'); s.add({ will: 2, fame: -1, wealth: -2 }); return '你把钥匙交出去。带队的军官看了你一眼，说：算你识相。'; } },
    { t: '拒绝第四集团军征用府邸', roles: ['noble'], r: s => { s.flag('fw_noble_refuse'); s.add({ will: 3, fame: 2 }); if (s.risk(0.3)) { s.flag('fw_noble_listed'); s.add({ fame: -3, wealth: -3 }); return '你把门关上。夜里，他们从后墙进来，把你带走了。'; } return '你把门关上。外面的人骂了几句，最终去了隔壁。'; } },
    { t: '把家里的粮和药分给街坊', roles: ['noble'], r: s => { s.flag('fw_noble_share'); s.add({ fame: 4, will: 3, wealth: -3 }); return '你把仓库打开。街坊排了很长的队，没有人说话。'; } }
  ],
  [
    { t: '去戈尔奇科夫府找家人', roles: ['noble'], r: s => { s.flag('fw_noble_gorky'); s.add({ fars: 2, will: 2 }); return '戈尔奇科夫府的门半开着。里面的人看见你，先问：你是来要人，还是来交东西的？'; } },
    { t: '去特辖局要人', roles: ['noble'], r: s => { s.flag('fw_noble_save'); s.add({ will: 3, fame: 1 }); if (s.risk(0.3)) { s.flag('fw_noble_listed'); s.add({ fame: -3, wealth: -2 }); return '你等了一夜，最后等到一张写着「查无此人」的纸。'; } return '你要到了一个名字和一个地址。足够你找到人了。'; } },
    { t: '留在府里，等新政府来敲门', roles: ['noble'], r: s => { s.flag('fw_noble_wait'); s.add({ know: 2, fars: 2 }); return '你把账本放在桌上，把门打开。来的人看了一眼，没有立刻说话。'; } }
  ],
  [
    { t: '去新政府登记，交出家产和庄园契书', roles: ['noble'], r: s => { s.flag('fw_noble_register'); s.add({ fame: 2, will: 2, wealth: -3 }); return '登记的人一条条念你的产业。念到最后，你签了字。'; } },
    { t: '带家人离开圣骏堡', roles: ['noble'], r: s => { s.place = '乡下'; s.flag('fw_noble_leave'); s.add({ fars: 4, will: 2, wealth: -1 }); return '你只带了一个箱子出城。城门登记簿上，你写了一个陌生的姓。'; } },
    { t: '留在城里，等失踪名单贴出来', roles: ['noble'], r: s => { s.flag('fw_noble_stay'); s.add({ know: 2, fars: 2, will: 2 }); if (s.risk(0.25)) { s.flag('fw_noble_listed'); s.add({ fame: -3, wealth: -2 }); return '名单贴出来时，你的名字在第三行。你先回了家，把门锁上。'; } return '名单贴出来时，没有你的名字。你站在墙下看了很久，才转身回家。'; } }
  ]
];

const fwDef = CAMPAIGNS_FORWARD.forward;
fwDef.stages.forEach((st, i) => {
  const x = FORWARD_PERSPECTIVE_CHOICES[i];
  const student = FORWARD_STUDENT_CHOICES[i];
  const noble = FORWARD_NOBLE_CHOICES[i];
  st.choicesBy = {
    ...(st.choicesBy || {}),
    ...(x ? { reunion: x.reunion, tulin: x.tulin, army: x.army } : {}),
    ...(student ? { student } : {}),
    ...(noble ? { noble } : {})
  };
});
