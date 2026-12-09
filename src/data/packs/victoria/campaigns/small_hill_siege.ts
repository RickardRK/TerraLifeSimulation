import type { CampaignDef } from '../../../campaigns/types';

export const small_hill_siege: CampaignDef = {
  id: 'small_hill_siege',
  name: '小丘郡·驻军',
  intensity: 4,
  year: 1097,
  month: 9,
  stages: [
    {
      text: '驻军在小丘郡已经待了快十年。城不大，靠农业和几个轻工把人养着，平时没多少外人来——直到深池的人出现。',
      choices: [
        { t: '照常巡逻', r: s => { s.add({ fars: 2, vit: 1 }); s.flag('shp_patrol'); return '你们照常巡逻。街上的人看你们的眼神和以前不太一样。'; } },
        { t: '去查那批源石制品', r: s => { s.add({ know: 2, fars: 2 }); s.flag('shp_check'); return '仓库里的账对不上。管事的说只是记错了，你不信。'; } },
        { t: '写报告，请求增援', r: s => { s.add({ know: 3 }); return '报告递上去了。回话是：先按现状处置。'; } }
      ]
    },
    {
      text: '上头说深池先动了手。他们熟悉每一条巷子，你们不熟。通讯断了以后，能听见的只有零星的交火声和喊声。后来是炮击。灰落下来，街上的人开始咳；有人手背上起了不该有的结晶。',
      choices: [
        { t: '守住街口', r: s => { s.add({ vit: -3, fame: 3, will: 2 }); s.flag('shp_hold'); if (s.risk(0.3)) { s.die('死在小丘郡的街口'); return '你们守到天黑。最后一个人倒下的时候，街口还在你们手里。'; } return '你们守住了。增援来的时候，街上已经没有活人了。'; } },
        { t: '带人撤向旧塔', r: s => { s.add({ fars: 3, vit: -2 }); s.flag('shp_tower'); return '你们退到旧卸货塔。从塔顶能看见地块外的情况。'; } },
        { t: '去找失踪的通讯兵', r: s => { s.add({ fame: 2, will: 3 }); if (s.risk(0.25)) { s.die('死在小丘郡的巷子里'); return '你找到他的发报机，没找到人。'; } return '你把人带回来了。他手里还攥着没发完的电文。'; } }
      ]
    },
    {
      text: '深池把抓到的军官带走了，其中一个据说是队长。剩下的命令是：无论如何，把情报送出去。',
      choices: [
        { t: '自己去送', r: s => { s.add({ vit: -3, fame: 3, will: 3 }); s.flag('shp_run'); if (s.risk(0.3)) { s.die('死在小丘郡的封锁线上'); return '你带着电文往外跑，跑到一半就听见后面有人追上来。'; } return '你跑出去了。电文交上去的时候，纸已经被汗浸透了。'; } },
        { t: '掩护别人去送', r: s => { s.add({ fame: 2, will: 2, vit: -2 }); s.flag('shp_cover'); return '你留下掩护。跑出去的是个年轻的通讯兵。'; } },
        { t: '烧掉电文，带人躲起来', r: s => { s.add({ fars: 3, will: -1 }); return '你烧了电文。三天后你们才出来，那时候小丘郡已经不是原来的样子了。'; } }
      ]
    },
    {
      text: '事后，官方对外宣布：小丘郡事件是一场军队演习事故。所有受伤和生病的平民都得到了赔偿和安置——至少文件里是这么写的。',
      choices: [
        { t: '照文件写报告', r: s => { s.add({ know: 2, wealth: 1, will: -2 }); s.flag('shp_report'); return '你照文件写了。写完把笔放下，坐了很久。'; } },
        { t: '把看见的写下来，另存一份', r: s => { s.add({ will: 3, fame: -1 }); s.flag('shp_truth'); if (s.risk(0.15)) { s.add({ fame: -3 }); return '那份东西被人发现了。你被调去了一个很远的驻地。'; } return '你另存了一份。放在谁也不会去翻的旧档案里。'; } },
        { t: '申请调离小丘郡', r: s => { s.place = '温德米尔·乡下'; s.add({ fars: 2, will: 1 }); return '调令批下来了。你走的时候，城门口还在查证件。'; } }
      ]
    }
  ]
};
