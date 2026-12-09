import type { EventDef } from "../../types";
import { careerIn } from "../core/cond";
import { MESSENGER_ENABLED } from "../core/features";

export const EVENTS: EventDef[] = [

{
    id:'columbia_lab', w:7, once:true, pri:1,
    cond:s => s.country==='哥伦比亚' && careerIn(['研究员','学者','工匠'])(s) && s.age>=16,
    text:s => '主管把保密协议翻到第三页，指着最后一行说：签这里就行，前面都是格式条款。',
    choices:[
      { t:'签', r:s => { s.add({wealth:3,know:4,will:-2}); return '你签了。项目很漂亮，也很脏。年终奖发下来那天，你请全组喝了酒。'; } },
      { t:'把条款逐条问清楚', r:s => { s.add({know:3,fame:-2}); if (s.chance(0.3)) { s.add({wealth:-2}); return '主管笑着回答完最后一个问题，然后把你的名字从项目名单里划掉了。'; } return '你问完了，也签了。至少你知道自己签的是什么。'; } },
      { t:'不签，走人', r:s => { s.add({will:4,wealth:-2}); return '你把笔放下就走了。三个月后那个项目上了报纸，配图是烧焦的厂房。'; } }
    ]
  },

{
    id:'columbia_contract', w:9, once:true, pri:1,
    cond:s => s.country==='哥伦比亚' && s.career==='拓荒者' && s.age>=16,
    text:s => '合同一共十一页。甲方是公司和州政府，乙方是你。管事的手指在第三页停了一下，说：这页讲的是「风险自担」，不用细看。',
    choices:[
      { t:'签。总比在城里饿着强', r:s => { s.add({wealth:2,vit:-2,will:2}); if (s.chance(0.3)) { s.expose(8); return '你签了。第一个月你就明白「风险自担」是什么意思——荒地上没有医生，也没有人替你喊停。'; } return '你签了。工资按月发，药从公司领，帐篷自己搭。'; } },
      { t:'把十一页读完再签', r:s => { s.add({know:4,will:2}); if (s.chance(0.5)) { s.add({wealth:-2}); return '你读完了，也问完了。管事把合同收回去，说那就再考虑考虑——他的意思是，不用来了。'; } return '你读完了，改了两条。管事有点意外，但还是签了。'; } },
      { t:'不签，回城里找别的活', r:s => { s.add({wealth:-1,will:1}); return '你把笔放下就走了。街上还有别的招工启事，只是工资少一半。'; } },
      { t:'先试干一个月再签', r:s => { s.add({know:2,wealth:-1}); if (s.chance(0.4)) { s.add({wealth:1,will:2}); return '管事居然答应了。一个月后你签得比谁都快。'; } return '管事说没有这种规矩。要么签，要么走。'; } }
    ]
  },

{
    id:'columbia_convoy', w:8, once:true, pri:1,
    cond:s => s.country==='哥伦比亚' && s.career==='拓荒者' && s.age>=18,
    text:s => '车队在荒地上走了两天。第三天天没亮，后头那辆车就没跟上——通讯器里只有杂音，和一点风。',
    choices:[
      { t:'掉头去找', r:s => { s.add({fame:4,will:4,vit:-3}); if (s.chance(0.3)) { s.add({vit:-8}); return '找到了，翻在沟里。你拖出两个人，第三个拖不动。回头路上谁都没说话。'; } return '找到了。车坏了，人没事。你们多花了一天，油刚好够。'; } },
      { t:'按规章继续走', r:s => { s.add({will:2,fame:-1}); return '规章写着：掉队车辆由后续班次处理。你按规章走了。之后很多年，你都记得那片杂音。'; } },
      { t:'停车等天亮', r:s => { s.add({vit:-2,know:2}); if (s.chance(0.25)) { s.die('在荒地上等一个不会再来的车队'); return '你们等到了第四天。'; } return '天亮之后他们跟上来了，说是绕了路。管事记了你一笔「延误」。'; } }
    ]
  },

{
    id:'columbia_insurance', w:9, once:true, pri:1,
    cond:s => s.country==='哥伦比亚' && s.infected && s.age>=16 && s.career!=='拓荒者',
    text:s => '保险费又涨了。窗口后面的人很客气，说这是规定，说他也没办法。他递过来两张纸：一张是收治区的迁入单，一张是拓荒合同。',
    choices:[
      { t:'签拓荒合同', r:s => { s.setCareer('拓荒者',0); s.add({will:3,wealth:1}); return '你签了合同，拿到一张外派单和三个月的药。荒地上风很大，帐篷要打八根桩。'; } },
      { t:'进收治区', r:s => { s.add({will:-2,know:2,fame:-2}); s.flag('camp'); return '你在收治区住下了。这里有床、有饭、有一堵墙，墙上写着「请勿外出」。'; } },
      { t:'借钱把保险续上', r:s => { s.add({wealth:-4,will:1}); if (s.chance(0.3)) { s.add({wealth:-3,fame:-2}); return '你借了，也续上了。第二年又涨了，这次借不到了。'; } return '你借了钱，续了一年。这一年里你没敢生病。'; } }
    ]
  },

{
    id:'columbia_whistle', w:5, once:true,
    cond:s => s.country==='哥伦比亚' && careerIn(['研究员','医者','工人'])(s) && s.age>=18,
    text:s => '你看到了一张不该看的表：实验对象一栏，写的是「志愿感染者」，编号后面是空的。',
    choices:[
      { t:'把表拍下来，送出去', r:s => { s.add({fame:5,will:4,wealth:-3}); if (s.chance(0.35)) { s.add({fame:-3,vit:-5}); return '表送出去了。三个月后你被调去一个没有窗的岗位，档案上多了一行「不适合公开职务」。'; } return '表上了报纸。公司说是「个别员工的失当行为」，然后换了块招牌。'; } },
      { t:'当作没看见', r:s => { s.add({wealth:2,will:-3}); return '你把表放回去，签了字。那一年你的奖金是往年的两倍。'; } },
      { t:'去问主管', r:s => { s.add({know:3,will:1}); if (s.chance(0.25)) { s.add({vit:-4}); return '主管很和气地解释了一个小时。第二天，你被要求签一份新的保密协议。'; } return '主管说那是个废弃的模板。你信了，或者说你选择了信。'; } }
    ]
  }
  ,

  /* ───────── 实验室的招募 ───────── */
  {
    id:'columbia_lab_job', w:6, once:true, settlement:['mobile','town'], jobs:['研究员','学者'],
    cond:s => s.country==='哥伦比亚' && s.stats.know>=58 && s.age>=18,
    text:s => '一家研究院在招助理研究员。面试的人说得很直白：做出来的东西归公司，署名也归公司。',
    choices:[
      { t:'去', r:s => { s.setCareer('研究员',0); s.add({know:3,wealth:2,will:-1}); return '你签了合同。实验室的灯整夜不灭，你的名字在论文最后的致谢里。'; } },
      { t:'不签，自己攒设备做', r:s => { s.add({wealth:-3,know:4,will:2}); return '你在出租屋里搭了个工作台。有人来敲门，问你要不要卖专利。'; } },
      { t:'问他们，出事故算谁的', r:s => { s.add({know:2,will:2}); return '面试的人停了一下，说：合同里都写了。'; } }
    ]
  },

  /* ───────── 拓荒者的合同 ───────── */
  {
    id:'columbia_frontier', w:6, once:true, settlement:['town','wild'],
    cond:s => s.country==='哥伦比亚' && s.age>=18,
    text:s => '公司在招募拓荒户。合同上说，开垦满五年，地就是你的；五年之内出了事，公司不负责。',
    choices:[
      { t:'签', r:s => { s.flag('pioneer'); s.add({vit:3,will:3,wealth:-1}); if (s.chance(0.3)) { s.add({vit:-5}); return '第一年就遇上天灾。你保住了半个棚子，剩下的都被埋了。'; } return '前三年很苦。第四年开始，地里终于有了收成。'; } },
      { t:'不签，留在城里做工', r:s => { s.add({wealth:1,know:1}); return '你留在城里。招工点的牌子换了一茬又一茬。'; } },
      { t:'签，但把家里人留在城里', r:s => { s.flag('pioneer'); s.add({will:2,wealth:1,vit:2}); return '你一个人去了。每个月寄钱回来，信里只写「都好」。'; } }
    ]
  }
  ,

  /* ───────── 公司的晋升 ───────── */
  {
    id:'columbia_promotion', w:6, once:true, settlement:['mobile','town'],
    cond:s => s.country==='哥伦比亚' && careerIn(['商人','研究员','工人'])(s) && s.age>=24,
    text:s => '主管把你叫进办公室。他说得很客气：有个位置空出来了，但需要有人对上一批货的问题「保持沉默」。',
    choices:[
      { t:'答应', r:s => { s.setCareer('公司职员',0); s.add({wealth:3,fame:1,will:-2}); return '你搬进了有窗的工位。那份报告，你后来再没打开过。'; } },
      { t:'不答应，把问题写进报告', r:s => { s.add({will:3,know:2,fame:-2}); if (s.chance(0.35)) { s.add({wealth:-3}); return '报告交上去，第三周你被调去了最远的仓库。'; } return '报告交上去，调查组来了。你留在了原来的位置，但没人再跟你开玩笑。'; } },
      { t:'先问清楚「问题」是什么', r:s => { s.add({know:3,will:1}); return '主管的笑容淡了一点。他说：知道得越多，越回不了头。'; } }
    ]
  },

  /* ───────── 地权 ───────── */
  {
    id:'columbia_landright', w:6, once:true, settlement:['town','wild'],
    cond:s => s.country==='哥伦比亚' && s.has('pioneer') && s.age>=26,
    text:s => '公司派人来核对地契。他们说你的开垦年限差了一年，按合同，这块地要收回。',
    choices:[
      { t:'翻出所有凭证，一样一样对', r:s => { s.add({know:3,will:2}); if (s.chance(0.4)) { s.add({wealth:-2}); return '你对了三天，凭证是全的。但他们说少了一张签字页，要你补交一笔钱。'; } return '凭证齐全。公司的人走了，说下次再来。'; } },
      { t:'把地卖了，拿钱走人', r:s => { s.add({wealth:3,will:1,fame:-1}); return '你卖了。签完字那天，你在地头站了一会儿，没进去。'; } },
      { t:'去找同样被收回地的人', r:s => { s.add({fame:3,will:3,wealth:-1}); if (s.chance(0.3)) { s.flag('wanted'); return '你们一起去了公司门口。第三天，县里的人来登记了名字，你在上面。'; } return '七户人凑在一起，凑出了一份联名信。公司拖了半年，最后没收回。'; } }
    ]
  },

  /* ───────── 报纸 ───────── */
  {
    id:'columbia_press', w:5, once:true, settlement:['mobile','town'],
    cond:s => s.country==='哥伦比亚' && s.age>=18,
    text:s => '报社在招外勤。主编说得很直接：我们不缺会写字的人，缺敢去的人。',
    choices:[
      { t:'去', when: () => MESSENGER_ENABLED, r:s => { s.setCareer('信使',0); s.add({know:3,fars:2,fame:2}); if (s.chance(0.3)) { s.add({vit:-4}); return '你去了一趟矿区，回来时相机坏了，稿子写完了。稿子发出来，署的是别人的名字。'; } return '你跑了三个月外勤。写的稿子有一半没登。'; } },
      { t:'只在城里写些安全的', r:s => { s.add({know:2,wealth:1}); return '你写的是天气、市政和甜点铺。报纸照登，日子照过。'; } },
      { t:'不去，这行当太短命', r:s => { s.add({will:1}); return '你没去。后来听说，那个位置换了三个人。'; } }
    ]
  }
];
