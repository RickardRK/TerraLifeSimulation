import type { CampaignDef } from '../../../campaigns/types';

export const parliament_vote: CampaignDef = {
  id: 'parliament_vote',
  name: '西涅塞德大堂',
  intensity: 2,
  year: 1098,
  month: 12,
  perspOf: career => ['议员', '文官'].includes(career) ? 'council' : null,
  stages: [
    {
      text: '晚饭宣言那天，西涅塞德大堂外面站满了人。亚历山德莉娜议长说：维多利亚将废除君主制。',
      choices: [
        { t: '在人群里听完', r: s => { s.add({will:3,fame:1}); return '你听完了。人群安静了一下，然后有人开始鼓掌。'; } },
        { t: '把演说记下来', r: s => { s.add({know:3,will:2}); return '你记了满满一页。有些话你记得比纸还清楚。'; } },
        { t: '先走，怕出事', r: s => { s.add({fars:3,will:1}); return '你先走了。身后传来一阵声音，你没有回头。'; } },
      ],
      choicesBy: {
        council: [
          { t: '列席听宣言', r: s => { s.add({know:3,fame:2,will:2}); return '你在席上。宣言念完，有人站起来，有人坐着没动。'; } }
        ]
      },
    },
    {
      text: '王冠在演说进行到一半时被人从王座厅拿走了。消息传出来的时候，街上没有人相信。',
      choices: [
        { t: '去大堂外面看看', r: s => { s.add({fars:2,know:1}); return '你去了。大堂外面站了很多人，没有人说话。'; } },
        { t: '先打听王冠的下落', r: s => { s.add({know:3,fars:1}); return '你打听到几个说法。没有一个说得清。'; } },
        { t: '回去做自己的事', r: s => { s.add({will:1,wealth:1}); return '你回去做自己的事。街上的人还在议论。'; } },
      ],
      choicesBy: {
        council: [
          { t: '去议会厅听', r: s => { s.add({know:3,fame:2,will:2}); return '议会厅里吵成一团。王冠案、废君主制、公爵的兵，全挤在同一张桌上。'; } }
        ]
      },
    },
    {
      text: '黛安被带上来的时候，大堂里没有人说话。亚历山德莉娜议长坚持按议会的判决办。',
      choices: [
        { t: '去旁听判决', r: s => { s.add({know:3,fame:1}); return '你站在门外听。里面的人说话很慢，像在念一份很长的名单。'; } },
        { t: '在人堆里问一句：这公平吗', r: s => { s.add({will:2,fame:1,know:1}); return '有人回答你，有人瞪你。最后谁也没有走。'; } },
        { t: '去街上看民众怎么说', r: s => { s.add({know:2,fars:2}); return '街上的人说得比里面直接。'; } },
      ],
      choicesBy: {
        council: [
          { t: '坐在席上听判决', r: s => { s.add({know:3,fame:2,will:2}); return '你坐在席上。判决念完，没有人鼓掌，也没有人敢先走。'; } }
        ]
      },
    },
    {
      text: '维多利亚废除了君主制。街上有人说这是开始，也有人说只是换了个说法。',
      choices: [
        { t: '留下来，看看会变成什么样', r: s => { s.add({will:3,know:2}); return '你留了下来。第二年春天，城里的旗子又换了一次。'; } },
        { t: '离开首都，回乡下', r: s => { s.place='温德米尔·乡下'; s.add({fars:3,will:2}); return '你回了乡下。城里的事，你是从报纸上看的。'; } },
        { t: '去做点实事', r: s => { s.add({fame:2,know:3,will:2}); return '你去做事。日子比演说长。'; } },
      ],
      choicesBy: {
        council: [
          { t: '收下新议程', r: s => { s.add({know:3,fame:2,will:2}); return '你手里多了一份新议程。上面的字还没有干。'; } }
        ]
      },
    },
  ]
};
