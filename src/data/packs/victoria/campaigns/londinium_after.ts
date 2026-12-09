import type { CampaignDef } from '../../../campaigns/types';
import { SERVING_CHOICES } from './shared';

export const londinium_after: CampaignDef = {
  id: 'londinium_after',
  name: '伦蒂尼姆·战后',
  intensity: 3,
  year: 1098,
  month: 12,
  perspOf: (career, s) => {
    if (career === '军人') return (s && s.has('retired')) ? 'veteran' : 'serving';
    if (career === '自救军') return 'veteran';
    if (['议员','文官'].includes(career)) return 'council';
    if (career === '商人') return 'trade';
    if (career === '学者') return 'mind';
    return null;
  },
  stages: [
    {
      text: '十二月，城里的仗打完了。萨卡兹的军队往边境撤了，城头上换了自己的旗。街上的废墟还没清完，配给站门口排着长队，宵禁还没撤。',
      choices: [
        { t: '去配给站排队', r: s => { s.add({vit:-1,will:2}); return '你排了一整天，领到半袋面。回家路上，看见有人蹲在废墟边上哭。'; } },
        { t: '去废墟里找还能用的东西', r: s => { s.add({wealth:2,fars:2,vit:-1}); return '你翻了两间塌了半边的屋子。找到一只没坏的锅。'; } },
        { t: '回自己原来的住处看看', r: s => { s.add({fars:2,will:2}); return '你的房子还在，窗玻璃碎了，门被人撬开过。你把门重新钉上。'; } },
      ],
      choicesBy: {
        serving: SERVING_CHOICES,
        veteran: [
          { t: '去营房报到', r: s => { s.add({will:2,fame:1}); return '营房里空了一半的床位。登记的人看了你一眼，说：先等着。'; } },
          { t: '去酒馆听退役兵的消息', r: s => { s.add({know:2,fars:2}); return '酒馆里坐满了穿旧军装的人。没人提番号，都在说抚恤和药。'; } },
        ],
        council: [
          { t: '去议会的临时办公处看看', r: s => { s.add({know:2,fame:1}); return '办公处设在旧王室出租的房子里。走廊上堆着没归完档的卷宗。'; } },
          { t: '先去见原来的同僚', r: s => { s.add({fars:2,know:2}); return '几个老同僚还在。他们问你：这次议会不会又散吧。'; } },
        ],
      }
    },
    {
      text: '十二月八日，临时公共卫生行政官梅杰女士去世。广播里说她是矿石病急性发作；同一天，哥伦比亚赤心医疗的埃利西奥到了伦蒂尼姆。药还是不够，疗养院挤满了人。',
      choices: [
        { t: '去临时物资办公室排队', r: s => { s.add({vit:-1,will:1,know:1}); return '队伍从门口排到了街角。窗口说号已经发完了。'; } },
        { t: '去黑市问价', r: s => { s.add({wealth:-3,know:2,fars:1}); if (s.risk(0.15)) { s.add({vit:-2}); return '你买到一盒抑制剂。回来路上被人跟了一段，你把盒子塞进衣里。'; } return '黑市的价钱比上个月又翻了一倍。你还是买了。'; } },
        { t: '去疗养院帮忙', r: s => { s.add({fame:2,will:2,vit:-2}); s.expose(6); return '疗养院里连走廊都摆着床。你帮着抬了一下午人。'; } },
      ],
      choicesBy: {
        serving: SERVING_CHOICES,
        veteran: [
          { t: '把配给让给伤员', r: s => { s.add({fame:2,will:3,vit:-1}); return '你把自己那份放了回去。旁边的人看了你一眼，没说什么。'; } },
          { t: '去疗养院找老战友', r: s => { s.add({fars:2,know:1}); if (s.risk(0.1)) { s.add({vit:-2}); return '你找到了两个，还有一个的床位已经空了。'; } return '你找到了老战友。他问你外面的仗打完了没有，你说打完了。'; } },
        ],
        council: [
          { t: '去查药物的账', r: s => { s.add({know:3,fame:1}); return '账上对不上的地方很多。你把能记的记了下来。'; } },
          { t: '去见赤心医疗的人', r: s => { s.add({know:2,fars:2,fame:1}); return '埃利西奥说话很快，满口都是流程和单据。你听着，觉得他至少是真想做事。'; } },
        ],
      }
    },
    {
      text: '十二月十五日，议会厅已经设在西涅塞德大堂。通缉令上多了一个名字：铣痕，罪名是药物与暴力；王冠案还没有并进来。',
      choices: [
        { t: '去看通缉令', r: s => { s.add({fars:2,know:1}); return '通缉令上画得不太像。围观的人说：她以前可不是这样的。'; } },
        { t: '装作没看见', r: s => { s.add({will:1,fars:1}); return '你绕开了告示栏。城里的事，你不太想掺和。'; } },
        { t: '回家', r: s => { s.add({will:1,wealth:1}); return '你回了家。外面的风声过了很久才停。'; } },
      ],
      choicesBy: {
        serving: SERVING_CHOICES,
        veteran: [
          { t: '去议会厅外等消息', r: s => { s.add({know:2,fars:2}); return '厅外的长椅上坐着人。有人低声说：这次公决，怕是又要死一个。'; } },
          { t: '去找铣痕', r: s => { s.add({fars:3,know:2,fame:-1}); if (s.risk(0.25)) { s.add({vit:-4}); return '你按传闻走到地下工厂附近。有人在暗处用弩指着你。'; } return '你见到了她。她问你为什么来。你说不上来。'; } },
        ],
        council: [
          { t: '去旁听公决', r: s => { s.add({know:3,fame:1}); return '你站在门外听。里面的人在念一份很长的名单，念到一半停了。'; } },
          { t: '去问药物案的人', r: s => { s.add({know:2,fars:2,fame:-1}); return '对方说：铣痕的事不归他们管；王冠的事，也不归。'; } },
        ],
      }
    },
    {
      text: '十二月二十一日，亚历山德莉娜议长在酒馆见了典范军的退役兵，拒绝了他们恢复建制的请求，但答应番号永久保留；同一天，她与替停工工厂请愿的工厂主马修争执，一拳打在他鼻梁上。城里开始分不清谁在替谁说话。',
      choices: [
        { t: '去酒馆听', r: s => { s.add({know:2,fars:1}); return '酒馆里挤满了穿旧军装的人。有人拍桌子，也有人一直不说话。'; } },
        { t: '去街上看看', r: s => { s.add({fars:2,will:1}); return '街口围了一圈人。你挤进去的时候，事情已经散了。'; } },
        { t: '留在家里', r: s => { s.add({will:1,wealth:1}); return '你留在家里。外面的声音一直响到天黑。'; } },
      ],
      choicesBy: {
        serving: SERVING_CHOICES,
        veteran: [
          { t: '去退役兵那边', r: s => { s.add({fame:2,will:3}); return '你站在人群里。有人问你：番号没了，我们还算什么。你答不上来。'; } },
          { t: '去议长那边', r: s => { s.add({know:3,fame:1,will:-1}); return '她坐在酒馆最里面。她说：维多利亚不能一直养着一支只会打仗的军队。'; } },
        ],
        council: [
          { t: '去议会处理争议', r: s => { s.add({know:3,fame:2}); return '会议开到半夜。结论是：先发抚恤，番号的事再议。'; } },
          { t: '去工人那边', r: s => { s.add({fars:2,know:2,fame:1}); return '工人把要求写在纸上。你看了很久，觉得每一条都不算过分。'; } },
        ],
      }
    },
    {
      text: '十二月二十二日，晚饭宣言在大堂外广播。王冠在演说进行到一半时被人从王座厅拿走。二十四日，黛安被带走；二十六日，她被判了死刑。格拉斯哥帮回到了诺伯特区。维多利亚宣布将会废除君主制；王位空悬的第二十七年，也快要到了。',
      choices: [
        { t: '留下来看看', r: s => { s.add({will:3,fame:1}); return '你留了下来。城里的告示换了新写法，日子还得过。'; } },
        { t: '回乡下', r: s => { s.place='温德米尔·乡下'; s.add({fars:3,will:2}); return '你回了乡下。城里的事，你是从报纸上看的。'; } },
        { t: '去诺伯特区', r: s => { s.place='伦蒂尼姆'; s.add({fars:2,will:2}); return '你去了诺伯特区。街口有人在挂新的牌子。'; } },
      ],
      choicesBy: {
        serving: SERVING_CHOICES,
        veteran: [
          { t: '去给林奇和死在城里的人点一盏灯', r: s => { s.add({will:4,fame:1}); return '你把灯放在墙根。旁边已经放了几盏，有些还亮着。'; } },
          { t: '去典范军的名册上找名字', r: s => { s.add({know:3,will:2}); return '名册很长。你找到自己的名字，也找到几个不在了的。'; } },
        ],
        council: [
          { t: '去新议会旁听', r: s => { s.add({know:3,fame:1}); return '新议会的第一场会开得很短。散会的时候，没人往外跑。'; } },
          { t: '收拾东西，离开伦蒂尼姆', r: s => { s.place='温德米尔·乡下'; s.add({fars:3,will:2}); return '你把能带走的都带走了。出城的时候，回头看了一眼城墙。'; } },
        ],
      }
    },
  ]
};
