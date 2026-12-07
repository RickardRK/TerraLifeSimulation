import type { CampaignDef } from '../../../campaigns/types';

export const sarkaz_retreat: CampaignDef = {
  id: 'sarkaz_retreat',
  name: '萨卡兹大撤军',
  intensity: 3,
  year: 1098,
  month: 10,
  stages: [
    {
      text: '撤退令下来了。营地里有人在烧东西，也有人坐着不动。上头说：能走的都走，走不了的留下。',
      choices: [
        { t: '收拾东西，跟着撤', r: s => { s.add({ fars: 2, will: 1 }); s.flag('sr_go'); return '你把能带的都塞进包里。带不走的，堆在门口。'; } },
        { t: '留下断后', r: s => { s.add({ vit: 2, will: 3, fame: 2 }); s.flag('sr_rear'); if (s.risk(0.35)) { s.die('死在伦蒂尼姆的断后阵地上'); return '你留下了。后来的事，你没能看见。'; } return '你带了十几个人断后，最后撤出来七个。'; } },
        { t: '自己走，不跟他们', r: s => { s.add({ fars: 4, will: 1 }); s.flag('sr_alone'); return '你一个人走。队伍里没人拦你，也没人看你。'; } }
      ]
    },
    {
      text: '撤退要用「生命脊椎」——那些巨大的骸骨。伤员、老人、孩子，一个个往上抬。抬的人手不够，抬上去的位子也不够。',
      choices: [
        { t: '先把伤员抬上去', r: s => { s.add({ vit: -2, will: 3, fame: 2 }); s.flag('sr_lift'); return '你抬了二十几个。有一个在背上就没气了，你还是把他抬了上去。'; } },
        { t: '只带自己人', r: s => { s.add({ will: -2, fars: 2 }); return '你只带了自己那一队。别人的伤员在下面喊，你没回头。'; } },
        { t: '留下来照看走不了的', r: s => { s.add({ will: 4, fame: 3, vit: -3 }); s.flag('sr_stay'); if (s.risk(0.4)) { s.die('留在伦蒂尼姆，再没有离开'); return '你留下了。留下的人，大多没有后来。'; } return '你留下了，把他们挪到能挡风的地方。等你想走的时候，队伍已经远了。'; } }
      ]
    },
    {
      text: '队伍沿着河走。河面上漂着东西，河岸上的土是黑的。有人说：这片地已经浸满了血。',
      choices: [
        { t: '继续跟着走', r: s => { s.add({ will: 2, fars: 1 }); return '你跟着走。谁也没说话，只有骸骨的关节在响。'; } },
        { t: '去河边洗把脸', r: s => { s.add({ vit: -1, know: 2 }); s.expose(6); return '你蹲下去。水面上的倒影不是你想看的样子。'; } },
        { t: '回头看一眼城', r: s => { s.add({ will: 3, know: 2 }); s.flag('sr_look'); return '你回头看了一眼。城还在那儿，只是不再是你们的了。'; } }
      ]
    },
    {
      text: '河边有人在收尸，是一个年轻的萨卡兹姑娘。她把尸体一具具摆好，动作很轻。旁边的人没有说她的名字。',
      choices: [
        { t: '过去帮她', r: s => { s.add({ vit: -2, will: 3, fame: 2 }); s.flag('sr_help'); return '你帮她摆了一下午。她说了句谢谢，声音很小。'; } },
        { t: '搜一搜有没有能用的东西', r: s => { s.add({ wealth: 2, will: -3 }); s.flag('sr_loot'); return '你从几具尸体上找到了干粮和一把刀。她看着你，没有说话。'; } },
        { t: '走开', r: s => { s.add({ fars: 2, will: -1 }); return '你走开了。风把味道一直送到很远。'; } }
      ]
    },
    {
      text: '天快亮的时候，队伍停在一片空地上。有人说要往西走，有人说散了吧。你手里还攥着出发时带的东西。',
      choices: [
        { t: '跟着队伍往西', r: s => { s.flag('sr_west'); s.add({ fars: 3, will: 2 }); return '你跟着往西走。走出很远，才有人开始说话。'; } },
        { t: '留下来，换个名字', r: s => { s.place = '乡下'; s.add({ fars: 4, will: 1 }); s.flag('sr_rename'); return '你留下了。名字换了，过去的事也就不提了。'; } },
        { t: '回伦蒂尼姆', r: s => { s.place = '伦蒂尼姆'; s.leaveCareer(); s.setCareer('流民', 0); s.add({ vit: -2, will: 3, fame: 1 }); s.flag('sr_back'); return '你往回走。城门口查得很严，你把旧徽记留在城外。'; } }
      ]
    }
  ]
};
