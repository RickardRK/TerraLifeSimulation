import type { CampaignDef } from '../../../campaigns/types';

export const zerograd: CampaignDef = {
  id: 'zerograd',
  name: '泽尔格勒',
  intensity: 4,
  year: 1102,
  month: 1,
  stages: [
    {
      text: '一月二十日，你们连奉命进入泽尔格勒。城里很干净，干净得不像有几十万人住着。命令上说：维持秩序，协助清点。',
      choices: [
        { t: '按命令守路口', r: s => { s.add({ will: 2, vit: -1 }); s.flag('zg_gate'); return '你们守了一天。进出的人都有卡片，卡片上没有名字。'; } },
        { t: '跟着工兵下地下层', r: s => { s.add({ fars: 3 }); s.flag('zg_under'); return '地下层比上面暖和。墙是新的，门也是新的，都从外面锁。'; } },
        { t: '去找旧同僚打听', r: s => { s.add({ know: 3, fame: 1 }); s.flag('zg_info'); return '你找到一个当年的班长。他说：别问，问就是「能源开发」。'; } }
      ]
    },
    {
      text: '当天下午，石墙那边传来持续的震动。有人说是机器，有人说是别的。上头把你们连调过去警戒。',
      choices: [
        { t: '去石墙警戒', r: s => { s.add({ vit: -2, will: 2 }); s.flag('zg_wall'); return '墙很高，看不见里面。震动一下一下，很规律。'; } },
        { t: '把守卫换到外围', r: s => { s.add({ fars: 2, fame: 2 }); s.flag('zg_pull'); return '你把岗哨往外挪了三十米。有人问为什么，你说视野好。'; } },
        { t: '申请调离', r: s => { s.add({ know: 2, will: -1 }); s.flag('zg_leave_req'); return '申请递上去了。批不批，要等。'; } }
      ]
    },
    {
      text: '傍晚，一支队伍从接驳区方向过来，打头的是个女人。有人低声说：那是图林。',
      choices: [
        { t: '按命令拦下', r: s => { s.add({ will: 2, fame: -1 }); s.flag('zg_block'); return '你们把路封了。她把证件递过来，你看了一眼，放行。'; } },
        { t: '装作没看见', r: s => { s.add({ fars: 3, will: 2 }); s.flag('zg_let'); return '你把队伍往边上带了一步。她走过去时看了你一眼。'; } },
        { t: '跟着他们走一段', r: s => { s.add({ fars: 3, fame: 2 }); s.flag('zg_follow'); return '你换了便装，跟在他们后面进了主城区。'; } }
      ]
    },
    {
      text: '第二天，炮声。第一集团军的炮口抬起来的时候，你们还在城里。命令：撤到第二道防线，掩护平民。',
      choices: [
        { t: '掩护平民先走', r: s => { s.add({ vit: -3, fame: 4, will: 3 }); s.flag('zg_cover'); if (s.risk(0.3)) { s.die('死在泽尔格勒的炮火里'); return '你把人送出去了，自己没走成。'; } return '你们把人送到城外。回头看，城的半边已经平了。'; } },
        { t: '先保住自己的连', r: s => { s.add({ will: 1, fame: -2 }); s.flag('zg_self'); return '你们撤得很快。名单上写的是「按令转移」。'; } },
        { t: '带人去石墙', r: s => { s.add({ vit: -4, fame: 3, arts: 3 }); s.expose(8); s.flag('zg_wall2'); if (s.risk(0.35)) { s.die('死在石墙内部'); return '你进去了，没出来。'; } return '你们在石墙里看见的东西，后来没人愿意写进报告。'; } }
      ]
    },
    {
      text: '同一阵子，你们被派去城东的诊所协助「转移」。医生叫纳杰日达，她把病历本抱在怀里，说这些人的病不是传染病，是粉尘——是从石棺那边来的。没人接她的话。',
      choices: [
        { t: '把病历本收走', r: s => { s.flag('zg_records'); s.add({ know: 3, will: -2 }); return '你收走了病历本。她看着你，没有拦。'; } },
        { t: '让她留着，回去报告说没有', r: s => { s.flag('zg_doctor'); s.add({ will: 3, fame: 1 }); return '你说诊所里没有需要转移的人。报告交上去，没人核。'; } },
        { t: '问她墙后面是什么', r: s => { s.add({ know: 3, will: 2 }); return '她没有直接回答，只说：墙后面是石棺。送进去的人，被当成燃料。然后就不说了。'; } }
      ]
    },
    {
      text: '一月二十二日下午，你们到了石墙。门是从外面锁的，里面有人。带队的说：这里的东西叫「感染者资源」，清点完就能走。',
      choices: [
        { t: '照单清点', r: s => { s.flag('zg_count'); s.add({ will: -3, know: 2 }); return '你数到第四排就不数了。名单上写的是编号，不是名字。'; } },
        { t: '把门打开', r: s => { s.flag('zg_open'); s.add({ vit: -3, fame: 3, will: 4, arts: 2 }); if (s.risk(0.2)) { s.die('死在泽尔格勒石墙的门前'); return '门开了。里面的人往外跑，你被挤在门框上。'; } return '门开了。里面的人往外跑，没有一个回头看你是谁。'; } },
        { t: '退到外面抽烟', r: s => { s.add({ fars: 2, will: 1 }); return '你在墙外站了半小时。里面的声音你听不清，也不想听清。'; } }
      ]
    },
    {
      text: '一月二十二日傍晚，城已经不用再守了。上头说：清点，收队。',
      choices: [
        { t: '照实写报告', r: s => { s.flag('zg_report'); s.add({ know: 3, will: 3, fame: 2 }); return '你写了看见的。报告交上去，再没下文。'; } },
        { t: '写一份能过关的', r: s => { s.add({ know: 2, wealth: 1 }); return '你写「一切按计划进行」。第二个月，你升了一级。'; } },
        { t: '把名单抄一份带走', r: s => { s.flag('zg_leak'); s.add({ will: 4, fame: -1 }); return '你把名单折好放进靴筒。出城的时候没人查。'; } }
      ]
    }
  ]
};
