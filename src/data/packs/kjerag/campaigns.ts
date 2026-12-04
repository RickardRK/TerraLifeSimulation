import type { CampaignDef } from "../../campaigns/types";

export const CAMPAIGNS_KJERAG: Record<string, CampaignDef> = {
  /* ── 1097 风雪过境 / 大典：政治多视角，不是纯军事战役 ── */
  kjerag_assembly: {
    dailyExposure: 0,
    dailyTone: 'quiet',
    id: 'kjerag_assembly',
    name: '风雪过境',
    intensity: 5,
    year: 1097,
    month: 12,
    stages: [
      {
        text: '十二月的图里卡姆站台挤满了人。三族的车队、喀兰贸易的货车、从山口进来的访客，都停在同一条铁轨边。有人说这是千年来最热闹的一次大典，也有人说是最不该热闹的一次。',
        choices: [
          { t: '跟着希瓦艾什的货车走', r: s => { s.flag('kj_1097_enciodes'); s.flag('transferred'); s.place='圣山'; s.add({know:2,wealth:1}); return '你爬上货车后斗。车斗里装的是矿灯和铁轨，不是给圣山的供品；到了山脚，你们换乘上山。'; } },
          { t: '跟着佩尔罗契的朝圣队走', r: s => { s.flag('kj_1097_aktos'); s.flag('transferred'); s.place='圣山'; s.add({will:3,vit:1}); return '朝圣队走得很慢。到圣山脚下时，每过一个山口，前面的人就念一段经。'; } },
          { t: '跟着布朗陶的商队走', r: s => { s.flag('kj_1097_ratatos'); s.flag('transferred'); s.place='圣山'; s.add({fars:2,wealth:1}); return '商队带着账本和酒。到了圣山脚下，领队说，大典也是生意，只是账不能写得太明。'; } }
        ]
      },
      {
        text: '三族的人在蔓珠院议事。希瓦艾什和布朗陶的人各坐一边，中间那条长桌空着，谁也没先坐下。蔓珠院的人坐在更里面，圣女的座位也空着——按旧例，戴冠之前，她不能坐进这间屋子。',
        choices: [
          { t: '站在希瓦艾什这一边', r: s => { s.flag('kj_1097_council'); s.add({know:2,fame:2}); return '你站在希瓦艾什的旗子下面。有人递给你一杯热酒，也有人不再看你。'; } },
          { t: '站在佩尔罗契这一边', r: s => { s.flag('kj_1097_aktos_side'); s.add({will:3,vit:1}); return '你站到佩尔罗契的队列里。老兵们挪了挪，给你让出一块地方。'; } },
          { t: '站在布朗陶这一边', r: s => { s.flag('kj_1097_ratatos_side'); s.add({fars:2,know:2}); return '你站到布朗陶的账房旁边。算盘声一直没停。'; } },
          { t: '不站队，先看', r: s => { s.flag('kj_1097_neutral'); s.add({fars:2,will:1}); return '你没有站到任何一面旗子下。雪落在肩上，谁也没有来赶你。'; } }
        ]
      },
      {
        text: '谷地的工厂停了半天。领民堵在门口，说矿区的病是希瓦艾什带来的；矿上的管事说，不干活，这个冬天谁都过不去。远处，佩尔罗契的人正往圣山赶。',
        choices: [
          { t: '帮领民说话', r: s => { s.flag('kj_1097_valley_people'); s.add({fame:3,will:2,wealth:-1}); return '你站到人群前面。管事看了你一眼，把账本合上了。'; } },
          { t: '帮矿上维持秩序', r: s => { s.flag('kj_1097_valley_order'); s.add({will:2,fame:-1,vit:1}); return '你挡在矿口。有人骂你，有人往你脚边扔了一块石头。'; } },
          { t: '去把两边管事的叫来', r: s => { s.flag('kj_1097_valley_talk'); s.add({know:3,fars:2}); return '你把两边叫到一间空仓房里。门一关，他们先对骂，后来开始算各自的账；你站在门边，听明白了谁在怕什么。'; } }
        ]
      },
      {
        text: '圣猎的队伍上山。雪很深，老猎人说今年的山雪鬼比往年凶。蔓珠院的人走在最前，圣女恩雅也在队伍里——这是她第一次亲自参加圣猎。',
        choices: [
          { t: '护在圣女周围', r: s => { s.flag('kj_1097_saint_guard'); s.add({vit:2,will:3,fame:2}); return '你跟在圣女侧后方。她走得很稳，没有回头看。'; }, when: s => s.family === '佩尔罗契' || ['卫士','修士'].includes(s.career) },
          { t: '在人群外维持秩序', r: s => { s.flag('kj_1097_hunt_crowd'); s.add({will:2,fame:1}); return '你站在人群外，把往前挤的人挡回去。圣女从你面前走过，你没有伸手。'; } },
          { t: '去追那头最凶的兽', r: s => { s.flag('kj_1097_hunt_beast'); s.add({vit:4,fame:3}); if (s.risk(0.3)) { s.add({vit:-8}); return '兽倒在你面前，你也跪了下去。'; } return '兽倒在你面前。有人把你的名字喊了一遍。'; } },
          { t: '留在后面照看伤员', r: s => { s.flag('kj_1097_hunt_care'); s.add({will:2,fame:1,know:1}); return '你留在后面。雪把血迹盖得很快。'; } }
        ]
      },
      {
        text: '大典当天，圣山上的钟响了三遍。三族的兵在山道上对峙，圣女从雪里走下来，风雪在她身前分开。没有人下令，但武器一件件放低了。',
        choices: [
          { t: '放下武器', r: s => { s.flag('kj_1097_peace'); s.add({will:3,fame:2}); return '你把武器放在雪地上。旁边的人也照做了。'; } },
          { t: '护着自家人先走', r: s => { s.flag('kj_1097_family'); s.add({fars:3,will:2}); return '你带着自家人从侧道下山。身后的钟声一直没有停。'; } },
          { t: '跟着圣女走', r: s => { s.flag('kj_1097_saint'); s.add({fame:3,will:2,know:1}); return '你跟着圣女往山下走。路两边的雪比别处薄。'; } }
        ]
      },
      {
        text: '大典之后，圣山没有立刻安静下来。戴冠仪式在当天傍晚举行，调停权交到圣女手里，圣女开始统领三族；蔓珠院开始重新分配山门的钥匙，三族的车队在山下列队等消息。恩雅以圣女的身份站到人前，恩希欧迪斯退到人群后面。',
        choices: [
          { t: '留在圣山听新秩序', r: s => { s.flag('kj_1097_new_order'); s.add({know:3,will:2,fame:1}); return '你留下来听完。新规矩不多，但每一条都有人记。'; } },
          { t: '回图里卡姆继续做工', r: s => { s.flag('kj_1097_work'); s.add({wealth:2,know:1}); return '你回到车站。货车照常进出，只是站台上的人看你的眼神变了。'; } },
          { t: '回自己的领地', r: s => { s.flag('kj_1097_home'); s.add({will:2,fars:1}); return '你回到领地。雪把路盖住了，家里的牙兽先认出了你。'; } }
        ]
      }
    ],
    onEnd: (s) => {
      /* 大典只是上山，不是搬家；结束回原处，别让绑定地点的职业掉档。 */
      const origin = [...s.flags].find(f => f.startsWith('kj_assembly_origin='));
      if (origin) {
        s.place = origin.slice('kj_assembly_origin='.length);
        s.flags.delete(origin);
        s.flag('transferred');
      }
    }
  },

  /* ── 1100 冬 银心湖列车 / 耶拉冈德像揭幕：开放、渗透、外交施压 ── */
  kjerag_silverlake: {
    dailyExposure: 0,
    dailyTone: 'quiet',
    id: 'kjerag_silverlake',
    name: '银心湖列车',
    intensity: 4,
    year: 1100,
    month: 12,
    stages: [
      {
        text: '三号站台的雪被车轮压成一道黑线。列车进站时，站台上的人比往年多了几倍：有来看耶拉冈德像的，有来谈生意的，也有穿着不像游客的人。',
        choices: [
          { t: '盯着下车的每一个人', r: s => { s.flag('kj_1100_watch'); s.add({fars:2,know:1}); return '你记住了三个人的鞋。游客不会穿那种鞋。'; } },
          { t: '去帮车站卸货', r: s => { s.flag('kj_1100_labor'); s.add({vit:2,wealth:1}); return '货箱上写着礼物，搬起来却比礼物重。'; } },
          { t: '跟着商队找生意', r: s => { s.flag('kj_1100_trade'); s.add({wealth:2,know:1}); return '你看见一个维多利亚人用金币付账。金币在这里不好花，但他不在乎。'; } }
        ]
      },
      {
        text: '银心湖的冰面上搭起了看台，耶拉冈德像还盖着布。湖心岛的风比岸上大，工人们说，石头是从圣山那边一车一车运来的。',
        choices: [
          { t: '去帮着立像', r: s => { s.flag('kj_1100_statue'); s.add({vit:2,will:2,fame:1}); return '你拉了一整天绳子。布被风吹起来的时候，所有人都抬了头。'; } },
          { t: '去看维多利亚人的营地', r: s => { s.flag('kj_1100_victoria_watch'); s.add({fars:3,know:2}); return '营地里的旗子是开斯特的。他们说是来观礼，可营帐的位置正对着湖心岛。'; } },
          { t: '去问喀兰贸易的人', r: s => { s.flag('kj_1100_karlan'); s.add({know:3,fars:1}); return '管事没有正面回答，只把一张列车时刻表推给你。你看出来，末班车比原定早了两个小时。'; } }
        ]
      },
      {
        text: '弗根山那边传来消息：有个从乌萨斯来的姑娘在找亲戚，带着一张旧照片。照片上的男人穿着谢拉格的衣服，背后的山和这里很像。',
        choices: [
          { t: '帮她找照片上的地方', r: s => { s.flag('kj_1100_liexia'); s.add({fars:2,know:2}); return '你们走了半天，找到一个废弃的猎屋。门框上刻着两个名字，其中一个被雪磨掉了；她伸手摸了摸剩下的那个，没有说是不是。'; } },
          { t: '把消息报给蔓珠院', r: s => { s.flag('kj_1100_report'); s.add({will:2,know:1}); return '蔓珠院的人听完，只问了一句：她一个人来的？'; } },
          { t: '不插手', r: s => { s.add({will:1}); return '你没有去。山里的寻亲故事很多，大部分都没有下文。'; } }
        ]
      },
      {
        text: '揭幕前夜，有人看见几个戴灰礼帽的人绕到湖心岛，在耶拉冈德像前停住；锏带着人在山道上追了一段，回来时只说：他们不是来看像的。',
        choices: [
          { t: '跟着去湖心岛看看', r: s => { s.flag('kj_1100_lake'); s.add({fars:2,know:2}); if (s.risk(0.2)) { s.add({vit:-3}); return '你远远看见灰礼帽的人在石像前停住。有人从背后推了你一把，你摔进雪里。'; } return '你看见灰礼帽的人把一只小箱子放在石像脚下，又退进雪里；他们没有点灯。'; } },
          { t: '去告警', r: s => { s.flag('kj_1100_alert'); s.add({fame:2,will:2}); return '你找到卫士。他们听完，脸色比雪还白。'; } },
          { t: '回住处，关紧门', r: s => { s.add({will:1}); return '你把门关上。外面有人走过，脚步很慢。'; } }
        ]
      },
      {
        text: '揭幕当天，湖心岛周围站满了人。维多利亚的队列比观礼的人还整齐，开斯特的军官站在最前面。恩希欧迪斯在台上讲话时，远处传来一声低沉的汽笛。',
        choices: [
          { t: '站到当地人这一边', r: s => { s.flag('kj_1100_people'); s.add({will:3,fame:2}); return '你站进人群。没有人喊口号，但没有人退。'; } },
          { t: '护着看台上的孩子', r: s => { s.flag('kj_1100_children'); s.add({will:2,fame:1}); return '你把两个孩子带到看台后面。他们问：那些人为什么不走？'; } },
          { t: '去看那艘船', r: s => { s.flag('kj_1100_warship'); s.add({fars:3,know:2}); return '湖面尽头露出一截灰色的舰首。它没有开炮，只是停在那里。'; } }
        ]
      },
      {
        text: '维多利亚的军队没有开战。他们收起了营帐，把“观光团”的旗子卷好，沿铁路退到山口。卡西米尔和哥伦比亚的人却留了下来，开始在湖边谈生意。',
        choices: [
          { t: '松一口气', r: s => { s.add({will:2}); return '你才发现自己的手一直攥着。雪落在湖面上，没有声音。'; } },
          { t: '去问喀兰贸易接下来怎么办', r: s => { s.flag('kj_1100_open'); s.add({know:2,fars:2}); return '管事说：接下来，谢拉格不会只和自己做生意了。'; } },
          { t: '回山里', r: s => { s.flag('kj_1100_mountain'); s.add({fars:2,will:1}); return '你往山里走。山口的风比湖上冷，但你知道路。'; } }
        ]
      },
      {
        text: '耶拉冈德像的布被风吹开了一角。石像的眼睛朝着湖面，也朝着山口。有人说这是神迹，有人说这是警告。列车在远处鸣笛，三号站台的灯一直亮着。',
        choices: [
          { t: '记住这一天', r: s => { s.flag('kj_1100_end'); s.add({know:3,will:1}); return '你记住的不是石像，是湖边那些撤走一半、又停下来的炮位。'; } },
          { t: '去站台送客', r: s => { s.flag('kj_1100_end'); s.add({fame:1,wealth:1}); return '列车开走时，站台上的人比来的时候少。'; } },
          { t: '回村里过冬', r: s => { s.flag('kj_1100_end'); s.add({will:2,vit:1}); return '你回到村里。雪把山口封了，但铁路没有停。'; } }
        ]
      }
    ],
    onEnd: (s) => { s.flag('kj_1100_done'); }
  },

  /* ── 1101.12 雪山降临：天灾、圣山真相、维多利亚开斯特系入侵 ── */
  kjerag_catastrophe: {
    dailyExposure: 2,
    id: 'kjerag_catastrophe',
    name: '雪山降临1101',
    intensity: 5,
    year: 1101,
    month: 12,
    stages: [
      {
        text: '十二月八日之前，谢拉格的观测站只记到一场雪。大长老在蔓珠院咳嗽了一夜，恩雅守到天亮。没有人知道，这是谢拉格有史以来第一场天灾的前一天。',
        choices: [
          { t: '守在蔓珠院', when: s => s.career === '修士' && s.careerTier >= 1, r: s => { s.flag('kj_1101_elder'); s.add({will:2,know:1}); return '你听见里面的人在低声说话。天亮时，念经的声音停了一次。'; } },
          { t: '在蔓珠院前院安置伤员', r: s => { s.flag('kj_1101_outer'); s.add({will:2,know:1}); return '你留在前院，把送进来的人按能走、不能走分开。后殿的门始终没有开。'; } },
          { t: '去观测站帮忙', r: s => { s.flag('kj_1101_observe'); s.add({know:2,fars:2}); return '仪器上的数字开始跳。值守的人说：这不是雪。'; } },
          { t: '回图里卡姆安顿家人', r: s => { s.flag('kj_1101_capital'); s.add({will:2,fars:1}); return '车站的钟停在八点。你带着家人往站台走，路上已经有人在跑。'; } }
        ]
      },
      {
        text: '天灾从圣山北面压下来。雪不是往下落，是横着扫。图里卡姆的警报响了一次就断了，三号站台的电线在雪里冒火花。',
        choices: [
          { t: '去站台救人', r: s => { s.flag('kj_1101_rescue'); s.add({fame:3,will:3,vit:-2}); if (s.risk(0.25)) { s.add({vit:-6}); return '你从翻倒的车厢里拖出两个人。第三次回头时，站台的顶塌了。'; } return '你从翻倒的车厢里拖出两个人。他们没问你的名字。'; } },
          { t: '往圣山方向走', r: s => { s.flag('kj_1101_mountain'); s.add({fars:2,will:2}); return '你逆着人流往山上走。越往上，雪越安静。'; } },
          { t: '先找能烧的东西', r: s => { s.flag('kj_1101_supply'); s.add({know:2,vit:1}); return '你从倒塌的仓房里拖出半袋干柴。刚走到街口就有人围上来，有人问价，有人直接问分不分；你把柴护在怀里，先往家走。'; } }
        ]
      },
      {
        text: '雪崩之后，山里的村子断了消息。菈塔托丝的人在湖区清点伤亡，佩尔罗契的人守着圣山山门，希瓦艾什的工人把矿灯改成了搜救灯。',
        choices: [
          { t: '跟着搜救队进山', r: s => { s.flag('kj_1101_search'); s.add({vit:-2,fame:3,will:2}); if (s.risk(0.2)) { s.add({vit:-5}); return '你们在一处雪坡下挖到半间屋子。里面的人没出来。'; } return '你们在一处雪坡下挖到半间屋子。里面的人还有气。'; } },
          { t: '留在湖边安置伤员', r: s => { s.flag('kj_1101_care'); s.add({know:2,will:2,fame:1}); return '你把伤员按还能走、不能走分开。药不够，暖和的屋子也不够。'; } },
          { t: '去矿区看设备', r: s => { s.flag('kj_1101_mine'); s.add({know:3,wealth:1}); return '矿井的通风机停了。工人说，下面还有人，但绞车坏了。'; } }
        ]
      },
      {
        text: '开斯特公爵的舰队停在边境山口外。船上的人说，他们是来救灾的；可随船来的还有工兵和测绘员。维多利亚的旗子在雪里很显眼。',
        choices: [
          { t: '去山口看情况', r: s => { s.flag('kj_1101_border'); s.add({fars:3,know:2}); return '你看见他们在雪地上画线。线画到谢拉格这一边时，没有人抬头。'; } },
          { t: '去问喀兰贸易', r: s => { s.flag('kj_1101_karlan'); s.add({know:2,will:2}); return '管事说：他们不是来救人的。可我们缺的东西，他们都有。'; } },
          { t: '回圣山报信', r: s => { s.flag('kj_1101_alarm'); s.add({will:3,fame:1}); return '你跑回圣山。钟响了三下，又响了三下。'; } }
        ]
      },
      {
        text: '圣山上的旧矿道塌了一截，卫士把整条路封了。你只能站到洞外，远远看见恩雅和茱安娜、埃琳娜先后走进洞口。雪从石缝里往下掉，洞里只有一盏油灯，光小得照不亮脚下的石缝。',
        choices: [
          { t: '留在洞外，等卫士传话', r: s => { s.flag('kj_1101_truth_guard'); s.add({will:3,fars:2}); return '你等在洞外。卫士换了两班，没有人说里面看见了什么。'; } },
          { t: '把她们进去的顺序记在心里', r: s => { s.flag('kj_1101_truth_witness'); s.add({fars:2,will:2,know:1}); return '你记住了恩雅走在最前面，茱安娜在中间，埃琳娜最后回头看了一眼。'; } },
          { t: '贴在石壁上听里面的声音', r: s => { s.flag('kj_1101_truth_rumor'); s.add({know:2,will:1}); if (s.risk(0.2)) { s.add({vit:-3}); return '你听见石头里有东西在响。卫士把你拉开时，你的耳朵在流血。'; } return '你只听见风声，还有很远的钟声。洞里的真相你没有看见。'; } }
        ]
      },
      {
        text: '山下的雪又厚了一层。开斯特的舰队开始往圣山方向靠，山口工事上的伪装被揭开，炮口比人还高。恩希欧迪斯站在炮位旁边，没有穿大衣。',
        choices: [
          { t: '去山口工事那边帮忙', r: s => { s.flag('kj_1101_gun'); s.add({vit:2,will:3,fame:2}); return '你搬了一夜炮弹。手冻裂了，炮管还是冷的。'; } },
          { t: '留在湖边，护着石像', r: s => { s.flag('kj_1101_statue'); s.add({will:2,fame:2}); return '你站在湖边。船越来越近，石像没有动。'; } },
          { t: '带人往山里撤', r: s => { s.flag('kj_1101_retreat'); s.add({fars:3,will:2}); return '你带人往山里撤。回头看时，湖面已经看不见了。'; } }
        ]
      },
      {
        text: '第二次天灾的云在湖上聚起来，又被什么推开了，云层中透出了太阳金色的光芒。没有人说得清是恩雅的祈祷，还是耶拉冈德本身。开斯特的舰队退了，雪也停了；图里卡姆还在，谢拉格第一次在同一天里失去又保住自己的首都。',
        choices: [
          { t: '留在圣山听恩雅说话', r: s => { s.flag('kj_1101_enya_leader'); s.add({will:3,know:2,fame:1}); return '恩雅的声音不大。台下的人没有欢呼，只是站着。'; } },
          { t: '回图里卡姆重建', r: s => { s.flag('kj_1101_rebuild'); s.add({vit:2,wealth:1,know:2}); return '图里卡姆的站台修了三天才重新通车。第一批车运的不是货，是人。'; } },
          { t: '去山口送维多利亚人离开', r: s => { s.flag('kj_1101_border_end'); s.add({fars:3,will:1}); return '你站在山口看船走。他们走得很慢，像是还会回来。'; } }
        ]
      }
    ],
    onEnd: (s) => { s.flag('kj_1101_done'); }
  }
};
