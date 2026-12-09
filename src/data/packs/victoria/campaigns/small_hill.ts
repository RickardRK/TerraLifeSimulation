import type { CampaignDef } from '../../../campaigns/types';

export const small_hill: CampaignDef = {
  id: 'small_hill',
  name: '小丘郡',
  intensity: 3,
  year: 1097,
  month: 9,
  stages: [
    {
      text: '驻军把街区围了，说是搜人。他们在墙上贴了名单，名单上都是塔拉人的名字。有人开始往后巷跑。',
      choices: [
        { t: '跟着人群往后巷跑', r: s => { s.add({ vit: -2, fars: 2 }); s.flag('sh_run'); return '后巷挤满了人。有人在砸一扇锁着的铁门。'; } },
        { t: '把名单撕下来', r: s => { s.add({ will: 3, fame: 2 }); s.flag('sh_tear'); if (s.risk(0.3)) { s.die('死在小丘郡的墙根下'); return '你刚把名单扯下来，后面有人喊了一声。'; } return '你把纸揉成一团塞进衣里。有人朝你点了点头。'; } },
        { t: '回家，把门关好', r: s => { s.add({ fars: 1, will: -1 }); return '你把门闩上。外面响了很久。'; } }
      ],
      choicesBy: {
        combat: [
          { t: '把名单撕下来', r: s => { s.add({ will: 3, fame: 2 }); if (s.risk(0.25)) { s.die('死在小丘郡的墙根下'); return '你刚撕下来，后面就有人喊了一声。'; } return '名单没了，搜的人照样搜。'; } },
          { t: '把名单上的人叫走', r: s => { s.add({ fame: 3, will: 3, vit: -2 }); return '你挨家敲门。走出来的人不多，但都记住了你。'; } },
          { t: '去街口挡一下', r: s => { s.add({ vit: -3, fame: 2 }); if (s.risk(0.25)) { s.die('死在小丘郡的街口'); return '你挡住了一队人，然后被另一队绕过去了。'; } return '你把街口堵了半小时，够别人走完。'; } }
        ],
        margin: [
          { t: '跟着人群往巷子里走', r: s => { s.add({ fars: 2, will: 2 }); return '你跟着走。巷子里有人在砸锁。'; } },
          { t: '找条没人的路', r: s => { s.add({ fars: 3, vit: -1 }); return '你挑了条最窄的路。'; } },
          { t: '留在原地看', r: s => { s.add({ know: 2, will: -1 }); return '你站在墙根，看着名单一个个被念出来。'; } }
        ]
      }
    },
    {
      text: '第二天，街上空了。驻军撤到街口，架起了东西。有人说那是炮，也有人说只是吓唬人。',
      choices: [
        { t: '去街口看', r: s => { s.add({ fars: 3, know: 1 }); s.flag('sh_look'); return '你隔着两条街看。那东西的炮口是朝里的。'; } },
        { t: '挨家敲门叫大家走', r: s => { s.add({ will: 4, fame: 3, vit: -2 }); s.flag('sh_warn'); return '你敲了十几户。走了一半，另一半说你疯了。'; } },
        { t: '先把自己家收拾好', r: s => { s.add({ wealth: 1, fars: 1 }); return '你把能带的都塞进一个包，然后坐下来等。'; } }
      ]
    },
    {
      text: '炮响的时候，第一发打在旧仓库。第二发更近。街上全是灰，有人在喊名字。',
      choices: [
        { t: '往地下室跑', r: s => { s.add({ vit: -2, will: 1 }); s.expose(8); s.flag('sh_cellar'); if (s.risk(0.2)) { s.die('死在小丘郡的地下室里'); return '地下室塌了一半。'; } return '地下室挤了三十几个人。上面在响，下面在数数。'; } },
        { t: '去把邻居家的孩子带出来', roles:['civilian','student','noble','infected','retired'], r: s => { s.add({ vit: -4, fame: 4, will: 3 }); s.expose(10); if (s.risk(0.3)) { s.die('死在小丘郡的街上'); return '你冲进去，没出来。'; } return '你抱着孩子跑出来。回头时，那栋楼塌了。'; } },
        { t: '翻墙出城', r: s => { s.place = '温德米尔·乡下'; s.add({ fars: 3, vit: -3 }); s.flag('sh_leave'); return '你从西边的矮墙翻出去。身后还在响。'; } }
      ]
    },
    {
      text: '炮停了。有人说是「演习事故」，也有人说是误判。街区的房子塌了半条街，名单上的名字划掉了一半。',
      choices: [
        { t: '留下来清点', r: s => { s.flag('sh_stay'); s.add({ will: 3, fame: 2, vit: -2 }); return '你在废墟里数了三天。名字记满了一页纸。'; } },
        { t: '去城里把这件事说出去', r: s => { s.flag('sh_tell'); s.add({ fame: 4, will: 2 }); s.expose(4); if (s.risk(0.15)) { s.die('死在去城里的路上'); return '你走到半路，被拦下了。'; } return '你把名字和日期写在纸上，交给了城里一个愿意听的人。'; } },
        { t: '离开这里，重新开始', r: s => { s.place = '温德米尔·乡下'; s.add({ fars: 3, will: 1 }); return '你走了。走的时候没回头。'; } }
      ]
    }
  ]
};
