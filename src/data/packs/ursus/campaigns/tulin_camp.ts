import type { CampaignDef } from '../../../campaigns/types';

export const tulin_camp: CampaignDef = {
  id: 'tulin_camp',
  name: '泽尔格勒·图林',
  intensity: 4,
  year: 1102,
  month: 3,
  stages: [
    {
      text: '你们装成感染者混进接驳区。发卡片的窗口没有名字，只有编号。队伍里有人回头看了一眼城外。',
      choices: [
        { t: '照规矩排队', r: s => { s.add({ fars: 2, will: 1 }); s.flag('tc_wait'); return '你排到窗口，报了编号。发卡的人没抬头。'; } },
        { t: '绕开窗口，从别的路进', r: s => { s.add({ fars: 3, vit: -1 }); s.flag('tc_side'); return '你们从运货的通道进去。里面比外面冷。'; } },
        { t: '在队里找人搭话', r: s => { s.add({ know: 2, fame: 1 }); return '你问了两个人。一个说他们是从远北来的，一个什么也不说。'; } }
      ]
    },
    {
      text: '安置房里有人住过的痕迹：桌上的药盒开着，床铺是温的，人不见了。半夜，地下层里另一支队伍上来接头——袖标是橙色的。',
      choices: [
        { t: '跟整合运动一起干', r: s => { s.add({ fame: 3, will: 3 }); s.flag('tc_merge'); return '两边的人握了手。他们说石墙后面是石棺，感染者被送进去当燃料。'; } },
        { t: '只查自己的事', r: s => { s.add({ know: 4, fars: 3 }); s.flag('tc_truth'); return '你没跟他们走。你只想弄清那些得怪病的人被送去了哪里。'; } },
        { t: '先把人带出去', r: s => { s.leaveCareer(); s.setCareer('流民', 0); s.place = '乡下'; s.add({ fars: 3, will: 2 }); return '你带着十几个人出了城。第二天，城被自己的军队轰了一遍。'; } }
      ]
    },
    {
      text: '中午，感染者被集结起来。图林带人往外走，整合运动去吸引军方的注意。有人问：我们算赢了吗。没人回答。',
      choices: [
        { t: '带人出城', r: s => { s.add({ fame: 3, will: 3, vit: -2 }); s.flag('tc_out'); return '你带着队伍往城外走。路上没有一个人回头。'; } },
        { t: '折回去接没出来的人', r: s => { s.add({ vit: -4, fame: 4, will: 3 }); s.expose(10); if (s.risk(0.3)) { s.die('死在泽尔格勒的废墟里'); return '你进去了，没出来。'; } return '你背出来三个人。其中一个没撑到医院。'; } },
        { t: '把名单带出去', r: s => { s.add({ know: 4, will: 3 }); s.flag('tc_names'); return '你把名字写在布上，缝进衣里。'; } }
      ]
    },
    {
      text: '傍晚，第一集团军的炮口抬起来。你们站在城外的坡上，看得见那面石墙。',
      choices: [
        { t: '留在城外', r: s => { s.add({ will: 2, fars: 2 }); s.flag('tc_stay'); return '你站着看。炮声一下一下，很久才停。'; } },
        { t: '带着队伍继续走', r: s => { s.place = '乡下'; s.add({ fars: 3, will: 2 }); return '你带着人往南走。走到天黑，才有人开始说话。'; } },
        { t: '把这几天的名字写下来', r: s => { s.add({ know: 3, will: 4 }); return '你写满了一页。有些名字只记得一半。'; } }
      ]
    }
  ]
};
