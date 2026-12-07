import type { CampaignDef } from '../../../campaigns/types';

export const capital_coup: CampaignDef = {
  id: 'capital_coup',
  name: '圣骏堡·政变',
  intensity: 4,
  year: 1102,
  month: 3,
  stages: [
    {
      text: '命令下来了：守住皇宫。你看了一眼街上的旗子——已经换过一轮了。沃尔金娜大公的人从里面开了防务，纳斯塔霞的人正往宫里去。',
      choices: [
        { t: '进皇宫布防', r: s => { s.add({will:3,fame:2,vit:-1}); s.place='圣骏堡'; return '你们进了皇宫。宫墙比外面看着的高。'; } },
        { t: '先去营房把家里人安置好', r: s => { s.add({fars:2,will:2}); return '你把家里人送出了城。回来的时候，宫里已经戒严。'; } },
        { t: '把命令压下来，等一等', r: s => { s.add({know:3,fars:2,fame:-1}); return '你把命令压在桌上。第二天，又送来一份。'; } },
      ]
    },
    {
      text: '城里分成三边：中央军、纳斯塔霞的人、看风向的。街上贴的告示一天换一张。',
      choices: [
        { t: '跟着中央军走', roles:['soldier'], r: s => { s.add({fame:3,will:2,vit:-2}); return '你跟着中央军。他们的旗子新，人却旧。'; } },
        { t: '跟着纳斯塔霞的人走', roles:['soldier'], r: s => { s.add({fame:4,will:3,vit:-2}); return '你跟着叛军。队伍里有人认得你，也有人装作不认得。'; } },
        { t: '按兵不动，等命令', r: s => { s.add({know:3,fars:2,fame:-2}); return '你关了营门。两边都派人来问你的意思。你说：等命令。'; } },
      ]
    },
    {
      text: '第三天，皇宫外面围了三层人。有人在喊名字，也有人只是站着。',
      choices: [
        { t: '守到最后', r: s => { s.add({fame:5,will:4,vit:-4}); if (s.risk(0.4)) { s.die('死在圣骏堡的皇宫前'); return '你们守到中午。援军没来，来的是劝降的人。'; } return '你们守住了。三天后，命令换了个签发的名字。'; } },
        { t: '放下武器，开门', r: s => { s.add({will:-2,fars:3,fame:-2}); return '你把武器堆在门口。进来的人看了你一眼，让你走了。'; } },
        { t: '带人从侧门撤出去', r: s => { s.add({fars:4,vit:-2,will:2}); return '你们从侧门走了。宫里还在响，响了一天。'; } },
      ]
    },
    {
      text: '政变结束了。纳斯塔霞的人控制了皇宫，皇帝出逃；宫里的门换了一把锁，站岗的人换了身衣服。',
      choices: [
        { t: '留在军中，等新命令', r: s => { s.add({wealth:2,will:2,fame:1}); return '你留在军中。新命令下来的时候，签名是别人的。'; } },
        { t: '把军装脱了，回家', roles:['soldier'], r: s => { s.leaveCareer(); s.setCareer('流民',0); s.add({will:3,fars:2}); return '你脱了军装。走回家的时候，街上已经没有人看旗子了。'; } },
        { t: '把那天看见的写下来', r: s => { s.add({know:4,will:3,fame:-1}); return '你写了几页。写完把它藏在地板下面。'; } },
      ]
    },
  ]
};
