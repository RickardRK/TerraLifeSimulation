import type { CampaignDef } from '../../../campaigns/types';

export const kjerag_silverlake: CampaignDef = {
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
      text: '揭幕前夜，有人看见那个戴灰礼帽的人绕到湖心岛，在耶拉冈德像前停住；锏带着人在山道上追了一段，回来时只说：他们不是来看像的。',
      choices: [
        { t: '跟着去湖心岛看看', r: s => { s.flag('kj_1100_lake'); s.add({fars:2,know:2}); if (s.risk(0.2)) { s.add({vit:-3}); return '你远远看见灰礼帽的人在石像前停住。有人从背后推了你一把，你摔进雪里。'; } return '你看见灰礼帽的人把一只小箱子放在石像脚下，又退进雪里；他们没有点灯。'; } },
        { t: '去告警', r: s => { s.flag('kj_1100_alert'); s.add({fame:2,will:2}); return '你找到卫士。他们听完，脸色比雪还白。'; } },
        { t: '回住处，关紧门', r: s => { s.add({will:1}); return '你把门关上。外面有人走过，脚步很慢。'; } }
      ]
    },
    {
      text: '揭幕当天，湖心岛周围站满了人。维多利亚的队列比观礼的人还整齐，开斯特的军官站在最前面。恩希欧迪斯在台上讲话时，远处传来一声低沉的汽笛。人群里有人低声说：他们不是来看像的，是来搜山的。',
      choices: [
        { t: '站到当地人这一边', r: s => { s.flag('kj_1100_people'); s.add({will:3,fame:2}); return '你站进人群。没有人喊口号，但没有人退。'; } },
        { t: '护着看台上的孩子', r: s => { s.flag('kj_1100_children'); s.add({will:2,fame:1}); return '你把两个孩子带到看台后面。他们问：那些人为什么不走？'; } },
        { t: '去看湖下的工棚', r: s => { s.flag('kj_1100_warship'); s.add({fars:3,know:2}); return '湖面封着冻，冰下有很轻的动静；岸边的工棚比看台还多。它没有开炮，只是停在那里。'; } }
      ]
    },
    {
      text: '维多利亚的军队没有打成这一仗。他们收起了营帐，把“观光团”的旗子卷好，沿铁路退到山口。卡西米尔和哥伦比亚的人却留了下来，开始在湖边谈生意。',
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
};
