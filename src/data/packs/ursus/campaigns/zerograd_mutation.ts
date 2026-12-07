import type { CampaignDef } from '../../../campaigns/types';

export const zerograd_mutation: CampaignDef = {
  id: 'zerograd_mutation',
  name: '泽尔格勒·变异',
  intensity: 3,
  year: 1102,
  month: 1,
  stages: [
    {
      text: '你手背上的结晶开始长了。先是硬，然后烫。夜里有人提着灯照过来，看了一眼就退出去，把门从外面带上。',
      choices: [
        { t: '用源石技艺压住它', r: s => { s.add({ arts: 4, will: 3, vit: -3 }); if (s.stats.arts >= 60) { s.flag('zt_held'); return '你把那股热压回去了。手背上的东西退了一点，像缩了回去。'; } s.add({ vit: -4 }); return '你压不住。手臂开始不听使唤。'; } },
        { t: '让同屋的人把自己绑起来', r: s => { s.add({ will: 4, fame: 1 }); s.flag('zt_bound'); return '他们用床单把你绑在床架上。你说：要是我开始说胡话，就走远一点。'; } },
        { t: '一个人走到石墙那边去', r: s => { s.add({ will: -2, fars: 3 }); s.flag('zt_walked'); return '你往石墙走。路上没有人拦你——他们都往反方向跑。'; } }
      ]
    },
    {
      text: '天快亮的时候，你听见自己的声音在说话，说的不是你原本想说的话。有人在你耳朵边上数数，数到十七就重新开始。',
      choices: [
        { t: '咬住舌头，别让它说下去', r: s => { s.add({ will: 4, vit: -3 }); s.flag('zt_mute'); return '你咬到出血。声音停了，你的手抖了一整天。'; } },
        { t: '跟着那个声音往下听', r: s => { s.add({ arts: 6, will: -4 }); s.flag('zt_listen'); s.expose(15); return '你听懂了几个词。不是乌萨斯语，也不是你能说的任何一种。'; } },
        { t: '朝墙上撞过去', r: s => { s.add({ vit: -6, will: 4 }); if (s.risk(0.25)) { s.die('死在泽尔格勒，没人知道名字'); return '你撞了两下，然后一切都很安静。'; } return '你撞了两下。血从额头上流下来，那个声音小了。'; } }
      ]
    }
  ]
};
