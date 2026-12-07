import type { CampaignDef } from '../../../campaigns/types';

export const chernobog_civil: CampaignDef = {
  id: 'chernobog_civil',
  name: '切尔诺伯格·城里',
  intensity: 4,
  year: 1096,
  month: 12,
  stages: [
    {
      text: '12 月 23 日早上，第一声爆炸把窗玻璃震成了粉。你下楼的时候，楼道的灯还亮着，只是没有再灭过——后来才知道整个动力区都停了。',
      choices: [
        { t: '往楼下跑，找人一起走', r: s => { s.add({ will: 2, fars: 2 }); s.flag('cc_group'); return '你敲了六户门。出来了四家，还有两家没人应。'; } },
        { t: '回家拿东西', r: s => { s.add({ wealth: 2, vit: -1 }); s.flag('cc_grab'); return '你回去拿了两袋面、一件厚外套，还有母亲的药盒。'; } },
        { t: '爬到楼顶看情况', r: s => { s.add({ fars: 3, know: 1 }); s.flag('cc_roof'); return '从楼顶往下看，东边亮，西边黑。烟是往北走的。'; } }
      ]
    },
    {
      text: '街口设了封锁线。军队站在那里，弩朝着地面，既不放箭，也不放人过去。队伍里有人开始骂，有人开始哭，有人把行李箱打开又合上。',
      choices: [
        { t: '排着队等放行', r: s => { s.add({ vit: -1, will: 2 }); s.flag('cc_queue'); return '你排了半天。前面的人被一个一个放过去，轮到你的那会儿，队伍动了。'; } },
        { t: '翻旁边的小巷绕过去', r: s => { s.add({ fars: 3, vit: -2 }); s.flag('cc_alley'); if (s.risk(0.2)) { s.die('死在切尔诺伯格的巷子里'); return '巷子塌了。'; } return '你从后巷绕过去。巷子里躺着的东西，你没细看。'; } },
        { t: '退回去，帮后面的人', r: s => { s.add({ fame: 3, will: 3 }); s.flag('cc_help'); return '你回头去扶一个老太太。她走得很慢，你说不急，其实很急。'; } }
      ]
    },
    {
      text: '邻居家的孩子不见了。女人在楼道里一户一户地敲，嗓子已经哑了。你想起早上看见那个孩子往东边跑，手里攥着一个铁皮盒子。',
      choices: [
        { t: '往东边找', r: s => { s.add({ vit: -3, fame: 3, will: 3 }); s.flag('cc_search'); if (s.risk(0.25)) { s.die('死在天灾落下的切尔诺伯格'); return '你往东走，烟把路盖住了。'; } return '你在一堵半塌的墙后面找到他。他抱着那个铁盒，说里面是他爸的照片。'; } },
        { t: '让她等，不要乱跑', r: s => { s.add({ know: 2, will: -2 }); s.flag('cc_wait'); return '她没听你的，还是往东走了。你没拦。'; } },
        { t: '先带自己家的人撤', r: s => { s.add({ fars: 3, will: 1 }); s.flag('cc_self'); return '你带着家里人往南。背后有人在喊一个名字，喊了很久。'; } }
      ]
    },
    {
      text: '第四天，城没挪开。天上那块云压得很低，颜色像烧过的铁。老人说这天该往地下走，年轻人不信，直到第一块石头落下来。',
      choices: [
        { t: '带人进地下管网', r: s => { s.add({ will: 3, fars: 2 }); s.expose(8); s.flag('cc_under'); return '地下很挤，但安静。有人在数还剩多少空气。'; } },
        { t: '留在楼上，堵死门窗', r: s => { s.add({ vit: -3, will: 2 }); s.expose(12); s.flag('cc_upstairs'); return '你们用床垫堵门。石头落下来的时候，整栋楼都在响。'; } },
        { t: '往收治区跑', r: s => { s.add({ know: 2, will: 3 }); s.expose(10); s.flag('cc_ward'); return '收治区的门锁着。你们把锁砸开了，里面的人和外面的人一样多。'; } }
      ]
    },
    {
      text: '第六天，水断了。有人从暖气片里放水，有人去河里挑。你手里还有半瓶水，楼下有孩子在哭。',
      choices: [
        { t: '把水给楼下的人', r: s => { s.add({ will: 4, fame: 2, vit: -2 }); s.flag('cc_water'); return '你下去分了水。回来时瓶子里只剩一口，你含着，没咽。'; } },
        { t: '留着，自己喝', r: s => { s.add({ vit: 2, will: -2 }); s.flag('cc_keep'); return '你喝了。嗓子舒服了一点，那点舒服让你难受了很久。'; } },
        { t: '带着人去找水源', r: s => { s.add({ vit: -2, fars: 3, fame: 2 }); s.flag('cc_find'); if (s.risk(0.15)) { s.die('死在切尔诺伯格的找水路线上'); return '你找到水了，也遇到了别的东西。'; } return '你们在一处地下水池找到水。有人先跪下去喝，然后所有人都跪下了。'; } }
      ]
    },
    {
      text: '一月，城终于不动了。清理队来了，登记名字，把人往新城送。册子很厚，写到你这页的时候，笔停了一下，问：职业。',
      choices: [
        { t: '照实说', r: s => { s.place = '乡下'; s.add({ will: 2, know: 1 }); return '你说了。他在最后一栏画了个符号，你没看懂那是什么意思。'; } },
        { t: '说自己什么也没干', r: s => { s.place = '乡下'; s.add({ fars: 2, will: 1 }); return '他说「无业」，写了一笔。那一笔让你在名单上变得轻了一点。'; } },
        { t: '留下来，在废墟里过', r: s => { s.place = '切尔诺伯格'; s.flag('left_reunion'); s.add({ will: 3, fars: 2 }); return '你没上那辆车。这里没有官府，也没有人管你叫什么。'; } }
      ]
    }
  ]
};
