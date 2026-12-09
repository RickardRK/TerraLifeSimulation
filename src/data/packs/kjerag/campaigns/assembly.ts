import type { CampaignDef } from '../../../campaigns/types';

export const kjerag_assembly: CampaignDef = {
  dailyExposure: 0,
  dailyTone: 'quiet',
  id: 'kjerag_assembly',
  name: '风雪过境',
  intensity: 5,
  year: 1097,
  month: 12,
  stages: [
    {
      text: '十二月的圣山脚下的站台挤满了人。三族的车队、喀兰贸易的货车、从山口进来的访客，都停在同一条铁轨边。有人说这是千年来最热闹的一次大典，也有人说是最不该热闹的一次。',
      choices: [
        { t: '跟着希瓦艾什的货车走', r: s => { s.flag('kj_1097_enciodes'); s.flag('transferred'); s.place='圣山'; s.add({know:2,wealth:1}); return '你爬上货车后斗。车斗里装的是矿灯和铁轨，不是给圣山的供品；到了山脚，你们换乘上山。'; } },
        { t: '跟着佩尔罗契的朝圣队走', r: s => { s.flag('kj_1097_aktos'); s.flag('transferred'); s.place='圣山'; s.add({will:3,vit:1}); return '朝圣队走得很慢。到圣山脚下时，每过一个山口，前面的人就念一段经。'; } },
        { t: '跟着布朗陶的商队走', r: s => { s.flag('kj_1097_ratatos'); s.flag('transferred'); s.place='圣山'; s.add({fars:2,wealth:1}); return '商队带着账本和酒。到了圣山脚下，领队说，大典也是生意，只是账不能写得太明。'; } }
      ]
    },
    {
      text: '三族的人在蔓珠院议事。希瓦艾什和布朗陶的人各坐一边，中间那条长桌空着，谁也没先坐下。蔓珠院的人坐在更里面，圣女的座位也空着——按旧例，戴冠之前，她不能坐进这间屋子。大长老已经坐在中央；有人低声说，他的门从昨夜起就没开过。',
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
      text: '圣猎的队伍上山。雪很深，老猎人说今年的山雪鬼比往年凶。蔓珠院的人走在最前，圣女恩雅也在队伍里。',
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
      text: '大典之后，圣山没有立刻安静下来。戴冠仪式被打断，事情结束后补办，调停权交到圣女手里，圣女开始统领三族；蔓珠院开始重新分配山门的钥匙，三族的车队在山下列队等消息。恩雅以圣女的身份站到人前，恩希欧迪斯退到人群后面。有人低声说，佩尔罗契的人向圣女宣誓，布朗陶与希瓦艾什签下从属协约。',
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
};
