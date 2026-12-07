import type { CampaignDef } from '../../../campaigns/types';

export const deep_pool_camp: CampaignDef = {
  id: 'deep_pool_camp',
  name: '塔拉·深池',
  intensity: 3,
  year: 1098,
  month: 8,
  stages: [
    {
      text: '你被派去城里的塔拉街区。任务是：认人、认路、认哪些人会开口。有人给你一张名单，名字旁边画着圈。',
      choices: [
        { t: '按名单走一遍', r: s => { s.add({ fars: 3, know: 2 }); s.flag('dp_walk'); return '你走了一天。名单上画圈的那几个，有两个已经搬走了。'; } },
        { t: '先去找旧识', r: s => { s.add({ fame: 2, will: 2 }); s.flag('dp_old'); return '你找到几个从前认识的人。他们请你喝了碗汤，问你还回不回去。'; } },
        { t: '把名单抄一份藏起来', r: s => { s.add({ fars: 3, will: 1 }); s.flag('dp_copy'); return '你把名单抄了一份，藏在只有你知道的地方。'; } }
      ]
    },
    {
      text: '集会上，讲话的人说：深池的火要烧穿那座虚假的庞然大物。台下有人喊，也有人只是看着。',
      choices: [
        { t: '跟着喊', r: s => { s.add({ fame: 3, will: 3 }); return '你喊了。喊完之后，手心是湿的。'; } },
        { t: '站后面听', r: s => { s.add({ fars: 2, know: 2 }); return '你站在后面。讲话的人说得很好，你在想的是别的事。'; } },
        { t: '去问下一步', r: s => { s.add({ know: 3, will: 1 }); s.flag('dp_ask'); return '你去问。对方说：等消息。'; } }
      ]
    },
    {
      text: '命令下来：那几天，塔拉街区要「先动起来」。具体怎么做，没人写在纸上。',
      choices: [
        { t: '照着做', r: s => { s.add({ vit: -3, fame: 3, will: 2 }); s.flag('dp_act'); if (s.risk(0.3)) { s.die('死在塔拉街区的行动里'); return '你们动了。对面比预想的快。'; } return '你们动了。街区被封了两天，之后谁也不再提。'; } },
        { t: '只做外围，不进去', r: s => { s.add({ fars: 3, will: 1 }); return '你在外围接应。里面的声音你听得很清楚。'; } },
        { t: '把消息透给街上的人', r: s => { s.add({ fame: -2, will: 4 }); s.flag('dp_leak'); return '你把消息透了出去。第二天，街上空了一半。'; } }
      ],
      choicesBy: {
        combat: [
          { t: '照着做，但只做一半', r: s => { s.add({ will: 2, fame: 1 }); s.flag('dp_half'); return '你带人砸了两扇门。第三扇你没砸。'; } },
          { t: '先去名单上的人家', r: s => { s.add({ fame: 2, will: 2, fars: 1 }); s.flag('dp_protect'); return '你先去了名单上那几家。能走的人，你先让他们走。'; } },
          { t: '去问「先动起来」到底是谁的命令', r: s => { s.add({ know: 3, will: 1 }); s.flag('dp_ask_order'); return '问到的回答是：上面。你再问哪一个上面，对方就不说了。'; } }
        ]
      }
    },
    {
      text: '城里在传，威灵顿公爵要宣布塔拉独立。街上已经有人提前挂了旗，也有人在收拾行李。',
      choices: [
        { t: '上街', r: s => { s.add({ fame: 3, will: 2 }); s.flag('dp_street'); return '街上全是人。有人哭，有人笑，也有人只是站着。'; } },
        { t: '回去复命', r: s => { s.add({ will: 2, know: 2 }); return '你回去复命。上头说：这只是开始。'; } },
        { t: '把袖标收起来', r: s => { s.leaveCareer(); s.setCareer('流民', 0); s.add({ fars: 3, will: 1 }); return '你把袖标收进包里。走出很远才敢回头。'; } }
      ]
    }
  ]
};
