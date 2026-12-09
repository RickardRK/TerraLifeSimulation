import type { CampaignDef } from '../../../campaigns/types';

export const kjerag_catastrophe: CampaignDef = {
  dailyExposure: 2,
  id: 'kjerag_catastrophe',
  name: '雪山降临1101',
  intensity: 5,
  year: 1101,
  month: 12,
  stages: [
    {
      text: '十二月七日，谢拉格的观测站只记到一场雪。十二月八日清晨，大长老在蔓珠院咳嗽了一夜，恩雅守到天亮。没有人知道，这是谢拉格有史以来第一场天灾的前一天。',
      choices: [
        { t: '守在蔓珠院', when: s => s.career === '修士' && s.careerTier >= 1, r: s => { s.flag('kj_1101_elder'); s.add({will:2,know:1}); return '你听见里面的人在低声说话。天亮时，念经的声音停了一次。'; } },
        { t: '在蔓珠院前院安置伤员', r: s => { s.flag('kj_1101_outer'); s.add({will:2,know:1}); return '你留在前院，把送进来的人按能走、不能走分开。后殿的门始终没有开。'; } },
        { t: '去观测站帮忙', r: s => { s.flag('kj_1101_observe'); s.add({know:2,fars:2}); return '仪器上的数字开始跳。值守的人说：这不是雪。'; } },
        { t: '回图里卡姆安顿家人', r: s => { s.flag('kj_1101_capital'); s.add({will:2,fars:1}); return '车站的钟停在八点。你带着家人往站台走，路上已经有人在跑。'; } }
      ]
    },
    {
      text: '十二月八日，十一时十九分。天灾从圣山北面压下来。雪不是往下落，是横着扫。没有警报。雪崩从山上下来，三号站台的电线在雪里冒火花。',
      choices: [
        { t: '去站台救人', r: s => { s.flag('kj_1101_rescue'); s.add({fame:3,will:3,vit:-2}); if (s.risk(0.25)) { s.add({vit:-6}); return '你从翻倒的车厢里拖出两个人。第三次回头时，站台的顶塌了。'; } return '你从翻倒的车厢里拖出两个人。他们没问你的名字。'; } },
        { t: '往圣山方向走', r: s => { s.flag('kj_1101_mountain'); s.add({fars:2,will:2}); return '你逆着人流往山上走。越往上，雪越安静。'; } },
        { t: '先找能烧的东西', r: s => { s.flag('kj_1101_supply'); s.add({know:2,vit:1}); return '你从倒塌的仓房里拖出半袋干柴。刚走到街口就有人围上来，有人问价，有人直接问分不分；你把柴护在怀里，先往家走。'; } }
      ]
    },
    {
      text: '十二月十日至十五日，雪崩之后，山里的村子断了消息。菈塔托丝的人在湖区清点伤亡，佩尔罗契的人守着圣山山门，希瓦艾什的工人把矿灯改成了搜救灯。有人说圣女已经下山了，也有人说她还在山上；阿德颂长老让人把藏经阁的钥匙收好了。',
      choices: [
        { t: '跟着搜救队进山', r: s => { s.flag('kj_1101_search'); s.add({vit:-2,fame:3,will:2}); if (s.risk(0.2)) { s.add({vit:-5}); return '你们在一处雪坡下挖到半间屋子。里面的人没出来。'; } return '你们在一处雪坡下挖到半间屋子。里面的人还有气。'; } },
        { t: '留在湖边安置伤员', r: s => { s.flag('kj_1101_care'); s.add({know:2,will:2,fame:1}); return '你把伤员按还能走、不能走分开。药不够，暖和的屋子也不够。'; } },
        { t: '去矿区看设备', r: s => { s.flag('kj_1101_mine'); s.add({know:3,wealth:1}); return '矿井的通风机停了。工人说，下面还有人，但绞车坏了。'; } }
      ]
    },
    {
      text: '十二月十七日，开斯特的人把物资车队停在边境山口外。车队里的人说，他们是来救灾的；可随车队来的还有记者和几个不说明身份的人。维多利亚的旗子在雪里很显眼。',
      choices: [
        { t: '去山口看情况', r: s => { s.flag('kj_1101_border'); s.add({fars:3,know:2}); return '你看见他们在雪地上画线。线画到谢拉格这一边时，没有人抬头。'; } },
        { t: '去问喀兰贸易', r: s => { s.flag('kj_1101_karlan'); s.add({know:2,will:2}); return '管事说：他们不是来救人的。可我们缺的东西，他们都有。'; } },
        { t: '回圣山报信', r: s => { s.flag('kj_1101_alarm'); s.add({will:3,fame:1}); return '你跑回圣山。钟响了三下，又响了三下。'; } }
      ]
    },
    {
      text: '圣山上的旧矿道塌了一截，卫士把整条路封了。你只能站到洞外，远远看见恩雅和茱安娜、埃琳娜先后走进洞口；有人说，是阿德颂长老带的路。雪从石缝里往下掉，洞里只有一盏油灯，光小得照不亮脚下的石缝。',
      choices: [
        { t: '留在洞外，等卫士传话', r: s => { s.flag('kj_1101_truth_guard'); s.add({will:3,fars:2}); return '你等在洞外。卫士换了两班，没有人说里面看见了什么。'; } },
        { t: '把她们进去的顺序记在心里', r: s => { s.flag('kj_1101_truth_witness'); s.add({fars:2,will:2,know:1}); return '你记住了恩雅走在最前面，茱安娜在中间，埃琳娜最后回头看了一眼。'; } },
        { t: '贴在石壁上听里面的声音', r: s => { s.flag('kj_1101_truth_rumor'); s.add({know:2,will:1}); if (s.risk(0.2)) { s.add({vit:-3}); return '你听见石头里有东西在响。卫士把你拉开时，你的耳朵在流血。'; } return '你只听见风声，还有很远的钟声。洞里的真相你没有看见。'; } }
      ]
    },
    {
      text: '山下的雪又厚了一层。开斯特的舰队开始往圣山方向靠，山口工事上的伪装被揭开，炮口比人还高。恩希欧迪斯在荣光号的甲板上，没有穿大衣。',
      choices: [
        { t: '去山口工事那边帮忙', r: s => { s.flag('kj_1101_gun'); s.add({vit:2,will:3,fame:2}); return '你搬了一夜炮弹。手冻裂了，炮管还是冷的。'; } },
        { t: '留在湖边，护着石像', r: s => { s.flag('kj_1101_statue'); s.add({will:2,fame:2}); return '你站在湖边。船越来越近，石像没有动。'; } },
        { t: '带人往山里撤', r: s => { s.flag('kj_1101_retreat'); s.add({fars:3,will:2}); return '你带人往山里撤。回头看时，湖面已经看不见了。'; } }
      ]
    },
    {
      text: '第二次天灾的云在湖上聚起来，又被什么推开了，云层中透出了太阳金色的光芒。没有人说得清是恩雅的祈祷，还是耶拉冈德本身。开斯特的舰队退了，雪也停了；山下的火车站还在，谢拉格第一次在同一天里失去又保住自己的圣山。',
      choices: [
        { t: '留在圣山听恩雅说话', r: s => { s.flag('kj_1101_enya_leader'); s.add({will:3,know:2,fame:1}); return '恩雅的声音不大。台下的人没有欢呼，只是站着。'; } },
        { t: '回圣山脚下重建', r: s => { s.flag('kj_1101_rebuild'); s.add({vit:2,wealth:1,know:2}); return '圣山脚下的站台修了三天才重新通车。第一批车运的不是货，是人。'; } },
        { t: '去山口送维多利亚人离开', r: s => { s.flag('kj_1101_border_end'); s.add({fars:3,will:1}); return '你站在山口看船走。他们走得很慢，像是还会回来。'; } }
      ]
    }
  ],
  onEnd: (s) => { s.flag('kj_1101_done'); }
};
