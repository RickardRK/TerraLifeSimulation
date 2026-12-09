import type { EventDef } from '../../../../../../types';
import { inYears } from '../../../../../core/cond';
import { VICTORIA_RETREAT_PLACE } from '../../../../../world/victoria';

export const VIC_CAREER_COURT: EventDef[] = [
{
    id:'sarkaz_born_choice', w:9, once:true, pri:2,
    cond:s => s.country==='维多利亚' && s.race.n==='萨卡兹' && inYears(1097, 1098)(s) && s.age>=15,
    text:s => '王庭的人在街上招人，说萨卡兹该回自己人的队伍里；同一条街上，自救军的人也在贴名单，说这座城不分种族，只分谁还活着。两边都在看你。',
    choices:[
      { t:'跟王庭走', r:s => { s.leaveCareer(); s.setCareer('王庭军',0); s.flag('court_army'); s.place='伦蒂尼姆'; s.add({vit:2,will:2,fame:1}); return '你报了名。发下来的袖章是黑的，没有花纹。'; } },
      { t:'跟自救军走', r:s => { s.leaveCareer(); s.setCareer('自救军',0); s.flag('selfsave_member'); s.place='伦蒂尼姆'; s.add({will:3,fars:1}); return '你在名单上写了名字。登记的洛洛看了你一眼，说：欢迎。'; } },
      { t:'谁都不跟', r:s => { s.add({fars:3,will:1}); s.flag('sarkaz_alone'); return '你说你谁的人都不是。两边都没再问第二遍。'; } }
    ]
  },
{
    id:'court_forage', w:6, once:false,
    cond:s => s.country==='维多利亚' && s.career==='王庭军' && s.year<=1098 && s.age>=16,
    text:s => '上面要粮。你们这一队分到三个街区。带路的人说，塔拉人那一片好说话，维多利亚人那一片要硬一点。',
    choices:[
      { t:'先走塔拉人那一片', r:s => { s.add({will:1,fame:1}); return '那边的人把粮搬出来了，没说一句。'; } },
      { t:'按顺序来，谁都一样', r:s => { s.add({fame:2,will:2}); if (s.risk(0.2)) { s.add({vit:-3}); return '你在维多利亚人那一片碰了钉子，挨了一下。'; } return '你按顺序收。有人关门，你就站着等。'; } },
      { t:'能少收就少收', r:s => { s.add({will:2,fars:2}); s.flag('court_soft'); return '你少记了两袋。回去交差的时候，报的数字和单子对不上。'; } }
    ]
  },
{
    id:'court_kindred', w:6, once:false,
    cond:s => s.country==='维多利亚' && s.career==='王庭军' && s.year<=1098 && s.age>=16,
    text:s => '巡逻时遇到一队萨卡兹，不是王庭的人，是逃出来的。他们认识你身上的袖章，你也认识他们眼里的东西。',
    choices:[
      { t:'按规矩押走', r:s => { s.add({will:2,fame:1}); return '你把人押走了。路上没人说话。'; } },
      { t:'放他们走', r:s => { s.flag('court_mercy'); s.add({will:-2,fars:3}); return '你让开了半步。他们过去的时候，最后一个回头看了你一眼。'; } },
      { t:'问他们从哪来', r:s => { s.add({know:3,will:2}); s.flag('court_heard'); return '他们说了几个地名。你记住了，也记住了他们说话时的样子。'; } }
    ]
  },
{
    id:'court_aftermath', w:6, once:true, pri:1,
    cond:s => s.country==='维多利亚' && s.career==='王庭军' && s.year===1098 && s.month>=10 && s.age>=16 && (s.has('court_mercy') || s.has('court_soft')),
    text:s => s.has('court_mercy')
      ? '巡逻时你又路过那条街。有人从门缝里看你，没关门，也没出声。后来你在门口捡到一小袋盐。'
      : '上面查账，发现你那一队交的数目和单子对不上。问话的人没提名字，只把册子推过来。',
    choices:[
      { t:'把盐收下', r:s => { s.add({will:2,fame:1}); return '你把盐收进兜里。那天剩下的路，你走得很慢。'; } },
      { t:'把账补上', r:s => { s.add({wealth:-2,know:2,will:1}); return '你自己掏钱把差额填了。册子合上，没人再问。'; } },
      { t:'去找那个问话的人', r:s => { s.add({fars:2,fame:-1}); return '他说：这事到此为止。你听懂了。'; } }
    ]
  },
{
    id:'court_withdraw', w:8, once:true, pri:2,
    cond:s => s.country==='维多利亚' && s.career==='王庭军' && s.year===1098 && s.month>=10 && s.place==='伦蒂尼姆',
    text:s => '撤军的命令下来了：王庭的军队要离开伦蒂尼姆。有人跟着走，有人把徽记摘了，混进了城里。',
    choices:[
      { t:'跟着队伍撤', r:s => { s.leaveToRefugee(); s.place=VICTORIA_RETREAT_PLACE; s.add({will:2,fars:2}); return '你跟着队伍往边境走。走到一半，队伍就散了。'; } },
      { t:'留下来，把徽记摘了', roles:['noble'], r:s => { s.leaveToRefugee(); s.place='伦蒂尼姆'; s.add({will:3,know:2}); return '你把徽记扔进河里。城里的风一吹，谁也不知道你从前跟着谁。'; } },
      { t:'留下，等王庭回来', r:s => { s.add({will:2,fars:1}); return '你留在了城里。每天早上还是习惯往营房的方向看一眼。'; } }
    ]
  }
];
