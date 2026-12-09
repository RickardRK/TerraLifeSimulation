import type { CampaignDef } from '../../../campaigns/types';

export const steam_knight: CampaignDef = {
  id: 'steam_knight',
  name: '圣王会西部大堂',
  intensity: 5,
  year: 1098,
  month: 10,
  stages: [
    {
      text: '十月的伦蒂尼姆，各方的人都在往圣王会西部大堂前赶。城里的旗子已经换过几轮。',
      choices: [
        { t: '跟着队伍往大堂走', r: s => { s.add({will:2,fame:2}); return '你跟着走。街上的人比你想的多。'; } },
        { t: '先去工坊看看还有没有甲胄', r: s => { s.add({know:3,fars:1}); return '工坊里还剩两副甲胄。一副是坏的，一副没有主人。'; } },
        { t: '把家里人安置好', r: s => { s.add({fars:2,will:2}); return '你把家里人送到城外。回来时，城门已经关了半边。'; } },
      ]
    },
    {
      text: '食腐者之王站在战场中央。他走过的地方，地面像被吃掉了一层。',
      choices: [
        { t: '从侧面压上去', r: s => { s.add({vit:-4,fame:4,will:3}); if (s.risk(0.35)) { s.die('死在圣王会西部大堂前'); return '你从侧面压上去。地面塌了。'; } return '你们压上去。他没退，但也没有再往前。'; } },
        { t: '掩护典范军的人', r: s => { s.add({fame:3,will:4,vit:-2}); return '你掩护他们过去。回头的时候，旗子已经插上了。'; } },
        { t: '去把不能打的人带出来', r: s => { s.add({fame:2,will:3,vit:-3}); return '你带出来十几个人。有一个人一直在找自己的孩子。'; } },
      ]
    },
    {
      text: '最后的蒸汽骑士在战斗中倒下。有人喊了一声，整个阵地都静了一下。',
      choices: [
        { t: '把甲胄的旗子接过来', r: s => { s.add({fame:4,will:3,vit:-2}); return '你接过旗子。旗子比想象中重。'; } },
        { t: '冲上去补位', r: s => { s.add({vit:-4,fame:3,will:3}); if (s.risk(0.35)) { s.die('死在大堂前的缺口'); return '你冲上去。缺口合上了，你没有出来。'; } return '你补上缺口。后面的人跟着上来了。'; } },
        { t: '把倒下的人拖回来', r: s => { s.add({will:4,fame:2,vit:-2}); return '你拖回来两个人。第三个太重了。'; } },
      ]
    },
    {
      text: '旗子降下来的时候，城里安静了很久。战争结束了。',
      choices: [
        { t: '留在城里，看看后面会怎样', r: s => { s.add({will:3,fame:2}); return '你留了下来。城里的告示换了新的写法。'; } },
        { t: '回部队复命', roles:['soldier'], r: s => { s.add({wealth:2,fame:1,will:2}); return '你回去复命。册子上的名字，有人被圈了起来。'; } },
        { t: '离开伦蒂尼姆', r: s => { s.place='温德米尔·乡下'; s.add({fars:3,will:2}); return '你走了。走出很远，还能看见城头的烟。'; } },
      ]
    },
  ]
};
