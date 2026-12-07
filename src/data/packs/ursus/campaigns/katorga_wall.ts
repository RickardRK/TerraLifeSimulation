import type { CampaignDef } from '../../../campaigns/types';

export const katorga_wall: CampaignDef = {
  id: 'katorga_wall',
  name: '卡托加·墙外',
  intensity: 3,
  year: 1101,
  month: 12,
  stages: [
    {
      text: '十二月二十四日，舞会照办。卡托加区那边封了路，说是为了「安全」。',
      choices: [
        { t: '去卡托加看看', r: s => { s.add({will:2,fars:1}); s.place='圣骏堡'; return '你往卡托加走。越走人越多，没人说话。'; } },
        { t: '留在厂里等消息', r: s => { s.add({wealth:1,know:1}); return '你留下了。消息一条比一条坏。'; } },
        { t: '回家，把门关好', r: s => { s.add({will:1,fars:2}); return '你把门关好。外面响了一夜。'; } },
      ]
    },
    {
      text: '卡托加区的封锁又紧了一层：墙加高了，门口架起重弩，进出都要名单。无缚者同盟的人在巷子里发名单，住在这里的人还没搬完。',
      choices: [
        { t: '把名单撕下来', r: s => { s.add({will:3,fame:2}); if (s.risk(0.25)) { s.die('死在卡托加的墙下'); return '你刚撕下来，后面就有人喊了一声。'; } return '名单没了，搜的人照样搜。'; } },
        { t: '把孩子送出城', r: s => { s.add({will:3,fame:2,vit:-2}); return '你把两个孩子送到城外亲戚家。回来时街上已经空了。'; } },
        { t: '去帮人搬东西', r: s => { s.add({fame:2,will:2,vit:-2}); return '你搬了一天。东西比人多，人也比东西沉。'; } },
      ]
    },
    {
      text: '一月三日，墙外堆起东西来——那是伊戈尔大帝的雕像，被推倒了，砸成几块。一个叫索尼娅的学生在前面喊号子，第一批人踩着雕像往上爬。',
      choices: [
        { t: '踩着雕像往上爬', r: s => { s.add({vit:-4,will:4,fame:3}); if (s.risk(0.3)) { s.die('死在卡托加的墙下'); return '你挤到一半，墙塌了一截。'; } return '你从缺口挤进去。里面的人扶着你的手，把你往里拽。'; } },
        { t: '在下面递工具', r: s => { s.add({vit:-3,will:3}); return '你在下面递工具。手被磨破了很多次，天黑时已经不听使唤。'; } },
        { t: '带人去砸另一边的锁', r: s => { s.add({know:2,fars:3,fame:2}); return '你们砸开一扇侧门。门后面是一整条街的人。'; } },
      ]
    },
    {
      text: '天亮的时候，封锁线退了一点。墙上的口子被撑大了，人一批批往外走。',
      choices: [
        { t: '带人往外冲', r: s => { s.add({vit:-3,fame:4,will:3}); if (s.risk(0.2)) { s.die('死在卡托加突围'); return '你冲在最前面。前面是空的，后面也是。'; } return '你们冲了出去。数人的时候，少了一半。'; } },
        { t: '留下来组织撤退', r: s => { s.add({will:4,fame:3,vit:-2}); return '你是最后一批出去的。回头看了一眼，那边已经没灯了。'; } },
        { t: '把名单和档案带出去', r: s => { s.add({know:4,will:3,fame:2}); return '你抱着那摞纸跑。后来它们被抄了很多份。'; } },
      ]
    },
  ]
};
