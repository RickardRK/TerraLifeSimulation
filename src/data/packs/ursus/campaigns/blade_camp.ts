import type { CampaignDef } from '../../../campaigns/types';

export const blade_camp: CampaignDef = {
  id: 'blade_camp',
  name: '圣骏堡·皇宫',
  intensity: 5,
  year: 1102,
  month: 2,
  stages: [
    {
      text: '皇宫被攻破的那一夜，你们守在阶前。纳斯塔霞的人从三个方向上来；沃尔金娜公爵的人没有拦，城门是从里面打开的。守阶的人本来就不够——开战之初，中央集团军就因为一份泄露的情报几乎全军覆没。有人问：皇帝还在里面吗。',
      choices: [
        { t: '按命令守住阶前', r: s => { s.add({ vit: -4, fame: 3, will: 4 }); s.flag('bc_hold'); if (s.risk(0.3)) { s.die('死在皇宫阶前'); return '你守着。后来阶前的砖都换了，没人记得是谁的血。'; } return '你们守到天亮。阶前的人少了一半。'; } },
        { t: '护送皇帝走', r: s => { s.add({ vit: -3, will: 3, fame: 2 }); s.flag('bc_escort'); return '你们护着车队往西去。皇帝在车里一直没说话。'; } },
        { t: '去找那个声音的来源', r: s => { s.add({ vit: -5, fame: 4, will: 5 }); s.flag('bc_seek'); if (s.risk(0.4)) { s.die('死在大殿的幻象里'); return '你找到了。它不在那里，可它的声音贴在你耳朵后面。'; } return '你们撞上了它的影响。有人开始朝自己人举刀，可它也被你们拖住了。'; } }
      ]
    },
    {
      text: '队伍里有人说：圣愚不是人。她本人不在这条街上，可她的声音从很多个方向来，像不止一张嘴在说话。宫外的人喊她「陛下」，宫里的人还叫她「殿下」。队伍里有人开始往后看。',
      choices: [
        { t: '咬住舌头，站住', r: s => { s.add({ vit: -2, will: 4 }); s.flag('bc_bite'); return '你咬到出血。血味让你清醒了一点。'; } },
        { t: '带人往地下撤', r: s => { s.add({ fars: 3, will: 2 }); s.flag('bc_under'); return '你们退进地下通道。上面还在响。'; } },
        { t: '冲上去', r: s => { s.add({ vit: -5, fame: 4, will: 4 }); if (s.risk(0.35)) { s.die('死在大殿的幻象里'); return '你冲上去。它不在那里。'; } return '你冲上去，砍中了空处。声音停了一瞬。'; } }
      ]
    },
    {
      text: '天亮时，宫里已经没有皇帝了。有人说他被内卫护着往西走，也有人说他什么都没带走。你们站在空殿里，身上的伤还在流血。',
      choices: [
        { t: '守着空殿', r: s => { s.add({ will: 4, fame: 1 }); s.flag('bc_empty'); return '你们守着。殿里没有别人，连旗都没人换。'; } },
        { t: '把武器放下，走出去', r: s => { if (s.career === '内卫') { s.add({ will: 2, fars: 1 }); s.flag('bc_waiting'); return '你仍然在阶前等候。刀没有「不干了」这一说，只有被收走，或者被留在雪里。'; } s.leaveToRefugee(); s.add({ will: 2, fars: 3 }); return '你把刀放在地上。门口的人看了你一眼，没拦。'; } },
        { t: '去找还活着的同僚', r: s => { s.add({ fame: 2, will: 3, vit: -2 }); return '你在偏殿找到两个人。他们问：皇帝呢。你说不知道。'; } }
      ]
    }
  ]
};
