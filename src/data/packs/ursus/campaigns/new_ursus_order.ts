import type { CampaignDef } from '../../../campaigns/types';

export const new_ursus_order: CampaignDef = {
  id: 'new_ursus_order',
  name: '新乌萨斯·公民大会',
  intensity: 2,
  year: 1102,
  month: 4,
  stages: [
    {
      text: '新政府的告示换了三种写法。街上有人在拆牌子，也有人在捡牌子。',
      choices: [
        { t: '去告示栏前听人念', r: s => { s.add({know:3,will:1}); return '念的人念得很慢。念完，看的人比来的时候多。'; } },
        { t: '去工厂看看开没开工', r: s => { s.add({wealth:2,know:1}); return '工厂开了半天，又停了。管事的说在等新章程。'; } },
        { t: '先把自家门前的牌子换了', r: s => { s.add({fars:2,will:2}); return '你换了一块新牌子。钉子钉不进去，你换了几根。'; } },
      ]
    },
    {
      text: '战后的第一次公民大会，议题是感染者的权利。开会的地方原来叫议会。',
      choices: [
        { t: '去旁听', r: s => { s.add({know:4,fame:1}); return '你站在门外听。里面吵得很厉害，但没人拍桌子。'; } },
        { t: '把消息抄下来传出去', r: s => { s.add({fame:2,know:3,fars:1}); return '你抄了几份。传到最后，字已经看不清了。'; } },
        { t: '不掺和，回去干活', r: s => { s.add({wealth:1,will:1}); return '你回去干活。街上的人换了说法，日子还是那些日子。'; } },
      ]
    },
    {
      text: '旧人的名单贴到第三批。有人来通知你去「办个手续」，时间定在明天上午。',
      choices: [
        { t: '按时去', r: s => { s.add({will:2,fame:-3,wealth:-2}); return '你去了。那间屋子很干净，桌上放着一份写好的东西。'; } },
        { t: '连夜出城', r: s => { s.place='乡下'; s.flag('fled_capital'); s.add({fars:4,will:3}); return '你走得很快，只带了一个包。出城的时候，岗哨在打瞌睡。'; } },
        { t: '把身份证明烧了，留下', r: s => { s.add({fars:3,know:2,will:2}); if (s.risk(0.3)) { s.add({fame:-3,wealth:-4}); return '你把纸烧了。第三天，有人敲门。'; } return '你把纸烧了。之后很多年，你都用另一个名字活着。'; } },
      ]
    },
    {
      text: '春天，帝国的名字正式作废。感染者第一次被写进法律上的平等条款。',
      choices: [
        { t: '去登记，领新的身份', r: s => { s.add({wealth:1,know:2,will:2}); return '登记的人查了册子，抬头看了你一眼，说：下一个。'; } },
        { t: '不登记，先看着', r: s => { s.add({fars:2,know:1}); return '你没去。街上的人一半在庆祝，一半在收拾东西。'; } },
        { t: '去找当年一起逃出来的人', r: s => { s.add({fars:2,will:3,fame:1}); return '你找了几个。有的还在，有的已经不在了。'; } },
      ]
    },
  ]
};
