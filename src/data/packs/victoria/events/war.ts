/* 维多利亚事件：伦蒂尼姆战争与战役入口。分片由原来的 events/维多利亚.ts 拆出。 */
import type { EventDef } from "../../../../types";
import { atPlace, careerIn } from "../../../cond";

export const VIC_EVENTS_WAR: EventDef[] = [
{
    id:'vic_small_hill', w:9, once:true, pri:1, month:9,
    cond:s => s.country==='维多利亚' && s.place==='小丘郡' && s.year===1097 && s.month===9 && s.age>=14 && !s.has('fought_' + s.year),
    text:s => '驻军把街区围了，说是在搜「窝藏暴徒的人」。街上的人被赶到墙根下，一个一个地查证件。有人开始往后巷跑。',
    choices:[
      { t:'跟着人群往后巷', r:s => { if (s.has('fought_' + s.year)) return '今年你已经打过一场了。这边的事，你只听说。'; s.startCampaign('small_hill'); s.add({fars:2}); return '你跟着人挤进后巷。前面有人在砸锁。'; } },
      { t:'站在原地，把证件举好', r:s => { s.add({will:2,know:1}); if (s.chance(0.3)) { s.add({vit:-3,wealth:-2}); return '他们把你从头到脚看了一遍，证件扔回你脸上，说滚。'; } return '他们看了证件，挥手让你走。你走的时候听见后面有人在喊。'; } },
      { t:'翻墙出城', r:s => { s.place='乡下'; s.add({fars:3,vit:-2}); return '你翻墙的时候划破了手。回头看，街区那边起了烟。'; } , when:s => s.place!=='乡下' }
    ]
  },
{
    id:'vic_sarkaz_retreat', w:9, once:true, pri:1,
    cond:s => s.country==='维多利亚' && s.place==='伦蒂尼姆' && s.year===1098 && s.month===10 && s.age>=15 &&
              (s.race.n==='萨卡兹' || careerIn(['佣兵','王庭军'])(s)),
    text:s => '十月，营地里开始烧东西。撤退令下来了，能走的都走，走不了的留下。有人在问：骸骨够不够。',
    choices:[
      { t:'跟着队伍撤', r:s => { s.startCampaign('sarkaz_retreat'); s.add({will:1}); return '你收拾了东西。队伍已经在往城外排了。'; } },
      { t:'先送走伤员再走', r:s => { s.startCampaign('sarkaz_retreat'); s.add({fame:1,will:2}); return '你留下帮伤员。队伍走得很慢，慢得让人心慌。'; } },
      { t:'不关我的事，回城里去', r:s => { s.add({fars:2,will:-1}); return '你回了城里。街上空了，岗哨也换了人。'; } }
    ]
  },
{
    id:'vic_karatown', w:10, once:true, pri:1,
    cond:s => s.country==='维多利亚' && s.place==='卡拉顿' && s.year===1097 && s.month>=10 && s.age>=15 && !s.has('fought_' + s.year),
    text:s => '晚上九点，感染者工厂换班。工人们把破旧的防护设备交给来接班的人，街上一下子挤满了人。有人往夏栎小姐的店走，也有人直接回社区。',
    choices:[
      { t:'去店里坐坐', r:s => { s.startCampaign('karatown'); s.add({will:1}); return '你推门进去。里面比外面暖和，也比外面安静。'; } },
      { t:'去社区看看', r:s => { s.startCampaign('karatown'); s.add({fars:1}); return '你往社区走。路灯坏了两盏，剩下的那盏忽明忽暗。'; } },
      { t:'直接回家，不掺和', r:s => { s.add({vit:2,will:1}); return '你回了家。锅炉的声音隔着两条街还能听见。'; } }
    ]
  },
{
    id:'vic_small_hill_siege', w:8, once:true, pri:1, month:9,
    cond:s => s.country==='维多利亚' && s.place==='小丘郡' && s.year===1097 && s.month===9 && s.career==='军人' && !s.has('fought_' + s.year),
    text:s => '你在小丘郡驻了快十年。城不大，靠农业和几个轻工把人养着，平时没多少外人来——直到深池的人出现。通讯断了以后，能听见的只有零星的交火声。',
    choices:[
      { t:'按命令守住', r:s => { if (s.has('fought_' + s.year)) return '今年你已经打过一场了。这边的事，你只听说。'; s.startCampaign('small_hill_siege'); s.add({will:2}); return '你把命令传下去。街上已经没什么人了。'; } },
      { t:'先把平民疏散', r:s => { if (s.has('fought_' + s.year)) return '今年你已经打过一场了。这边的事，你只听说。'; s.startCampaign('small_hill_siege'); s.add({fame:1,will:1}); return '你打开仓库和学校，把人往里塞。'; } },
      { t:'脱了军装，混进人流', roles:['soldier'], r:s => { s.leaveCareer(); s.setCareer('流民',0); s.add({fars:3,will:1}); return '你换了衣服，从后街走了。后来的事，你是听说的。'; } }
    ]
  },
{
      id:'student_royal_tomb', w:12, once:true, pri:3, month:7,
      cond:s => s.country==='维多利亚' && s.place==='伦蒂尼姆' && s.year===1098 && careerIn(['学者','学生','文官','商人'])(s) && s.age>=16 && !s.has('fought_' + s.year),
      text:s => '阿勒黛把地图摊在桌上：诸王长眠之所就在城里，国剑也在下面。她说：要去，就趁现在。',
      choices:[
        { t:'跟着下去', r:s => { s.add({will:3}); s.startCampaign('royal_tomb'); return '你跟着下了墓道。下面的路比上面窄。'; } },
        { t:'留在上面望风', r:s => { s.add({fars:2,will:2}); return '你留在入口。下面传来的声音，很久才停。'; } },
        { t:'先把家里人送出城', r:s => { s.add({will:3,fars:2,wealth:-1}); return '你把家里人送走了。回来时，城门口已经戒严。'; } },
      ]
    },
{
      id:'vic_ghost_hat', w:12, once:true, pri:3, month:9,
      cond:s => s.country==='维多利亚' && s.year===1098 && careerIn(['商人','文官','议员'])(s) && s.age>=16 && atPlace(['伦蒂尼姆','开斯特','高多汀','港口城','乡下','无名小镇','某座移动城市'])(s),
      text:s => '一个戴灰礼帽的人找到你，说开斯特公爵有一封信要送出城，问你要不要接这趟。',
      choices:[
        { t:'接这趟', r:s => { s.add({know:1}); s.startCampaign('ghost_hat'); return '你接了信。信封上没有名字。'; } },
        { t:'问他为什么找你', r:s => { s.add({know:3,fars:1}); return '他说：因为你认识路，也认识人。'; } },
        { t:'不接', r:s => { s.add({fars:2,will:1}); return '你走了。那人也不拦，只把帽子压低了一点。'; } },
      ]
    },
{
      id:'student_steamknight', w:14, once:true, pri:3, month:10,
      cond:s => s.country==='维多利亚' && s.place==='伦蒂尼姆' && s.year===1098 && careerIn(['工人','学者','学生','商人'])(s) && s.age>=16,
      text:s => '十月的伦蒂尼姆，各方的人都在往圣王会西部大堂前赶。工坊里最后两副蒸汽甲胄还立在原处。',
      choices:[
        { t:'跟着队伍往大堂走', r:s => { s.add({will:2,fame:1}); s.startCampaign('steam_knight'); return '你跟着走。街上的人比你想的多。'; } },
        { t:'先去工坊', r:s => { s.add({know:2,fars:2}); return '你去了工坊。甲胄上的纹章已经磨平了。'; } },
        { t:'把家里人送走', r:s => { s.add({fars:2,will:2}); return '你把家里人送出城。回来时，城门已经关了半边。'; } },
      ]
    },
{
      id:'vic_parliament_vote', w:12, once:true, pri:3, month:12,
      cond:s => s.country==='维多利亚' && s.year===1098 && careerIn(['议员','文官','商人','学者'])(s) && s.age>=18 && (s.place==='伦蒂尼姆' || (s.career==='议员')),
      text:s => '十二月，西涅塞德大堂要开一场大会。有人说王冠不见了，有人说王冠从来就不算什么。',
      choices:[
        { t:'去大堂外听', when:s => s.place==='伦蒂尼姆', r:s => { s.add({will:2,know:1}); s.startCampaign('parliament_vote'); return '你去了。大堂外面站满了人。'; } },
        { t:'回伦蒂尼姆开会', when:s => s.career==='议员' && s.place!=='伦蒂尼姆', r:s => { s.flag('transferred'); s.place='伦蒂尼姆'; s.district=''; s.settlement='town'; s.add({will:2,know:1}); s.startCampaign('parliament_vote'); return '你把手里的事放下，赶回伦蒂尼姆。大堂外面已经站满了人。'; } },
        { t:'去问议会的熟人', r:s => { s.add({know:3,fars:1}); return '你的熟人只说了一句：今天会很长。'; } },
        { t:'回乡下避一避', r:s => { s.place='乡下'; s.add({fars:3,will:1}); return '你回了乡下。城里的事，你是从报纸上看的。'; } },
      ]
    },
{
      id:'vic_king_sleep_news', w:7, once:true, pri:1, month:7,
      cond:s => s.country==='维多利亚' && s.year===1098 && s.age>=14,
      text:s => '七月，城里传开一件事：有人进了诸王长眠之所，把国剑「诸王之息」带了出来。也有人说，那下面还站着最后一个蒸汽骑士。',
      choices:[
        { t:'把这件事记下来', r:s => { s.add({know:2,will:1}); return '你记下了。后来听说这件事的人越来越多。'; } },
        { t:'听听就过', r:s => { s.add({fars:1,will:1}); return '你听完就过去了。街上的传单第二天就换了。'; } },
      ]
    },
{
      id:'vic_norbert_news', w:7, once:true, pri:1, month:8,
      cond:s => s.country==='维多利亚' && s.year===1098 && s.age>=14,
      text:s => '诺伯特区和主城区断开的那天，广播说这是「临时措施」。城里的粮食当天就涨了一倍。',
      choices:[
        { t:'去粮店排队', r:s => { s.add({wealth:-1,vit:1,fars:1}); return '你排了半天，买到半袋面。'; } },
        { t:'去打听那边的消息', r:s => { s.add({know:2,fars:2}); return '你打听到几个名字。没有人知道他们还在不在。'; } },
      ]
    },
{
      id:'vic_ridge_news', w:7, once:true, pri:1, month:9,
      cond:s => s.country==='维多利亚' && s.year===1098 && s.age>=14,
      text:s => '银石崖那边打了一仗。开斯特的旗舰被击毁了。报纸上只登了三行字。',
      choices:[
        { t:'把三行字看完', r:s => { s.add({know:2,will:1}); return '你看完把报纸折好。三行字下面，是一整版广告。'; } },
        { t:'去问从前线回来的人', r:s => { s.add({know:3,fars:2}); return '回来的人说了很久。最后一句是：别去。'; } },
      ]
    },
{
      id:'vic_final_news', w:7, once:true, pri:1, month:10,
      cond:s => s.country==='维多利亚' && s.year===1098 && s.age>=14,
      text:s => '十月，圣王会西部大堂前的决战结束了。萨卡兹的旗子降下来，城外的军队开始往边境撤。',
      choices:[
        { t:'去街上看看', r:s => { s.add({fars:2,will:2}); return '你上了街。街上的人比你想的多，也比你想的安静。'; } },
        { t:'留在家里', r:s => { s.add({will:1,wealth:1}); return '你留在家里。外面的声音一直响到后半夜。'; } },
      ]
    },
{
      id:'vic_dinner_news', w:7, once:true, pri:1, month:12,
      cond:s => s.country==='维多利亚' && s.year===1098 && s.age>=14,
      text:s => '十二月，西涅塞德大堂的演说传遍了全城：维多利亚将废除君主制。王冠据说被人偷走，放在了议长的办公室里。',
      choices:[
        { t:'把演说听完', r:s => { s.add({will:2,know:1}); return '你听完了。人群安静了一下，然后有人开始鼓掌。'; } },
        { t:'回去过日子', r:s => { s.add({wealth:1,will:1}); return '你回去了。日子比演说长。'; } },
      ]
    },
{
    id:'vic_joint_1098', w:14, once:true, pri:3, month:7, must:1098,
    cond:s => s.country==='维多利亚' && s.year===1098 && s.age>=16 &&
              (s.place==='伦蒂尼姆' || s.career==='军人' || (s.career==='深池' && atPlace(['小丘郡','卡拉顿','纳斯尔纱','乡下','无名小镇','斯塔福德'])(s))) &&
              careerIn(['军人','自救军','深池','王庭军','工人','学生','流民','商人','学者','文官','议员','整合运动',''])(s),
    text:s => s.career==='军人'
      ? '七月，命令下来了：伦蒂尼姆要打。你的部队正往城里开，路上不断有别的番号汇进来。城外的公爵军、城里的萨卡兹、巷子里的自救军——每个人都在等第一声炮响。'
      : '七月，伦蒂尼姆的仗要打起来了。城外公爵的军队越聚越多，城里的萨卡兹岗哨没有撤，自救军在巷子里发名单，深池的人从塔拉来，城防军的名册被重新翻了出来，王庭的军团还守在原来的营房里。这座城里的每一个人，都在从自己的位置上看这场仗。',
    choices:s => {
      const start = st => { if (!st.has('fought_' + st.year)) st.startCampaign('londinium_joint'); };
      if (s.career === '军人') return [
        { t:'随部队开拔，进城', roles:['soldier'], r:s => { s.place='伦蒂尼姆'; s.add({will:2,fame:1}); start(s); return '你跟着队伍进了城。街上的人贴着墙走，没人抬头看旗。'; } },
        { t:'先把家里人送出城，再归队', r:s => { s.place='伦蒂尼姆'; s.add({will:2,fars:2}); start(s); return '你把家里人送走，回到队伍里。城门口已经戒严。'; } },
        { t:'申请留守城外', r:s => { s.add({fars:2,will:1}); return '你留在了城外。城里的消息一条条传出来，一条比一条坏。'; } }
      ];
      return [
        { t:'上街去，看看会发生什么', r:s => { s.place='伦蒂尼姆'; s.add({will:2,fame:1}); start(s); return '你出了门。街上的人比平时多，也比平时安静。'; } },
        { t:'先把家里人送出城', r:s => { s.place='伦蒂尼姆'; s.add({will:2,fars:2}); start(s); return '你把家里人送走了。回来时，城门口已经戒严。'; } },
        { t:'留在家里，把门关好', r:s => { s.add({will:1,fars:2}); s.flag('skipped_londinium'); return '你把门关好。外面一直响，响了很多天。'; } }
      ];
    }
  },
{
    id:'vic_steam_armor', w:2, once:true, pri:1, month:10,
    cond:s => s.country==='维多利亚' && s.place==='伦蒂尼姆' && s.year===1098 && s.age>=16,
    text:s => '十月，城里的仗还没停。你在一间工坊里看见一副旧蒸汽甲胄。老工匠说，这是查尔斯·林奇爵士的备用甲——林奇是维多利亚最后一位受封的蒸汽骑士，二十多年没有新的了；议会把这副甲胄算作旧军产，一直封在这里。',
    choices:[
      { t:'帮老工匠把它修起来', r:s => { s.add({know:2,will:1}); s.startCampaign('steam_armor'); return '你留了下来。老工匠说：修好了也未必用得上，但总比让它烂在这里强。'; } },
      { t:'问林奇是个什么样的人', r:s => { s.add({know:3,fars:1}); return '老工匠说了很多：奥克特里格区出身，陛下亲手册封的最后一位，后来就再没有过了。'; } },
      { t:'别碰议会的旧军产', r:s => { s.add({fars:2,will:1}); return '你退了出去。甲胄的影子在墙上，比人还高。'; } }
    ]
  }
];
