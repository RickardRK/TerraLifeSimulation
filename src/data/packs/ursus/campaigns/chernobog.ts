import type { CampaignDef } from '../../../campaigns/types';

export const chernobog: CampaignDef = {
  id: 'chernobog',
  name: '切尔诺伯格',
  intensity: 5,
  year: 1096,
  month: 12,
  stages: [
    {
      text: '12 月 23 日，天没亮，第一声爆炸从动力区的方向传来。你们的任务是把守东边的那个岔口，等后队上来。',
      choices: [
        { t: '守住岔口', r: s => { s.add({ will: 3, vit: -1 }); s.flag('cg_hold'); if (s.risk(0.15)) { s.add({ vit: -5 }); s.expose(6); return '你们守到中午。对面先动了手，你被压在墙根底下，爬出来时耳朵在响。'; } return '你们守到中午。后队没来，来的是从动力区退下来的人。'; } },
        { t: '带人往动力区靠', r: s => { s.add({ vit: -2, fame: 2 }); s.flag('cg_push'); return '你带人往烟最浓的地方走。路上捡到一只没炸的装置。'; } },
        { t: '先找制高点', r: s => { s.add({ fars: 3, know: 1 }); s.flag('cg_high'); return '你占了钟楼。从上往下看，半座城已经黑了。'; } },
        { t: '去动力区看看（你认得路）', r: s => { s.add({ fars: 2, know: 2, arts: 1 }); s.flag('cg_power'); return '你从后街绕到动力区的侧门。这里的路你走过很多次，闭着眼也知道哪里有台阶。'; } }
      ]
    },
    {
      text: '第二天，天灾的云压到城头。广播说「局势可控」，然后连广播也停了。',
      choices: [
        { t: '组织人往城外撤', r: s => { s.add({ will: 3, fame: 2 }); s.flag('cg_evac'); return '你带着两百多人往南门走。有人不肯走，说家里还有人。'; } },
        { t: '留在城里继续打', r: s => { s.add({ vit: -2, fame: 3 }); s.flag('cg_fight'); if (s.risk(0.2)) { s.add({ vit: -6 }); s.expose(10); return '你们把街垒又垒高了一层。第三天它塌了，压住了两个人。'; } return '你们把街垒又垒高了一层。'; } },
        { t: '去收治区找药', r: s => { s.add({ know: 2, will: 2 }); s.expose(4); return '收治区的门锁着。你们把锁砸了。'; } }
      ]
    },
    {
      text: '第三天，补给断了。每人一天半份口粮，水按班分。有人开始啃皮带。',
      choices: [
        { t: '把口粮平分', r: s => { s.add({ will: 3, fame: 2 }); s.flag('cg_share'); return '你把自己那份也倒进锅里。没人说话，锅底刮得很响。'; } },
        { t: '先紧着还能打的', r: s => { s.add({ know: 2, will: 1 }); s.flag('cg_ration'); return '你把名单重新排了一遍。有人没被排进去，也没争。'; } },
        { t: '带人出去找', r: s => { s.add({ vit: -3, fars: 2 }); if (s.risk(0.3)) { s.add({ vit: -4 }); s.expose(8); return '你们在一间仓库里找到罐头，也遇上了另一拨人。'; } return '你们找到半车压缩粮。回来时路上多了两具尸体，不是自己人。'; } }
      ]
    },
    {
      text: '第四天夜里，对面把动力区的残部压过来。你们听见履带声，也听见有人在喊你的名字。',
      choices: [
        { t: '顶上去', r: s => { s.add({ vit: -5, fame: 4, will: 3, arts: 3 }); s.flag('cg_charge'); if (s.risk(0.3)) { s.die('死在切尔诺伯格的街垒上'); return '你冲出去，然后一切都停了。'; } return '你们把履带声逼退了两条街。数人的时候，少了七个。'; } },
        { t: '边打边退到地下', r: s => { s.add({ fars: 4, will: 2 }); s.flag('cg_under'); return '你们退进地下管网。上面在烧，下面只有水声。'; } },
        { t: '放下武器，带人投降', r: s => { s.flag('cg_surrender'); s.add({ will: -3, fars: 2 }); return '你把武器堆在路口，举着手走出去。对面看了你很久。'; } }
      ]
    },
    {
      text: '第七天，城没挪开，天灾压了下来。石头在街上滚，玻璃像雨一样落。',
      choices: [
        { t: '带人往地基层跑', r: s => { s.add({ vit: -2, will: 3, fars: 2 }); s.expose(10); s.flag('cg_deep'); return '地基层挤满了人。有人在数还剩多少空气。'; } },
        { t: '回地面救人', r: s => { s.add({ vit: -4, fame: 4, arts: 2 }); s.expose(14); if (s.risk(0.25)) { s.die('死在天灾落下的切尔诺伯格'); return '你背出两个人，第三次没回来。'; } return '你从塌了一半的楼里背出四个人。第五个没能拉动。'; } },
        { t: '找还能动的车', r: s => { s.add({ fars: 3, know: 2 }); s.flag('cg_vehicle'); return '你们找到一辆还能动的运粮车。油箱只剩三分之一。'; } }
      ,
        { t: '走水管通道（你关过这边的总阀）', when: s => s.has('cg_water'), r: s => { s.add({ fars: 3, vit: 2 }); return '你记得这条通道。关了总阀之后，里面是干的。'; } }]
    },
    {
      text: '第十天，队伍只剩当初的三成。有人开始问你：我们到底在守什么。',
      choices: [
        { t: '说实话：不知道', r: s => { s.add({ will: 4, fame: 1 }); s.flag('cg_honest'); return '你说了不知道。没人走，反而有人笑了一下。'; } },
        { t: '说：守到有人来接', r: s => { s.add({ will: 2, fame: 2 }); s.flag('cg_wait'); return '你说了这句。后来没有人来。'; } },
        { t: '让他们自己选', r: s => { s.add({ will: 3, fars: 3 }); s.flag('cg_choose'); return '你把选择交出去。一半人走了，一半人留下。'; } }
      ]
    },
    {
      text: '第十四天，南边的封锁线松了一个口子。有人说是第三集团军让开的，也有人说只是没人在意。',
      choices: [
        { t: '连夜穿过去', r: s => { s.add({ vit: -3, fars: 4 }); s.flag('cg_breakout'); return '你们在夜里过线。回头时，城只剩下一个轮廓。'; } },
        { t: '留下来，等最后一批人', r: s => { s.add({ vit: -4, fame: 5, will: 3 }); s.expose(10); s.flag('cg_rearguard'); if (s.risk(0.3)) { s.die('留在切尔诺伯格断后'); return '你留下了。第三批人之后，没有第四批。'; } return '你等到了最后一批。天亮时，队伍里多了几十个不认识的人。'; } }
      ]
    },
    {
      text: '第二十一天，你们在一片焦黑的空地上停下来。有人问你接下来去哪。',
      choices: [
        { t: '往南，去新城', r: s => { s.place = '乡下'; s.flag('cg_south'); s.add({ will: 3 }); return '你们往南走。路上开始有人叫这地方「旧城」。'; } },
        { t: '留在这片废墟', r: s => { s.place = '乡下'; s.flag('cg_ruins'); s.add({ will: 2, fars: 2 }); return '你们没走。废墟里能捡的东西比想象的多。'; } },
        { t: '散了吧', r: s => { s.leaveCareer(); s.setCareer('流民', 0); s.add({ fars: 3 }); return '队伍散了。你最后一个走，把旗子折好塞进包里。'; } },
        { t: '把记下的名字一人分一份', when: s => s.has('cg_record'), r: s => { s.add({ will: 3, fame: 2, know: 1 }); return '你把纸拆开，一人一份。有人接过去，没说话，只是收好。'; } }
      ]
    }
  ]
};
