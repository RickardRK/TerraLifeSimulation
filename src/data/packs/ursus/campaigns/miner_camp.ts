import type { CampaignDef } from '../../../campaigns/types';

export const miner_camp: CampaignDef = {
  id: 'miner_camp',
  name: '远北·矿工',
  intensity: 4,
  year: 1101,
  month: 10,
  onEnd: (s) => { s.flag('miner_camp_done'); },
  stages: [
    {
      text: '队伍沿着铁路往圣骏堡走。人越走越多，粮越走越少。带队的说：到了城下就有人接应。',
      choices: [
        { t: '走在队伍前面', r: s => { s.add({ will: 3, fame: 2 }); s.flag('mc_front'); return '你走在前面。回头时，队伍长得看不到尾。'; } },
        { t: '留下照看走不动的人', r: s => { s.add({ will: 4, vit: -2 }); s.flag('mc_rear'); return '你把走不动的人一个一个劝上车。车是借的，随时可能被要回去。'; } },
        { t: '去找吃的', r: s => { s.add({ fars: 3, vit: -1 }); s.flag('mc_food'); return '你带着几个人去附近的村子换粮。换回来的比要回来的多。'; } }
      ]
    },
    {
      text: '半夜，队伍后面起了火。有人放火烧了给过粮的村子。带队的把人叫到一起，说：这不是我们干的。',
      choices: [
        { t: '跟着去追放火的人', r: s => { s.add({ vit: -2, fame: 3, will: 2 }); s.flag('mc_pursue'); if (s.risk(0.2)) { s.die('死在追人的路上'); return '你们追到天亮。最后找到的是几具尸体。'; } return '你们把人抓住了。带队的看了很久，说：交给村子。'; } },
        { t: '留在队伍里安抚', r: s => { s.add({ will: 3, fame: 2 }); return '你在队伍里走了一夜。有人在哭，有人在骂。'; } },
        { t: '带着自己的人离开', r: s => { s.leaveCareer(); s.setCareer('流民', 0); s.place = '乡下'; s.add({ fars: 3, will: 1 }); return '你带着自己的人往南走。后来的事你是听说的。'; } }
      ]
    },
    {
      text: '在涅瓦湖边，队伍停下来。前面是集团军的阵地，炮口已经抬起来了。带队的把矿灯举过头顶。',
      choices: [
        { t: '跟着他往前', r: s => { s.add({ vit: -6, fame: 5, will: 5 }); s.flag('mc_charge'); s.flag('strike_martyr'); if (s.risk(0.45)) { s.die('死在涅瓦湖边的矿工队伍里'); return '你往前走，然后就没有然后了。'; } return '你们冲过去了。活着的人不到一半，可消息传出去了。'; } },
        { t: '把矿灯放下，往回走', r: s => { s.leaveCareer(); s.setCareer('流民', 0); s.place = '乡下'; s.add({ fars: 4, will: -2 }); return '你把矿灯放在地上，转身往南。没有一个人骂你。'; } },
        { t: '从侧面的冰面绕过去', r: s => { s.add({ fars: 4, vit: -3, will: 2 }); s.place = '乡下'; s.flag('mc_scatter'); s.flag('strike_scatter'); return '你带着十几个人从冰上绕。冰裂了两次，最后一次没人掉下去。'; } }
      ]
    }
  ]
};
