import type { EventDef } from "../../../types";

/* 卡西米尔职业日常：不推进职级，只给每条职业线一个生活切面。 */
export const KZ_CAREER_DAILY: EventDef[] = [
  {
    id: 'kazimierz_knight_daily', w: 5, once: false, cooldown: 3,
    cond: s => s.country === '卡西米尔' && s.career === '骑士' && s.age >= 16,
    text: s => '赛前称重。你站在秤上，管事的看了数字，又看了看你，说：再轻一点，海报已经印出去了。',
    choices: [
      { t: '按他说的减', r: s => { s.add({vit:-1,fame:1,will:1}); return '你少吃了两天。上台的时候，腿有点软，但海报上的你很好看。'; } },
      { t: '上台前先吃一顿', r: s => { s.add({vit:1,will:2,fame:-1}); return '你照常吃了。称重的人摇头，观众没有看出来。'; } },
      { t: '去找队里的老骑士问', r: s => { s.add({know:2,fars:1}); return '老骑士说：他们卖的是你输的样子，不是你赢的样子。你记住了。'; } }
    ]
  },
  {
    id: 'kazimierz_justicar_daily', w: 5, once: false, cooldown: 3, climate: ['cold','temperate'],
    cond: s => s.country === '卡西米尔' && s.career === '军人' && s.age >= 18,
    text: s => '边境的哨塔换防。新来的兵问你，为什么乌萨斯人冬天不打过来。你说：因为他们的冬天比我们长。',
    choices: [
      { t: '带他认一遍界桩', r: s => { s.add({vit:1,know:2}); return '你带他走了一圈。界桩上的旧漆被雪磨掉了，你们重新描了一遍。'; } },
      { t: '让他自己看地图', r: s => { s.add({fars:1,will:1}); return '他把地图翻来覆去看了半天，最后问：这条线是谁画的？你没有答。'; } },
      { t: '回哨塔里烤火', r: s => { s.add({will:1,wealth:-1}); return '你们在哨塔里烤火。外面的风把旗子吹得一直响。'; } }
    ]
  },
  {
    id: 'kazimierz_company_daily', w: 5, once: false, cooldown: 3,
    cond: s => s.country === '卡西米尔' && s.career === '公司职员' && s.age >= 18,
    text: s => '周会。主管把上一季的报表投在墙上，问：为什么赞助收入涨了，利润没涨？没有人先开口。',
    choices: [
      { t: '说是执行成本', r: s => { s.add({know:2,will:1}); return '你说了。主管点点头，把成本那一栏圈了起来，让你下次再细讲。'; } },
      { t: '说是因为赔付', r: s => { s.add({fars:2,fame:1}); return '你提了赔付。会议室安静了一下，主管说：这个不在今天的议程里。'; } },
      { t: '不说话，等别人', r: s => { s.add({will:1,wealth:1}); return '你没有开口。会议开了两个小时，最后决定再开一次会。'; } }
    ]
  },
  {
    id: 'kazimierz_agent_daily', w: 5, once: false, cooldown: 3,
    cond: s => s.country === '卡西米尔' && s.career === '竞技经纪' && s.age >= 18,
    text: s => '你带着手下的骑士去拍赞助照。摄影师让他笑，他笑不出来；赞助商说，不笑也行，要“有故事感”。',
    choices: [
      { t: '让他按自己的样子拍', r: s => { s.add({fame:2,will:2}); return '照片登出来，评论说他“冷得像块铁”。赞助商加了一笔钱。'; } },
      { t: '教他怎么笑', r: s => { s.add({wealth:2,know:1,fame:-1}); return '他学会了。照片很好看，你看了一眼就移开了视线。'; } },
      { t: '把拍摄推掉', r: s => { s.add({will:2,wealth:-1}); return '你推掉了。赞助商换了个人拍，你的骑士多睡了一下午。'; } }
    ]
  },
  {
    id: 'kazimierz_merchant_daily', w: 5, once: false, cooldown: 3,
    cond: s => s.country === '卡西米尔' && s.career === '商人' && s.age >= 18,
    text: s => '关卡排队。前面的车被翻了三遍，轮到你的时候，管事只问了一句：货单上这个数，为什么比上次少？',
    choices: [
      { t: '解释损耗', r: s => { s.add({know:2,will:1}); return '你解释了。管事在本子上记了一笔，放你过去。'; } },
      { t: '塞一点钱', r: s => { s.add({wealth:-1,fame:1}); return '他收了，没有再看货单。后面的车开始按喇叭。'; } },
      { t: '掉头走旧道', r: s => { s.add({fars:2,wealth:-1}); return '你掉头。多走了一天，但货没有少。'; } }
    ]
  },
  {
    id: 'kazimierz_reporter_daily', w: 5, once: false, cooldown: 3,
    cond: s => s.country === '卡西米尔' && s.career === '记者' && s.age >= 16,
    text: s => '编辑部在等一条消息。主编说，今晚之前要有稿；广告部说，今晚之前不能有稿。两边都在看你。',
    choices: [
      { t: '先写，再说', r: s => { s.add({know:2,fame:1,will:1}); return '你写了。稿子放在主编桌上，广告部的人来看了两次。'; } },
      { t: '去现场再核一遍', r: s => { s.add({know:3,fars:1,vit:-1}); return '你跑到现场。回来的时候，稿子的开头已经不一样了。'; } },
      { t: '写一条不会得罪人的', r: s => { s.add({wealth:1,will:-1}); return '你写了一条谁都能发的。主编看了一眼，说：今天先这样。'; } }
    ]
  },
  {
    id: 'kazimierz_farmer_daily', w: 5, once: false, cooldown: 3,
    cond: s => s.country === '卡西米尔' && s.career === '农人' && s.age >= 16,
    text: s => '地里的水渠堵了。邻家说先修自己那段，领里的管事说等统一修。庄稼不等。',
    choices: [
      { t: '自己先挖', r: s => { s.add({vit:2,will:1}); return '你挖了一下午。水通了，邻家第二天也来挖自己那段。'; } },
      { t: '等领里来人', r: s => { s.add({will:-1,wealth:-1}); return '你等了三天。水退下去的时候，苗已经黄了一片。'; } },
      { t: '去找管事要人', r: s => { s.add({know:1,fame:1}); return '管事派了两个人。他们干到一半，被叫去修领里的路。'; } }
    ]
  },
  {
    id: 'kazimierz_spokesperson_daily', w: 5, once: false, cooldown: 3,
    cond: s => s.country === '卡西米尔' && s.career === '发言人' && s.age >= 18,
    text: s => '发布会前十分钟，稿子被退回来。上面用红笔把“事故”改成了“意外”，又在“死者”旁边画了一个问号。',
    choices: [
      { t: '照改', r: s => { s.add({fame:2,will:-1,wealth:1}); return '你照改了。发布会很顺，没有人追问那个问号。'; } },
      { t: '去问为什么', r: s => { s.add({know:2,fars:1}); return '你问了。对方说：你不需要知道为什么，只需要念得让人信。'; } },
      { t: '把稿子放下，不念了', r: s => { s.add({will:3,fame:-1}); return '你把稿子放在台上。台下等了一会儿，有人开始交头接耳。'; } }
    ]
  }
];
