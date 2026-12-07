import type { CampaignDef } from '../../../campaigns/types';

export const royal_tomb: CampaignDef = {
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
};
