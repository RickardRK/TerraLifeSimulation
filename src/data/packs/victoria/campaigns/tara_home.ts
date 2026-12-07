import type { CampaignDef } from '../../../campaigns/types';

export const tara_home: CampaignDef = {
  id: 'tara_home',
  name: '纳斯尔纱·还火（塔拉线）',
  intensity: 1,
  year: 1098,
  month: 11,
  stages: [
    {
      text: '夏末节前，送葬的队伍在城外集合。广场上的红龙雕像还没有完工，铁架下堆着锅碗和斧头。它的脸还没刻完，可城里的人都知道那要刻的是谁。守灵人抬着棺椁，棺椁上烧着紫火。他们只说一句：跟着走完，不出声，也别回头。',
      choices: [
        { t: '在城里找活干', r: s => { s.add({ wealth: 2, vit: 1 }); s.flag('th_work'); return '城里到处在修东西。招工的牌子挂了半条街，锤子声从早响到晚。'; } },
        { t: '去找失散的家人', r: s => { s.add({ will: 3, fars: 2 }); s.flag('th_family'); if (s.risk(0.15)) { s.add({ will: -2 }); return '你问了很多人。有人摇头，有人不说话，最后是一个孩子给你指了方向。'; } return '你找到了。他没认出你，先认出了你的口音。'; } },
        { t: '去城门口看看新旗', r: s => { s.add({ fame: 2, know: 1 }); s.flag('th_flag'); return '新旗挂在城门上。颜色很亮，风一吹就展开，像刚烧起来的东西。'; } }
      ]
    },
    {
      text: '街上没有笛声，也没有战鼓。守灵人唱起一首很旧的歌，词听不清，调子像从很远的地方回来。有人跟着哼，哼着哼着就忘了词。',
      choices: [
        { t: '跟着说', r: s => { s.add({ fame: 2, will: 2 }); s.flag('th_fire'); return '你跟着说了几句。旁边的人看了你一眼，点了点头。唱到后面，歌词已经不重要了。'; } },
        { t: '不接话', r: s => { s.add({ fars: 3, know: 1 }); return '你没接话。那个人自己说了下去，声音越来越低。'; } },
        { t: '去问那是什么', r: s => { s.add({ know: 3, will: -1 }); return '有人低声说了几句。你听懂了，也不完全懂。'; } }
      ]
    },
    {
      text: '还火仪式开始。火堆燃起来，守灵人把烛火摆在火边，说：把火还给死者。念悼词的是个年轻女人，稿子不是她写的。',
      choices: [
        { t: '去搭话', r: s => { s.add({ will: 3, fame: 1 }); s.flag('th_deep'); return '他们问你从哪儿来，做什么的。你说完，他们让你第二天再来。'; } },
        { t: '躲开', r: s => { s.add({ fars: 2, will: -1 }); return '你绕开了。后来听说他们那一晚带走了几个人。'; } },
        { t: '去报给城里的新官', r: s => { s.add({ wealth: 2, fame: -3 }); s.flag('th_inform'); return '新官记了你的名字，说以后有事还找你。'; } }
      ]
    },
    {
      text: '台阶上站着两个德拉克女人，都是白发。一个身上的紫火还旺着，一个刚从北边回来，衣角带着灰。谁也没有先开口。守灵人退到一边：两条红龙之间的事，他们不介入。',
      choices: [
        { t: '跟着喊', r: s => { s.add({ fame: 3, will: 3 }); return '你喊了。喊到嗓子哑，回家路上还在想那句话。'; } },
        { t: '站后面看', r: s => { s.add({ fars: 2, know: 2 }); return '你站在人群后面。前面的人在喊，后面的人在算明天的账。'; } },
        { t: '回家，把门关上', r: s => { s.add({ will: 1, fars: 2 }); return '你回了家。外面的声音一直响到很晚，后来停了。'; } }
      ]
    }
  ]
};
