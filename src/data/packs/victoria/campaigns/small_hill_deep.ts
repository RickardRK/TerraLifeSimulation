import type { CampaignDef } from '../../../campaigns/types';

export const small_hill_deep: CampaignDef = {
  id: 'small_hill_deep',
  name: '小丘郡·深池',
  intensity: 4,
  year: 1097,
  month: 9,
  stages: [
    {
      text: '小丘郡的宴会上，炸弹响了。塔拉诗人死在当场，驻军开始挨家搜人。',
      choices: [
        { t: '按计划去接应', r: s => { s.add({fars:2,will:2}); return '你穿过两条巷子。接应的人没来，你等了半小时。'; } },
        { t: '先去看伤者', r: s => { s.add({will:3,fame:2,vit:-2}); return '你从桌子底下拖出两个人。一个还活着，一个已经不动了。'; } },
        { t: '把带来的东西藏起来', r: s => { s.add({know:2,fars:2}); return '你把东西藏进柴堆。搜的人从旁边走过去，没有看见。'; } },
      ]
    },
    {
      text: '深池的人从巷子里出来。驻军说我们是「鬼魂部队」，说我们只在夜里出现。',
      choices: [
        { t: '在夜里动手', r: s => { s.add({vit:-2,fame:3,will:3}); if (s.risk(0.25)) { s.die('死在小丘郡的巷子里'); return '你们摸黑过去。对面也带着灯。'; } return '你们摸了三个岗哨。天亮前撤了回来。'; } },
        { t: '带人守住街口', r: s => { s.add({will:3,fame:2,vit:-2}); return '你们守到天亮。街上已经没有人了。'; } },
        { t: '去把名单上的人带走', r: s => { s.add({fame:3,will:4,vit:-2}); return '你带出来七个人。名单上还有九个名字。'; } },
      ]
    },
    {
      text: '驻军把炮口转向街区。上面说这是「演习事故」。',
      choices: [
        { t: '冲回去救人', r: s => { s.add({vit:-4,fame:4,will:3}); s.expose(8); if (s.risk(0.35)) { s.die('死在小丘郡的炮火里'); return '你冲进去。你出来的那条路塌了。'; } return '你背出来两个孩子。第三次回头时，那栋楼塌了。'; } },
        { t: '带人往城外撤', r: s => { s.add({fars:4,will:2,vit:-2}); return '你们从西边的矮墙翻出去。身后还在响。'; } },
        { t: '把现场记下来', r: s => { s.add({know:4,fame:2}); return '你记了名字、街道和日期。写完，把纸缝进衣里。'; } },
      ]
    },
    {
      text: '蔓德拉带着人往城外走。她说：这一笔先记下。',
      choices: [
        { t: '跟着走', r: s => { s.add({will:3,fame:2}); return '你跟着走了。回头的时候，小丘郡还在冒烟。'; } },
        { t: '留下来还有事要做', r: s => { s.add({know:3,fame:2,fars:2}); return '你留了下来。城里有人要你带句话。'; } },
        { t: '把袖标收起来', r: s => { s.leaveCareer(); s.setCareer('流民',0); s.add({fars:4,will:2}); return '你把袖标收进包里。后来再没戴过。'; } },
      ]
    },
  ]
};
