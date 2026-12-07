import type { CampaignDef } from '../../../campaigns/types';

export const reunion_londinium_camp: CampaignDef = {
  id: 'reunion_londinium_camp',
  name: '伦蒂尼姆·整合运动',
  intensity: 3,
  year: 1098,
  month: 8,
  stages: [
    {
      text: '九把地图摊在桌上。她说这次收的人不只是感染者：被赶出厂的、交不起租的、没户口的，都算。口号也换了——受压迫的不只是感染者。',
      choices: [
        { t: '去收人', r: s => { s.add({ fame: 3, will: 2 }); s.flag('rl_recruit'); return '你走街串巷。开门的有，泼水的也有。九说这就够了。'; } },
        { t: '去联系城里的旧人', r: s => { s.add({ know: 2, fars: 2 }); s.flag('rl_contact'); return '你找到几个从前一起打过仗的人。他们有的还在，有的不在了。'; } },
        { t: '先摸清撤退的路', r: s => { s.add({ fars: 4 }); s.flag('rl_path'); return '你把能走的路走了一遍，记在脑子里。'; } }
      ]
    },
    {
      text: '城里的自救军派人来接头。他们说救人的事可以一起干，但规矩要讲清楚：谁的名单，谁负责。',
      choices: [
        { t: '答应合作', r: s => { s.add({ fame: 2, will: 2 }); s.flag('rl_alliance'); return '两边握了手。名单合成了一份。'; } },
        { t: '只换情报', r: s => { s.add({ know: 3, fars: 2 }); return '你们只换了情报，没合兵。这样各自都留了退路。'; } },
        { t: '不合作，自己干', r: s => { s.add({ will: 3, fame: -1 }); s.flag('rl_alone'); return '你说不必了。对方没多说，走了。'; } }
      ]
    },
    {
      text: '行动那天，巷子里打成一团。萨卡兹守着的那个路口，冲了三次才撕开。',
      choices: [
        { t: '顶在最前面', r: s => { s.add({ vit: -4, fame: 4, will: 3 }); s.flag('rl_front'); if (s.risk(0.3)) { s.die('死在伦蒂尼姆的巷战里'); return '你顶在最前面。后面的人跟着喊，然后你没听见了。'; } return '路口撕开了。你们把人带出来二十几个。'; } },
        { t: '带人从侧面绕', r: s => { s.add({ fars: 3, vit: -2, fame: 2 }); s.flag('rl_flank'); return '你们从侧面绕。萨卡兹把正面守得很死，侧面只有一个班。'; } },
        { t: '在后方接应', r: s => { s.add({ will: 2, fars: 1 }); return '你在后方接人。一个个数过去，少了一个就多问一句。'; } }
      ]
    },
    {
      text: '撤的时候，九说：这一趟不算胜利，但也不算白来。有人问下一次呢，她没回答。',
      choices: [
        { t: '跟着队伍走', r: s => { s.add({ will: 3, fame: 1 }); s.flag('rl_stay'); return '你跟着走了。队伍比来时短。'; } },
        { t: '留在城里', r: s => { s.place = '伦蒂尼姆'; s.add({ fars: 3, will: 2 }); s.flag('rl_inside'); return '你留下了。城里的名单还长着。'; } },
        { t: '脱离队伍', r: s => { s.flag('left_reunion'); s.leaveCareer(); s.setCareer('流民', 0); s.add({ fars: 3, will: 1 }); return '你把袖标收进包里。走出很远才敢回头。'; } }
      ]
    }
  ]
};
