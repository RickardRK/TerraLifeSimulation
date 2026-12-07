import type { CampaignDef } from '../../../campaigns/types';

export const karatown: CampaignDef = {
  id: 'karatown',
  name: '卡拉顿',
  intensity: 2,
  year: 1097,
  month: 11,
  stages: [
    {
      text: '你推门进了夏栎小姐的店。店里能给的只有一块炸鳞肉、一碗寡淡的土豆汤、一杯没什么味道的果酒。角落里有几个人在小声说话，说的是议会。',
      choices: [
        { t: '去店里坐一会儿', r: s => { s.add({ will: 2, vit: 1 }); s.flag('kt_shop'); return '你在角落坐下。有人在小声说议会的事，说了几句就停了。'; } },
        { t: '直接回家睡觉', r: s => { s.add({ vit: 2 }); return '你回了家。锅炉的声音隔着两条街还能听见。'; } },
        { t: '去社区看看', r: s => { s.add({ fars: 2, know: 1 }); s.flag('kt_community'); return '感染者社区里什么都有：修鞋的、卖药的、替人写信的。'; } }
      ],
      choicesBy: {
        labor: [
          { t: '进去要一碗汤，坐到换班', r: s => { s.add({ vit: 2, will: 1 }); return '汤是淡的，但热。你坐到换班的人陆续进来。'; } },
          { t: '把防护设备洗干净再交班', r: s => { s.add({ vit: -1, know: 2 }); return '你洗了很久。水是黑的。'; } },
          { t: '跟人换下一班', r: s => { s.add({ wealth: 1, will: 1 }); return '你把班换了。明天连着上两班。'; } }
        ],
        margin: [
          { t: '去社区蹭个铺位', r: s => { s.add({ fars: 2, wealth: -1 }); return '社区里有空铺。没人问你从哪儿来。'; } },
          { t: '打听谁被带走了', r: s => { s.add({ know: 3, will: 1 }); return '你打听到两个名字，都是厂里的。'; } },
          { t: '把值钱的东西藏在身上', r: s => { s.add({ fars: 1, wealth: 2 }); return '你把东西缝进衣里。走路的时候不敢快走。'; } }
        ],
        mind: [
          { t: '去听议会那场辩论', r: s => { s.add({ know: 3, fame: 1 }); s.flag('kt_debate'); return '你听了两个小时。提案没过，但有人开始记那个术师的名字。'; } },
          { t: '把告示抄下来', r: s => { s.add({ know: 2, will: 1 }); return '你抄了三张告示，日期都写清楚。'; } },
          { t: '去找写传单的人', roles:['student'], r: s => { s.add({ fame: 2, know: 2 }); return '你找到一个油印的小房间。里面的人问你会不会写字。'; } }
        ]
      }
    },
    {
      text: '夜里保安在追一个小偷，追进了感染者社区。他们边走边骂，说今天就是把这里掀个底朝天也要把人揪出来。',
      choices: [
        { t: '把那个人藏起来', r: s => { s.add({ will: 3, fame: 1, vit: -2 }); s.flag('kt_hide'); if (s.risk(0.25)) { s.add({ vit: -4, wealth: -2 }); return '保安搜到了你家门口。你挡着，挨了两下。'; } return '你把人塞进柴房。保安转了两圈，走了。'; } },
        { t: '站远点看', r: s => { s.add({ fars: 2, will: -1 }); return '你站在街对面。最后保安队长说算了，人散了。'; } },
        { t: '给保安指路', r: s => { s.add({ wealth: 1, fame: -3 }); s.flag('kt_point'); return '你指了。第二天，社区里的人看你的眼神变了。'; } }
      ]
    },
    {
      text: '议会在讨论一份关于感染者的议案。提的人是个年轻的术师，说话很快，把在座的人一个个都得罪了。散会时她骂了一句：那帮议员根本就是一群蠢货。',
      choices: [
        { t: '去听下一场', r: s => { s.add({ know: 3, fame: 1 }); s.flag('kt_council'); return '你又去听了一场。提案还是没过，但有人开始记她的名字。'; } },
        { t: '在门口发传单', roles:['student'], r: s => { s.add({ fame: 2, will: 2 }); if (s.risk(0.15)) { s.add({ fame: -3 }); return '传单被没收了，你被带到一边问了半小时。'; } return '你发了两百张。有人接了，有人绕开。'; } },
        { t: '不关心，回去上工', r: s => { s.add({ wealth: 1, will: -1 }); return '你回去上工。议案的事，你是从别人嘴里听说的。'; } }
      ]
    },
    {
      text: '城外四十公里的荒地上有一场葬礼。主持的是从高多汀来的德鲁伊，来的人不多，大多是感染者。她说：他骗过了死亡，夺走了它唾手可得的胜利。',
      choices: [
        { t: '去送一程', r: s => { s.add({ will: 3, know: 2, vit: -1 }); s.flag('kt_funeral'); return '你站在荒地边上。太阳升起来，这只是泰拉荒地上一次平凡的葬礼。'; } },
        { t: '帮着挖坑', r: s => { s.add({ vit: -3, will: 2, fame: 1 }); return '你挖了很久。土是硬的，下面是石头。'; } },
        { t: '没去', r: s => { s.add({ fars: 1, wealth: 1 }); return '你没去。那天你照常上工，锅炉照常响。'; } }
      ]
    },
    {
      text: '年底，整合运动的人从骸骨荒原那边过来，带着一车土豆。他们说：一辆房车里就能种出这么多。有人问那技术叫什么，他们说不清。',
      choices: [
        { t: '跟他们走', r: s => { s.leaveCareer(); s.setCareer('整合运动', 0); s.flag('reunion'); s.add({ will: 3, fame: 2 }); return '你跟着他们走了。车斗里全是土豆，坐着不硌人。'; } },
        { t: '留下来，把技术学下来', r: s => { s.add({ know: 4, wealth: 1 }); s.flag('kt_farm'); return '你跟着学了半个月。他们走了，你留下了。'; } },
        { t: '留下，什么也不变', r: s => { s.add({ will: 1, fars: 1 }); return '你留下了。第二天照常上工。'; } }
      ]
    }
  ]
};
