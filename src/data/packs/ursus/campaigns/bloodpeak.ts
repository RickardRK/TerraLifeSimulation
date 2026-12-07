import type { CampaignDef } from '../../../campaigns/types';

export const bloodpeak: CampaignDef = {
  id: 'bloodpeak',
  name: '血峰',
  intensity: 5,
  year: 1072,
  month: 9,
  stages: [
    {
      text: '集团军群在荒原上排开。上头说，东国人的防线一天就破了，你们是第二梯队。',
      choices: [
        { t: '按命令压上去', r: s => { s.add({fame:2,vit:-2,will:2}); return '你跟着队伍往前走。前面的人已经开始跑了，方向是反的。'; } },
        { t: '先带人修工事', r: s => { s.add({fars:2,know:2,vit:1}); return '你们挖了半天。后来这道工事只多撑了一小时。'; } },
        { t: '拦住传令兵，问前面到底怎么了', r: s => { s.add({know:3,fars:1}); return '传令兵说了三个字：没守住。然后就走了。'; } },
      ]
    },
    {
      text: '第一道防线没了。传令的人换了三拨，最后一拨说：往西走，能走多少算多少。',
      choices: [
        { t: '收拢散兵，一起走', r: s => { s.add({fame:3,will:3,vit:-2}); if (s.risk(0.2)) { s.die('死在血峰的溃退里'); return '你来回跑了三趟。第四趟的时候，雪塌了下来。'; } return '你收拢了三十几个人。他们跟在你后面，没人说话。'; } },
        { t: '跟着人流跑', r: s => { s.add({fars:3,vit:1}); return '你跑得比谁都快。跑到天黑，身边已经没有认识的人了。'; } },
        { t: '留下来掩护伤员', r: s => { s.add({will:4,fame:2,vit:-3}); if (s.risk(0.25)) { s.die('死在血峰的雪地里'); return '你把人拖到一半，东国人追上来了。'; } return '你拖出来两个人。第三个太重了，你松了手。'; } },
      ]
    },
    {
      text: '雪化了一层，露出下面一层。再化一层，又露出下面一层。收尸队一年来两次。',
      choices: [
        { t: '把军牌都收起来', r: s => { s.add({know:2,will:3,vit:-1}); return '你收了一袋军牌。后来它们被装进一个箱子，箱子没有名字。'; } },
        { t: '按命令把尸体埋了', r: s => { s.add({will:2,fame:1,vit:-2}); return '你们埋了三天。第四天，新的雪盖上来，就什么也看不出来了。'; } },
        { t: '什么也不做，回去复命', r: s => { s.add({fars:2,will:-1}); return '你回去了。报告上写「已完成清理」，没有人再问。'; } },
      ]
    },
    {
      text: '皇帝一年后死了。军务处的册子上，你们这一仗被写成「战略转移」。',
      choices: [
        { t: '把真实经过写下来', r: s => { s.add({know:3,will:3,fame:-2}); return '你写了十二页。册子收上去，再没发回来。'; } },
        { t: '照着「战略转移」签字', r: s => { s.add({wealth:2,will:-2}); return '你签了。补发的军饷不多，但够家里过一冬。'; } },
        { t: '把番号和名字抄一份，藏起来', roles:['soldier'], r: s => { s.add({know:2,will:2,fars:1}); return '你抄了一份。很多年后，有人拿着它来问你：这上面有没有我父亲。'; } },
      ]
    },
  ]
};
