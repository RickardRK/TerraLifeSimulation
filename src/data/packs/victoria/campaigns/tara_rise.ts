import type { CampaignDef } from '../../../campaigns/types';

export const tara_rise: CampaignDef = {
  id: 'tara_rise',
  name: '塔拉',
  intensity: 3,
  year: 1098,
  month: 9,
  stages: [
    {
      text: '消息是从银石崖那边传过来的，说威灵顿的旗子转向了。街坊在说：维多利亚的课本里，我们的城市几百年前还不叫这个名字。也有人说，说这些没用，工钱还是那么点。',
      choices: [
        { t: '跟着说这些', r: s => { s.add({ will: 2, fame: 1 }); s.flag('tr_talk'); return '你在酒馆里说了很久。有人听，也有人让你小声点。'; } },
        { t: '不掺和，去做工', r: s => { s.add({ wealth: 2, will: -1 }); return '你去上工。工头今天没提工钱的事，也就没人提。'; } },
        { t: '去听深池的人讲话', r: s => { s.add({ will: 3, fame: 2, know: 1 }); s.flag('tr_deep'); return '深池的人在广场上讲话。他们说要让塔拉人拿回自己的东西。'; } }
      ],
      choicesBy: {
        labor: [
          { t: '说：工钱的事，课本里没写', r: s => { s.add({ fame: 2, will: 2 }); return '你说完，几个人笑了。笑完还是得去做工。'; } },
          { t: '把祖辈的事讲给小辈听', r: s => { s.add({ know: 3, fame: 1 }); return '你讲了半宿。有人听着听着就睡着了。'; } },
          { t: '攒钱，准备走', r: s => { s.add({ wealth: 2, fars: 2 }); s.flag('tr_save'); return '你开始攒钱。每月存一点，谁也没告诉。'; } }
        ],
        margin: [
          { t: '打听哪儿能拿到通行证', r: s => { s.add({ fars: 3, know: 1 }); return '你打听到一个名字。那人收钱，也收人情。'; } },
          { t: '去城边看看能不走', r: s => { s.add({ fars: 2, vit: -1 }); return '城边的卡子加了一层。你退了回来。'; } },
          { t: '先找个地方住下', r: s => { s.add({ will: 1, wealth: -1 }); return '你租了半间屋。屋顶漏水。'; } }
        ],
        combat: [
          { t: '问清楚深池什么时候动手', r: s => { s.add({ know: 3, will: 2 }); return '对方说：等消息。你问：等到什么时候。他没答。'; } },
          { t: '把能打的人记下来', r: s => { s.add({ fars: 2, fame: 2 }); s.flag('tr_list'); return '你记了几个名字：退伍的、当过巡防的、会使弩的。'; } },
          { t: '先去把家里的人送到乡下', r: s => { s.add({ will: 3, fars: 1 }); return '你把人送走。回来的时候，城里已经贴了新告示。'; } }
        ]
      }
    },
    {
      text: '驻军进了街区，说要搜人。名单上都是塔拉人的名字。有人开始往城外送孩子。',
      choices: [
        { t: '把名单撕下来', r: s => { s.add({ will: 3, fame: 2 }); if (s.risk(0.25)) { s.die('死在小丘郡的墙根下'); return '你刚撕下来，后面就有人喊了一声。'; } return '名单没了，搜的人照样搜。'; } },
        { t: '把孩子送出城', r: s => { s.add({ will: 3, fame: 2, vit: -2 }); s.flag('tr_send'); return '你把两个孩子送到城外亲戚家。回来时街上已经空了。'; } },
        { t: '待在家里，别动', r: s => { s.add({ fars: 1, will: -2 }); return '你把门关好。外面响了很久。'; } }
      ]
    },
    {
      text: '深池在城里招人。他们说要打回伦蒂尼姆，说这次不一样。有人跟着走了，也有人留在街上看着。',
      choices: [
        { t: '跟着走', r: s => { s.add({ vit: 3, fame: 2, will: 2 }); s.flag('tr_join'); return '你跟着队伍走了。发下来的武器是旧的，但比没有强。'; } },
        { t: '留在城里', r: s => { s.add({ will: 2, know: 2 }); return '你留下了。街上的人越来越少，来来去去都是熟面孔。'; } },
        { t: '去问一句：打完之后呢', r: s => { s.add({ know: 3, fars: 2 }); return '没人回答你。有人说打完再说，也有人说打完就没有「之后」了。'; } }
      ]
    },
    {
      text: '消息传来：威灵顿公爵宣布塔拉独立。城里的塔拉人放了一夜的焰火，也有人关着窗。',
      choices: [
        { t: '上街去', r: s => { s.add({ fame: 3, will: 3 }); s.flag('tr_street'); return '街上全是人。有人哭，有人笑，有人只是站着。'; } },
        { t: '回家，把门关上', r: s => { s.add({ fars: 2, will: 1 }); return '你把门关上。外面热闹，你想的是下个月的账。'; } },
        { t: '去问独立了会怎样', r: s => { s.add({ know: 3, will: 2 }); return '你去问。有人说得清，有人说清了也没用。'; } }
      ]
    },
    {
      text: '独立的消息传开之后，日子没有立刻变。工钱没涨，驻军换了个番号。有人说这只是开始，也有人说这就是全部了。',
      choices: [
        { t: '留下来看看', r: s => { s.add({ will: 2, fame: 1 }); s.flag('tr_stay'); return '你留下了。新政府的告示换了三种写法，你只看懂最后一种：照旧干活。'; } },
        { t: '回乡下种地', r: s => { s.place = '温德米尔·乡下'; s.add({ fars: 2, vit: 2 }); return '你回了乡下。地还是那块地，租子换了个收的人。'; } },
        { t: '离开塔拉', r: s => { s.place = '港口城'; s.add({ fars: 3, wealth: -2 }); return '你走了。走的时候，城门口已经换了岗。'; } }
      ]
    }
  ]
};
