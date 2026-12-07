import type { CampaignDef } from '../../../campaigns/types';

export const zerograd_taint: CampaignDef = {
  id: 'zerograd_taint',
  name: '泽尔格勒·新家园',
  intensity: 3,
  year: 1102,
  month: 1,
  stages: [
    {
      text: '列车到站的时候，有人发给你一张卡片，上面只有编号。安置房的墙是新的，床也是新的，桌上还有一盒没拆封的药。邻居说：这里管药、管饭，只要别问墙后面是什么。',
      choices: [
        { t: '先住下，把药吃了', r: s => { s.add({ vit: 2, will: 1 }); s.flag('zt_med'); return '药吃下去，咳得轻了些。你开始觉得这地方也许真的能住。'; } },
        { t: '去问墙后面是什么', r: s => { s.add({ know: 2, will: 2 }); s.flag('zt_ask'); return '没人回答。问第二遍的时候，对方把登记本翻了一页。'; } },
        { t: '把卡片上的编号刮掉', r: s => { s.flag('zt_nocard'); s.add({ fars: 3, will: 2 }); return '你把编号刮花。后来发药的人看了你一眼，还是给了。'; } }
      ],
      choicesBy: {
        labor: [
          { t: '先看药盒上的批号', r: s => { s.add({ know: 3, will: 1 }); s.flag('zt_batch'); return '批号是新的，可药的封口是旧的。你在厂里见过这种改封。'; } },
          { t: '去问住得久的人', r: s => { s.add({ know: 2, fame: 1, fars: 1 }); return '住了三个月的人说：别问墙，问了就换房间。'; } },
          { t: '把药留着不吃', r: s => { s.add({ fars: 2, know: 1 }); if (s.risk(0.1)) { s.add({ vit: -3 }); return '你没吃。第三天开始发热。'; } return '你把药压在枕头下。没人查。'; } }
        ],
        margin: [
          { t: '先摸清这栋楼的出口', r: s => { s.add({ fars: 3, vit: -1 }); s.flag('zt_exit'); return '你数了出口：两道门，一道被锁着。'; } },
          { t: '把卡片藏起来', r: s => { s.add({ fars: 2, will: 1 }); return '你把卡片塞进鞋里。'; } },
          { t: '跟着别人怎么做就怎么做', r: s => { s.add({ will: 1, know: 1 }); return '你看别人排队、吃药、睡觉。你也一样。'; } }
        ]
      }
    },
    {
      text: '住了几天，你发现隔壁的女人在洗一件外套，洗得很用力。她说她妹妹得了「怪病」，不是矿石病，是另一种——医生纳杰日达也说不清。',
      choices: [
        { t: '去诊所帮忙', r: s => { s.add({ know: 2, will: 2 }); s.expose(5); s.flag('zt_clinic'); return '诊所里排到门外。纳杰日达医生一个人看两百个人，说话还是很慢。'; } },
        { t: '帮她把外套烧了', r: s => { s.add({ will: 2, fars: 1 }); s.flag('zt_coat'); return '外套在炉子里烧出一股甜味。她看着火，一句话没说。'; } },
        { t: '离那家人远一点', r: s => { s.add({ fars: 2, will: -2 }); return '你搬到了走廊另一头。夜里还是能听见那女孩在咳。'; } }
      ]
    },
    {
      text: '又过了几天，安置房开始点名。点到最后，有几个人没有应。发药的人说他们「转去别处治疗」了，名单上没有写去哪里。',
      choices: [
        { t: '去问转去哪了', r: s => { s.add({ know: 3, will: 2 }); s.flag('zt_traced'); return '问了三个人，得到三种说法。你记住了其中一个人的名字。'; } },
        { t: '把自己的卡片藏起来', r: s => { s.flag('zt_hide'); s.add({ fars: 3 }); return '你把卡片缝进衣里。第二天点名，念到你的编号时，你应了一声。'; } },
        { t: '跟着名单走', r: s => { s.flag('zt_wall'); s.add({ will: -2, know: 2 }); return '你跟到石墙门口。门开了一次，你看见里面排着的不是机器。'; } }
      ]
    },
    {
      text: '石墙里面，一层层排着的都是人，手背亮着。穿白衣服的人说这叫「能源开发」，说你们是自愿来的。你想起那张卡片，上面确实没有写「自愿」两个字。',
      choices: [
        { t: '把编号抄下来，带出去', r: s => { s.flag('zt_list'); s.add({ will: 4, know: 2 }); s.expose(6); return '你把编号抄在衬里。后来有人拿着同一份名单来找过你。'; } },
        { t: '想办法把门弄开', r: s => { s.flag('zt_break'); s.add({ vit: -4, fame: 3, will: 4 }); if (s.risk(0.3)) { s.die('死在泽尔格勒石墙里'); return '门开了，你没能出去。'; } return '门开了一条缝。有人挤出去了，也有人被踩在下面。'; } },
        { t: '闭上眼睛，等发药', r: s => { s.add({ will: -4, vit: -2 }); return '你闭上眼。药还是照发，只是剂量越来越小。'; } }
      ]
    },
    {
      text: '一月二十二日傍晚，城里乱了。有人在传：一支叫图林的队伍从接驳区进来了，带队的还是那个图林。也有人说：塔露拉在城里。',
      choices: [
        { t: '跟着图林的队伍走', r: s => { s.flag('zt_tulin'); s.flag('tulin'); s.add({ will: 3, fame: 2 }); s.leaveCareer(); s.setCareer('图林追随者', 0); return '你跟着队伍往城外走。她走路很快，说话很慢。'; } },
        { t: '留在安置房等人来', r: s => { s.add({ will: 2, fars: 2 }); return '你留在房间里。走廊上有人在敲每一扇门，说能走的都走。'; } },
        { t: '先去把孩子带出来', r: s => { s.add({ vit: -3, fame: 3, will: 3 }); s.expose(8); s.flag('zt_children'); return '你从三楼的房间里抱出来两个孩子。第三个没能找到。'; } }
      ]
    },
    {
      text: '下午，第一集团军的炮口抬起来了。他们说城里还有感染者，说要清干净。你正站在城外的坡上，看得见那面石墙。',
      choices: [
        { t: '把带出来的名单交出去', r: s => { s.flag('zt_public'); s.add({ will: 4, fame: 3 }); return '名单交出去的时候，有人问你怕不怕。你说怕，但更怕它烂在我身上。'; } },
        { t: '回头去找没出来的人', r: s => { s.add({ vit: -5, fame: 4 }); s.expose(12); if (s.risk(0.35)) { s.die('死在泽尔格勒的炮轰里'); return '你进去了，没出来。'; } return '你从坡下背回来一个人。他一直在说：里面还有人。'; } },
        { t: '把名字记住，活下去', r: s => { s.flag('zt_names'); s.add({ will: 3, know: 3 }); return '你把名字一个一个记住。有人说过，记住也是一种带走。'; } }
      ]
    }
  ]
};
