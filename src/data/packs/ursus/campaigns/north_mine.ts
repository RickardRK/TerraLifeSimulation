import type { CampaignDef } from '../../../campaigns/types';

export const north_mine: CampaignDef = {
  id: 'north_mine',
  name: '远北中心矿区',
  intensity: 3,
  year: 1101,
  month: 10,
  stages: [
    {
      text: '矿区的住宿区空着，门大多没锁。比你们先到的是一支罗德岛小队：带仪器的那个年轻干员蹲在污染区边上，说仪器全失灵了，测不出范围。有人说这里离萨米还隔着三分之一个乌萨斯，可空气里的味道不对。',
      choices: [
        { t: '先去住宿区看看', r: s => { s.add({ fars: 2, know: 2 }); s.flag('nm_dorm'); return '屋里的饭还摆在桌上，冻住了。有人走得很急。'; } },
        { t: '跟着设备走', r: s => { s.add({ know: 3, fars: 1 }); s.flag('nm_device'); return '设备走到一片空地上就不动了。那个年轻干员敲了两下，骂了一句。'; } },
        { t: '沿矿道往下走', r: s => { s.add({ vit: -2, fars: 2 }); s.expose(8); s.flag('nm_shaft'); return '矿道里有风。风是从下面上来的。'; } }
      ],
      choicesBy: {
        labor: [
          { t: '去看通风井还在不在转', r: s => { s.add({ know: 3, fars: 1 }); s.flag('nm_vent'); return '通风井的扇叶卡住了。你知道该往哪儿砸。'; } },
          { t: '在矿道口找班次牌', r: s => { s.add({ know: 2, will: 1 }); return '班次牌停在十天前。最后一批人下井之后，没有上来换班的记录。'; } },
          { t: '去住宿区找留下的东西', r: s => { s.add({ fars: 2, know: 2 }); return '你找到几本日志，字迹越来越潦草。'; } }
        ],
        mind: [
          { t: '把仪器上的读数抄下来', r: s => { s.add({ know: 3, fars: 2 }); s.flag('nm_read'); return '读数一直在跳，只有几个数停着不动。你把它们抄在本子上。'; } },
          { t: '去翻研究所留下的记录', r: s => { s.add({ know: 4, fars: 1 }); s.flag('nm_scout'); return '研究所的墙是新的，门是从里面锁的。窗户上贴着纸。'; } },
          { t: '先问清楚幸存者见过什么', r: s => { s.add({ know: 2, will: 2 }); return '他们说得零碎：白色的东西，会走，会发光。你记下了这几个词。'; } }
        ]
      }
    },
    {
      text: '污染区的边界看不见。罗德岛的人说，仪器失灵最麻烦的地方不是测不到，是你不知道自己什么时候已经走进去了。',
      choices: [
        { t: '照原路退回', r: s => { s.add({ fars: 2, will: 1 }); return '你退回去，把脚印留在雪上。'; } },
        { t: '继续往前，找研究站', r: s => { s.add({ vit: -3, know: 3 }); s.expose(12); if (s.risk(0.25)) { s.die('死在远北的污染区里'); return '你往前走，越走越安静。然后就没有然后了。'; } return '你找到一处研究站的残骸。记录本还在，字被水泡过。'; } },
        { t: '就地扎营，等风停', r: s => { s.add({ vit: 1, will: 2 }); return '你们支起帐篷。风刮了一夜。'; } }
      ]
    },
    {
      text: '矿道深处有人在说话。是幸存者，也可能是别的东西。他们听见你们的声音，停了一下，又开始说。',
      choices: [
        { t: '回话', r: s => { s.add({ will: 3, fame: 2, vit: -2 }); s.flag('nm_answer'); return '你们对上话了。是矿上的工人，十几个人，靠着通风口活到现在。'; } },
        { t: '先看清是什么', r: s => { s.add({ fars: 3, know: 2 }); return '你们贴着墙看。是人，瘦得不像人。'; } },
        { t: '绕开', r: s => { s.add({ fars: 2, will: -1 }); return '你们绕开了。后面的声音一直跟着，直到你们走出矿道。'; } }
      ]
    },
    {
      text: '出矿区的时候，研究所方向起了火。罗德岛的人说那不是他们点的。有人说，里面的东西最好别再有人去找。',
      choices: [
        { t: '带幸存者往外走', r: s => { s.add({ will: 3, fame: 2, vit: -2 }); s.flag('nm_lead'); return '你带着他们走了两天。有人没能走完。'; } },
        { t: '去研究所看一眼', r: s => { s.add({ know: 3, vit: -3 }); s.expose(10); if (s.risk(0.3)) { s.die('死在研究所的火里'); return '你进去看了一眼。火烧得比你想的快。'; } return '你看见一排编号的门。门后面有东西。'; } },
        { t: '把坐标报上去', r: s => { s.add({ know: 2, fame: 1, will: 2 }); s.flag('nm_report'); return '你把坐标写在报告上。批注只有两个字：暂缓。'; } }
      ]
    }
  ]
};
