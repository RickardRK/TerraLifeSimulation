import type { EventDef } from "../../../types";
import { atPlace, careerIn } from "../../core/cond";

/* 卡西米尔职业线：每条线一个主题，T1→T2→T3 是同一矛盾的三个阶段。 */
export const KZ_CAREER_LINES: EventDef[] = [
  /* 竞技骑士：名声与身体 */
  {
    id: 'kazimierz_knight_t1b', w: 5, once: true, pri: 2,
    cond: s => s.country === '卡西米尔' && s.career === '骑士' && !s.has('kz_knight_t1') && s.age >= 16,
    text: s => '你已经签在竞技场名下了。管事的把名册翻到你的那一页，说：从今天起，输赢都算你自己的。',
    choices: [
      { t: '签下名字', r: s => { s.flag('kz_knight_t1'); s.add({fame:2,vit:1}); return '你签了。名册上你的名字下面，还空着很多行。'; } },
      { t: '再问一句分成', r: s => { s.flag('kz_knight_t1'); s.add({know:2,wealth:1}); return '管事说：先打，打完再谈。你记住了这句话。'; } }
    ]
  },
  {
    id: 'kazimierz_knight_t2', w: 6, once: true, pri: 2,
    cond: s => s.country === '卡西米尔' && s.career === '骑士' && s.careerTier <= 1 && s.has('kz_knight_t1') && s.year - (s.careerSince || s.year) >= 2,
    text: s => '赞助商把合同推到你面前：接下来三场，你要赢得漂亮，但不能赢得太快。观众买的是悬念，不是比分。',
    choices: [
      { t: '签，按剧本来', r: s => { s.flag('kz_knight_t2'); s.setCareerTier(1); s.add({wealth:3,fame:4,will:-1}); return '你签了。第三场你在最后一回合“险胜”，看台站起来的时候，你知道那不是给你的。'; } },
      { t: '不签，真打', r: s => { s.flag('kz_knight_t2'); s.setCareerTier(1); s.add({fame:2,will:3,vit:-2}); return '你把合同推回去。下一场你被打断了肋骨，但没人再说你靠剧本。'; } }
    ]
  },
  {
    id: 'kazimierz_knight_t3', w: 6, once: true, pri: 2,
    cond: s => s.country === '卡西米尔' && s.career === '骑士' && s.careerTier >= 1 && s.has('kz_knight_t2') && s.year - (s.careerSince || s.year) >= 10,
    text: s => '骑士协会要给你封号。同一天，医生看着你的片子说，再打下去，这条腿保不住。封号仪式和退役申请放在同一张桌上。',
    choices: [
      { t: '接受封号，再打一场', r: s => { s.setCareerTier(2); s.add({fame:6,wealth:2,vit:-4}); return '你接受了封号。最后一场你赢了，谢幕时没人看出你站不稳。'; } },
      { t: '拒绝封号，直接退', r: s => { s.retireCareer('退役'); s.add({will:4,fame:-2,wealth:-1}); return '你没有去仪式。第二天，竞技场换了新的海报。'; } },
      { t: '把封号让给队里年轻人', r: s => { s.setCareerTier(2); s.add({fame:2,will:2}); return '你把名字从封号名单上划掉，换成队里那个年轻人的。协会的人看了你很久。'; } }
    ]
  },

  /* 征战骑士：命令与边境 */
  {
    id: 'kazimierz_justicar_t1', w: 6, once: true, pri: 2, careerEntry: true,
    cond: s => s.country === '卡西米尔' && s.age >= 18 && s.age <= 26 && (!s.career || s.career === '军人') && atPlace(['卡瓦莱利亚基','茨沃涅克'])(s),
    text: s => '监正会征召征战骑士。报名处的人不问你想不想去，只问你家里有没有人替你在骑士团说过话。',
    choices: [
      { t: '报名，去边境', r: s => { s.flag('kz_justicar_t1'); s.setCareer('军人',0); s.add({vit:2,will:2}); return '你被编进边境的队。第一个月，你学会在风里认路，也学会不问命令从哪来。'; } },
      { t: '不去，留在城里', r: s => { s.add({will:2,fars:1}); return '你没有报名。征兵的人把你的名字划掉，没有多问。'; } }
    ]
  },
  {
    id: 'kazimierz_justicar_t2', w: 6, once: true, pri: 2,
    cond: s => s.country === '卡西米尔' && s.career === '军人' && s.careerTier <= 1 && s.has('kz_justicar_t1') && s.year - (s.careerSince || s.year) >= 2,
    text: s => '茨沃涅克要入城。命令说，城里有人在替乌萨斯走私军械，搜。当地管事把一份名单递给你，名单上有一半是老人。',
    choices: [
      { t: '按名单搜', r: s => { s.flag('kz_justicar_t2'); s.setCareerTier(1); s.add({fame:3,will:-2}); return '你搜完了。名单上的人被带走，城门口的旧旗子第二天换了。'; } },
      { t: '只查军械，不碰名单', r: s => { s.flag('kz_justicar_t2'); s.setCareerTier(1); s.add({will:3,fame:-1}); return '你把名单压下来。上面的人来问过一次，你说没找到证据。'; } }
    ]
  },
  {
    id: 'kazimierz_justicar_t3', w: 6, once: true, pri: 2,
    cond: s => s.country === '卡西米尔' && s.career === '军人' && s.careerTier >= 1 && s.has('kz_justicar_t2') && s.year - (s.careerSince || s.year) >= 4,
    text: s => '大骑士长的军令和骑士团长的命令对不上。一个要你守边境，一个要你回大骑士领。传令的人站在门外，等你选一边。',
    choices: [
      { t: '执行大骑士长的军令', r: s => { s.setCareerTier(2); s.add({will:4,fame:2}); return '你留在边境。骑士团长的人以后再没给你送过信。'; } },
      { t: '跟骑士团长回大骑士领', r: s => { s.setCareerTier(2); s.add({fame:3,wealth:1,will:-1}); return '你回了大骑士领。监正会没有追究，但你的名字从边境名册上消失了。'; } },
      { t: '把两份命令都压下来', r: s => { s.flag('kz_justicar_refused'); s.retireCareer('退役'); s.add({will:5,fame:-1}); return '你谁也没跟。交出兵牌的时候，传令的人看了你一眼，什么也没说。'; } }
    ]
  },

  /* 公司：预算与责任 */
  {
    id: 'kazimierz_company_t1', w: 6, once: true, pri: 2, careerEntry: true,
    cond: s => s.country === '卡西米尔' && s.age >= 18 && (!s.career || s.career === '公司职员') && atPlace(['卡瓦莱利亚基','茨沃涅克'])(s),
    text: s => '公司招文员。主管把一叠报销单放在你桌上，说：先把这些对一遍，能报的报，不能报的让它自己消失。',
    choices: [
      { t: '照规矩办', r: s => { s.flag('kz_company_t1'); s.setCareer('公司职员',0); s.add({know:2,will:1}); return '你把能报的挑出来。主管看了一眼，说你做得太慢，但没错。'; } },
      { t: '先看谁的名字在上面', r: s => { s.flag('kz_company_t1'); s.setCareer('公司职员',0); s.add({know:3,fars:1}); return '你先看名字。有三张单子属于同一位董事，你把它们放在最下面。'; } }
    ]
  },
  {
    id: 'kazimierz_company_t2', w: 6, once: true, pri: 2,
    cond: s => s.country === '卡西米尔' && s.career === '公司职员' && s.careerTier <= 1 && s.has('kz_company_t1') && s.year - (s.careerSince || s.year) >= 2,
    text: s => '特锦赛的赞助案要你批。预算只够一个项目：骑士团的训练场，还是联合会的转播权。两个董事都在等你的签字。',
    choices: [
      { t: '批训练场', r: s => { s.flag('kz_company_t2'); s.setCareerTier(1); s.add({fame:1,know:2,wealth:-1}); return '你批了训练场。转播权那边的人以后再没请你喝过酒。'; } },
      { t: '批转播权', r: s => { s.flag('kz_company_t2'); s.setCareerTier(1); s.add({wealth:3,fame:2}); return '你批了转播权。赞助商在包厢里鼓掌，训练场的屋顶漏了一冬。'; } }
    ]
  },
  {
    id: 'kazimierz_company_t3', w: 6, once: true, pri: 2,
    cond: s => s.country === '卡西米尔' && s.career === '公司职员' && s.careerTier >= 1 && s.has('kz_company_t2') && s.year - (s.careerSince || s.year) >= 4,
    text: s => '工业事故的赔偿单送到你桌上。董事会的意思是：算成设备故障。死者家属已经签了保密协议，还差一个公司代表的签字。',
    choices: [
      { t: '签，按设备故障结案', r: s => { s.setCareerTier(2); s.add({wealth:4,fame:2,will:-2}); return '你签了。赔偿很快到账，家属没有再出现。'; } },
      { t: '不签，要求重查', r: s => { s.flag('kz_company_refused'); s.add({will:4,fame:-1,wealth:-2}); return '你没有签。董事会把你调去管仓库，事故报告换了个人签。'; } }
    ]
  },

  /* 经纪行：签约与背叛 */
  {
    id: 'kazimierz_agent_t1', w: 6, once: true, pri: 2, careerEntry: true,
    cond: s => s.country === '卡西米尔' && s.age >= 18 && (!s.career || s.career === '竞技经纪') && atPlace(['卡瓦莱利亚基','茨沃涅克'])(s),
    text: s => '经纪行招跑腿。老板说，这行不看你会不会打，看你会不会在骑士还没出名的时候，先把他签下来。',
    choices: [
      { t: '去训练场蹲新人', r: s => { s.flag('kz_agent_t1'); s.setCareer('竞技经纪',0); s.add({fars:2,know:1}); return '你在训练场蹲了半个月，签下一个没人要的年轻人。老板说，你眼光还行。'; } },
      { t: '先给老板跑合同', r: s => { s.flag('kz_agent_t1'); s.setCareer('竞技经纪',0); s.add({know:2,wealth:1}); return '你跑了一个月合同。你知道了这行真正的价码，不在合同上。'; } }
    ]
  },
  {
    id: 'kazimierz_agent_t2', w: 6, once: true, pri: 2,
    cond: s => s.country === '卡西米尔' && s.career === '竞技经纪' && s.careerTier <= 1 && s.has('kz_agent_t1') && s.year - (s.careerSince || s.year) >= 2,
    text: s => '你签的那个年轻人在训练里伤了膝盖。大俱乐部想趁现在把他买走，价格够你换一间办公室。留下他，你可能什么都拿不到。',
    choices: [
      { t: '卖掉，换办公室', r: s => { s.flag('kz_agent_t2'); s.setCareerTier(1); s.add({wealth:5,fame:1,will:-1}); return '你卖了。搬进新办公室那天，那个年轻人在门口等了你一下午。'; } },
      { t: '留下他，自己出钱治', r: s => { s.flag('kz_agent_t2'); s.setCareerTier(1); s.add({fame:2,will:3,wealth:-3}); return '你留下他。医生说要一年，你说那就等一年。'; } }
    ]
  },
  {
    id: 'kazimierz_agent_t3', w: 6, once: true, pri: 2,
    cond: s => s.country === '卡西米尔' && s.career === '竞技经纪' && s.careerTier >= 1 && s.has('kz_agent_t2') && s.year - (s.careerSince || s.year) >= 4,
    text: s => '合伙人要你把手上的骑士全部转给联合会，换一个董事席位。名单里有你从训练场带出来的人。',
    choices: [
      { t: '转，拿席位', r: s => { s.setCareerTier(2); s.add({wealth:5,fame:2,will:-2}); return '你转了。董事会上多了一把椅子，训练场少了几个人。'; } },
      { t: '不转，带人另开', r: s => { s.flag('kz_agent_split'); s.setCareerTier(2); s.add({will:4,fame:1,wealth:-2}); return '你没有转。合伙人说你会后悔，你说也许。'; } }
    ]
  },

  /* 商人：货路与关卡（仅高阶外国商人在卡西米尔开分公司） */
  {
    id: 'kazimierz_merchant_t1', w: 6, once: true, pri: 2,
    cond: s => s.country === '卡西米尔' && s.career === '商人' && s.careerTier >= 3 && s.birthCountry !== '卡西米尔' && !s.has('kz_merchant_t1'),
    text: s => '你在卡西米尔开了分公司。本地的管事把第一份货单放在你桌上：从茨沃涅克到滴水村，走大路还是旧道，得你定。',
    choices: [
      { t: '走大路，按本地规矩交税', r: s => { s.flag('kz_merchant_t1'); s.add({wealth:1,know:2,fame:1}); return '你走了大路。税比母国重，但关卡上没人找麻烦。'; } },
      { t: '走旧道，先摸清本地门路', r: s => { s.flag('kz_merchant_t1'); s.add({wealth:3,fars:2,fame:-1}); return '你走了旧道。货到了，车轮上全是泥，本地管事多看了你两眼。'; } }
    ]
  },
  {
    id: 'kazimierz_merchant_t2', w: 6, once: true, pri: 2,
    cond: s => s.country === '卡西米尔' && s.career === '商人' && s.has('kz_merchant_t1') && !s.has('kz_merchant_t2'),
    text: s => '骑士领的管事扣了你的车，说货单上的数和车上的对不上。他给你两个办法：补税，或者把货留下一半。',
    choices: [
      { t: '补税，把货拉走', r: s => { s.flag('kz_merchant_t2'); s.add({wealth:-3,know:2,will:1}); return '你补了税。车出关卡的时候，管事没有再看你。'; } },
      { t: '留一半货，换条路', r: s => { s.flag('kz_merchant_t2'); s.add({wealth:1,fars:3,fame:-1}); return '你留下一半货。管事给了你一个名字，说以后走这条路，报他的名字。'; } }
    ]
  },
  {
    id: 'kazimierz_merchant_t3', w: 6, once: true, pri: 2,
    cond: s => s.country === '卡西米尔' && s.career === '商人' && s.has('kz_merchant_t2'),
    text: s => '商会要选一个席位。选上，你的货路就归商会管；不选，商会会扶另一个人来跑同一条线。',
    choices: [
      { t: '接席位，把分公司并进商会', r: s => { s.add({wealth:4,fame:3,will:-1}); return '你接了席位。第一次开会，你发现自己的货路被分成了三份。'; } },
      { t: '不接，继续自己跑', r: s => { s.flag('kz_merchant_done'); s.add({will:4,fars:2,wealth:-2}); return '你没有接。第二天，商会的人在关卡等你的车。'; } }
    ]
  },

  /* 记者：头条与真相 */
  {
    id: 'kazimierz_reporter_t1', w: 6, once: true, pri: 2, careerEntry: true,
    cond: s => s.country === '卡西米尔' && s.age >= 16 && (!s.career || s.career === '记者') && atPlace(['卡瓦莱利亚基','茨沃涅克'])(s),
    text: s => '报社招报童。管事的说，送报之外，看到什么就记下来；有些消息，比报纸先到。',
    choices: [
      { t: '送报，也记消息', r: s => { s.flag('kz_reporter_t1'); s.setCareer('记者',0); s.add({know:2,fars:1}); return '你送了一个月报。街角的事你记了半本，管事的收去看了很久。'; } },
      { t: '只送报，不惹事', r: s => { s.flag('kz_reporter_t1'); s.setCareer('记者',0); s.add({will:1,wealth:1}); return '你只送报。头版换了又换，你一份没少送。'; } }
    ]
  },
  {
    id: 'kazimierz_reporter_t2', w: 6, once: true, pri: 2,
    cond: s => s.country === '卡西米尔' && s.career === '记者' && s.careerTier <= 1 && s.has('kz_reporter_t1') && s.year - (s.careerSince || s.year) >= 2,
    text: s => '你拿到一份工业事故的名单，上面有死者的名字。广告部的人说，这家公司今年包了报社一半的版面。',
    choices: [
      { t: '发，头版', r: s => { s.flag('kz_reporter_t2'); s.setCareerTier(1); s.add({fame:4,will:3,wealth:-2}); return '稿子上了头版。广告部第二天撤了两版，主编没有骂你。'; } },
      { t: '压下，换别的稿', r: s => { s.flag('kz_reporter_t2'); s.setCareerTier(1); s.add({wealth:2,know:2,will:-2}); return '你把名单收进抽屉。那天报纸的头版是特锦赛。'; } }
    ]
  },
  {
    id: 'kazimierz_reporter_t3', w: 6, once: true, pri: 2,
    cond: s => s.country === '卡西米尔' && s.career === '记者' && s.careerTier >= 1 && s.has('kz_reporter_t2') && s.year - (s.careerSince || s.year) >= 4,
    text: s => '你做了主编。联合会送来一份“建议报道方向”，里面列着接下来三个月不能碰的名字。',
    choices: [
      { t: '按方向排稿', r: s => { s.setCareerTier(2); s.add({wealth:3,fame:2,will:-2}); return '你按方向排稿。报纸卖得很好，没有人再来送建议。'; } },
      { t: '把名单登出来', r: s => { s.flag('kz_reporter_exposed'); s.setCareerTier(2); s.add({fame:5,will:4,wealth:-3}); return '你把名单登在第二版。当天下午，报社楼下停了两辆车。'; } }
    ]
  },

  /* 农人：土地与税 */
  {
    id: 'kazimierz_farmer_t1', w: 6, once: true, pri: 2, careerEntry: true,
    cond: s => s.country === '卡西米尔' && s.age >= 16 && (!s.career || s.career === '农人') && atPlace(['滴水村','乡下','无名村庄'])(s),
    text: s => '你租下骑士领边上的一块地。契约写得很清楚：收成四成归你，六成归领里；天灾、病害、粮价，都不在契约里。',
    choices: [
      { t: '签，先把地种上', r: s => { s.flag('kz_farmer_t1'); s.setCareer('农人',0); s.add({will:2,know:1}); return '你签了。第一年你种了最稳的作物，收成刚好够交租。'; } },
      { t: '不签，去别处看看', r: s => { s.add({fars:2,will:1}); return '你没有签。领里的管事说，地不会等人。'; } }
    ]
  },
  {
    id: 'kazimierz_farmer_t2', w: 6, once: true, pri: 2,
    cond: s => s.country === '卡西米尔' && s.career === '农人' && s.careerTier <= 1 && s.has('kz_farmer_t1') && s.year - (s.careerSince || s.year) >= 2,
    text: s => '领里加税。管事说，今年骑士团要换装备，每家多交两成。你仓里的粮刚好够过冬。',
    choices: [
      { t: '交粮，自己少吃', r: s => { s.flag('kz_farmer_t2'); s.setCareerTier(1); s.add({will:3,fame:1,vit:-1}); return '你交了。冬天你家每天只吃两顿，但没人来收第二次。'; } },
      { t: '拖着，等领里先动', r: s => { s.flag('kz_farmer_t2'); s.setCareerTier(1); s.add({fars:3,will:2,fame:-1}); return '你拖了半个月。管事带人来量地，你把粮藏进了地窖。'; } }
    ]
  },
  {
    id: 'kazimierz_farmer_t3', w: 6, once: true, pri: 2,
    cond: s => s.country === '卡西米尔' && s.career === '农人' && s.careerTier >= 1 && s.has('kz_farmer_t2') && s.year - (s.careerSince || s.year) >= 4,
    text: s => '城里来人买地，价格够你在茨沃涅克开一间小铺。领里的管事说，卖了地，你就不再是领里的人。',
    choices: [
      { t: '卖地进城', r: s => { s.leaveCareer(); s.setCareer('商人',0); s.place='茨沃涅克'; s.add({wealth:4,fars:2,will:-2}); return '你卖了地。进城那天，你把最后一袋种子留在了门槛上。'; } },
      { t: '不卖，留下来', r: s => { s.setCareerTier(2); s.add({will:3,fame:1}); return '你没有卖。第二天，你照常下地；地还是那块地，税又涨了一成。'; } }
    ]
  }
];
