import type { CampaignDef } from '../../../campaigns/types';

export const uka_farm: CampaignDef = {
  id: 'uka_farm',
  name: '乌卡边境·农庄',
  intensity: 3,
  year: 1102,
  month: 2,
  stages: [
    {
      text: '冬天快过去了。农庄里多了几十口人，地里的活不够分，饭也不够分。',
      choices: [
        { t: '带人把地分了', r: s => { s.add({fame:3,will:3,know:1}); return '你把地分成小块。有人嫌少，也有人说够了。'; } },
        { t: '去边境线上看路', r: s => { s.add({fars:3,know:2}); return '你走了一天。路上没有任何标记，只有雪。'; } },
        { t: '留下来修屋顶', r: s => { s.add({vit:2,will:2,wealth:1}); return '你们修了三天屋顶。第四天，远处来了车。'; } },
      ]
    },
    {
      text: '一队人从远北来，带着圣像，也带着伤员。带头的人说：我们没地方去了。',
      choices: [
        { t: '让他们进来', r: s => { s.add({fame:3,will:4,wealth:-2}); return '你开了门。他们进来的时候，有人跪下来亲吻门槛。'; } },
        { t: '先问清楚后面有没有人跟着', r: s => { s.add({know:3,fars:2}); return '来的人说：后面有。你没再问。'; } },
        { t: '只收伤员', r: s => { s.add({will:2,know:2,wealth:-1}); return '他们把伤员放下，其余的人在村口站了一夜。'; } },
      ]
    },
    {
      text: '第二天，集团军的车队出现在雪线上。有人说只是路过，有人说他们带着炮。',
      choices: [
        { t: '带人把能带走的都装车', r: s => { s.add({will:3,fars:3,vit:-2}); return '你们装了一夜。装不下的，都留在了雪地里。'; } },
        { t: '去和车队的人说话', r: s => { s.add({know:2,fame:2,will:2}); if (s.risk(0.25)) { s.add({vit:-4}); return '你走到半路，他们先开了炮。'; } return '带队的说：奉命行事。你问：什么命。他没回答。'; } },
        { t: '留下，把地里的东西烧了', r: s => { s.add({will:4,fame:-1,wealth:-2}); return '你点了火。麦苗烧起来的时候，有一股甜味。'; } },
      ]
    },
    {
      text: '农庄没了。活下来的人往南走，走到天亮，才有人敢回头。',
      choices: [
        { t: '带着人继续走', r: s => { s.add({will:3,fame:3,vit:-2}); return '你带走了几十个人。路上又少了几个。'; } },
        { t: '留下来找没出来的人', r: s => { s.add({vit:-4,fame:4,will:3}); if (s.risk(0.3)) { s.die('死在乌卡边境的雪里'); return '你回去找了一圈。院子是空的，灶还是热的。'; } return '你带出来两个人。一个没有说话，另一个一直说对不起。'; } },
        { t: '一个人走，不跟他们', r: s => { s.add({fars:4,will:1}); return '你一个人走。后来有人问起农庄，你说你没去过。'; } },
      ]
    },
  ]
};
