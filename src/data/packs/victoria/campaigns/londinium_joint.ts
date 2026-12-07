import type { CampaignDef } from '../../../campaigns/types';

export const londinium_joint: CampaignDef = {
  id: 'londinium_joint',
  name: '伦蒂尼姆·联合战役',
  intensity: 5,
  year: 1098,
  month: 7,
  perspOf: (career, s) => {
    const DUKE = ['温德米尔公爵领','威灵顿公爵领','开斯特公爵领','高多汀公爵领'];
    if (career === '军人') return (s && DUKE.includes(s.army)) ? 'duke' : 'guard';
    if (career === '自救军') return 'selfsave';
    if (career === '深池') return 'deep';
    if (career === '王庭军') return 'court';
    return null;
  },
  stages: [
    {
      text: '七月，伦蒂尼姆城外的军队越聚越多。城里的萨卡兹岗哨没有撤，自救军在巷子里发名单，几位公爵的舰队停在城外。',
      choices: [
        { t: '照常上工，路上数岗哨', r: s => { s.add({know:2,will:1}); return '你数了路上的岗哨。数到第七个，就不数了。'; } },
        { t: '去自救军的据点听消息', r: s => { s.add({fars:2,fame:1}); return '你去了。厂房里坐满了人，没人高声说话。'; } },
        { t: '先把家里人送出城', r: s => { s.add({will:2,fars:2}); return '你把家里人送走了。回来时，城门口换了岗。'; } },
      ],
      choicesBy: {
        duke: [
          { t: '随舰队入城', r: s => { s.add({fame:2,vit:-1}); return '舰队进了城。街边的人抬头看，没有人欢呼。'; } },
          { t: '留在城外等命令', r: s => { s.add({fars:3,know:1}); return '你留在城外。命令没来，消息一条比一条坏。'; } },
        ],
        guard: [
          { t: '归队守城墙', r: s => { s.add({will:2,fame:1}); return '你归了队。城墙上的副炮还指着城外。'; } },
          { t: '先安置家里人', r: s => { s.add({fars:2,will:1}); return '你把家里人安置好。回营房的时候，天已经黑了。'; } },
        ],
        selfsave: [
          { t: '去工厂集合', r: s => { s.add({fame:2,will:1}); s.flag('joint_selfsave'); return '厂房里已经坐满了人。有人把名单递给你。'; } },
          { t: '先去摸清这一片的路', r: s => { s.add({fars:3,know:2}); return '你把巷子走了一遍，记下几个出口。'; } },
        ],
        deep: [
          { t: '跟着队伍进城', r: s => { s.add({will:2,fame:1}); return '你们进了城。队伍里有人低声唱着塔拉的老歌。'; } },
          { t: '留在城外接应', r: s => { s.add({fars:2,know:1}); return '你留在城外。城里的动静，你隔着墙听。'; } },
        ],
        court: [
          { t: '在营房待命', r: s => { s.add({will:2}); return '你在营房待命。命令没下来，队列里没人说话。'; } },
          { t: '上街征粮', r: s => { s.add({wealth:1,fame:1,will:-1}); return '你们上街征粮。门开得很慢，粮搬得很快。'; } },
        ],
      }
    },
    {
      text: '八月，诺伯特区和主城区断开。广播说这是临时措施，街上的人说这是被扔下了。',
      choices: [
        { t: '往外撤', r: s => { s.add({fars:3,will:2}); return '你往城外走。路上的人越来越多，方向都一样。'; } },
        { t: '留下照看邻居', roles:['civilian','student','noble','infected','retired'], r: s => { s.add({fame:2,will:3,vit:-1}); return '你留了下来。邻居家的窗户一直没有关。'; } },
        { t: '去找还能用的通讯站', r: s => { s.add({know:3,fars:2}); return '你找到一间酒店，顶楼的机器还能响。'; } },
      ],
      choicesBy: {
        duke: [
          { t: '把舰队往那片地块靠', r: s => { s.add({fame:2,vit:-2}); return '舰队靠过去了。城墙上的人开始喊。'; } },
          { t: '等命令再动', r: s => { s.add({fars:3,will:-1}); return '你没有动。城里的消息一条比一条急。'; } },
        ],
        guard: [
          { t: '按命令封住路口', r: s => { s.add({will:2,fame:1,vit:-1}); return '你们把路封了。里面的人隔着铁马看你们。'; } },
          { t: '放走几个看着不像的', r: s => { s.add({will:3,fame:-2}); if (s.risk(0.2)) { s.add({vit:-3}); return '你放人走的时候被看见了。名单上多了一个名字。'; } return '你让开半步。他们过去时，没有人回头。'; } },
        ],
        selfsave: [
          { t: '去酒店找电台', r: s => { s.add({know:3,fars:2}); return '你爬上顶楼。机器还能响，电池只剩一格。'; } },
          { t: '带人从西边撤', r: s => { s.add({fars:4,will:2,vit:-1}); return '你们从西边走。走出去的时候，天已经亮了。'; } },
        ],
        deep: [
          { t: '趁乱收人', r: s => { s.add({fame:3,will:2}); return '你走街串巷。开门的有，泼水的也有。'; } },
          { t: '先摸清撤退的路', r: s => { s.add({fars:4}); return '你把能走的路走了一遍，记在脑子里。'; } },
        ],
        court: [
          { t: '按命令封路', r: s => { s.add({will:2,fame:1}); return '你们把路封了。里面的人隔着铁马看你们。'; } },
          { t: '装作没看见', r: s => { s.add({fars:3,will:1}); return '你把脸转开。身后的人一个个过去。'; } },
        ],
      }
    },
    {
      text: '八月，天上那艘飞空艇又出动了。它飞过的地方，屋顶被掀开一层。',
      choices: [
        { t: '躲进地下室', roles:['civilian','student','noble','infected','retired'], r: s => { s.add({fars:2,vit:1}); return '你钻进地下室。上面响了很久，灰从缝里落下来。'; } },
        { t: '抬头看它往哪飞', r: s => { s.add({know:2,fars:1}); return '你看见它往西边去了。后来西边起了火。'; } },
        { t: '去救火', r: s => { s.add({vit:-2,fame:3,will:2}); s.expose(6); if (s.risk(0.2)) { s.die('死在伦蒂尼姆的火里'); return '你冲进去。房梁塌了下来。'; } return '你救出两个人。第三个没能拉动。'; } },
      ],
      choicesBy: {
        duke: [
          { t: '追上去', r: s => { s.add({vit:-2,fame:2,will:2}); if (s.risk(0.3)) { s.add({vit:-6}); return '你们追得太近。舰身挨了一下。'; } return '你们追了一段。它始终在前面一点。'; } },
          { t: '把它出现的位置记下来', r: s => { s.add({know:3,fars:2}); return '你记下时间、方向。后来这些记录被抄了很多份。'; } },
        ],
        guard: [
          { t: '守炮位', r: s => { s.add({will:2,fame:1}); return '你守在炮位上。炮口朝上，够不着它。'; } },
          { t: '去把伤员拖下来', r: s => { s.add({fame:2,will:2,vit:-2}); return '你拖了一下午。拖下来的人，有一半还有气。'; } },
        ],
        selfsave: [
          { t: '把伤员送进地下室', r: s => { s.add({fame:2,will:2,vit:-1}); return '你一趟趟往下送人。地下室很快满了。'; } },
          { t: '去名册上确认还活着的人', r: s => { s.add({know:3,will:1}); return '你对了一遍名单，划掉了几个名字。'; } },
        ],
        deep: [
          { t: '趁乱动手', r: s => { s.add({vit:-2,fame:2,will:2}); if (s.risk(0.25)) { s.die('死在伦蒂尼姆的巷战里'); return '你们趁乱摸过去。对面也带着灯。'; } return '你们摸了两个岗哨。天亮前撤了回来。'; } },
          { t: '带人往城外撤', r: s => { s.add({fars:3,will:2}); return '你们往城外撤。身后还在响。'; } },
        ],
        court: [
          { t: '按命令顶上去', r: s => { s.add({vit:-3,fame:2,will:2}); if (s.risk(0.25)) { s.die('死在伦蒂尼姆的巷子里'); return '你顶上去。前面的人倒了。'; } return '你们顶了一阵。回头的时候，街已经空了。'; } },
          { t: '把库房看住', r: s => { s.add({wealth:1,will:1,fame:-1}); return '你守着库房。外面怎么打，你没有出去。'; } },
        ],
      }
    },
    {
      text: '八月，前线的消息传回来：温德米尔公爵的旗舰遭到血魔大君和变形者集群的突袭，公爵重伤不治。戴菲恩接任了温德米尔公爵。',
      choices: [
        { t: '听人把消息说完', r: s => { s.add({know:2,will:1}); return '你听完了。说话的人最后说：城里的仗，要变了。'; } },
        { t: '去街上看看', r: s => { s.add({fars:2,will:2}); return '街上很安静。旗子降了一半，又升回去。'; } },
        { t: '把消息传出去', r: s => { s.add({fame:2,know:2}); return '你把消息传了几家。传到后来，说法已经变了样。'; } },
      ],
      choicesBy: {
        duke: [
          { t: '跟随你的公爵到最后一刻', r: s => { s.add({vit:-4,fame:4,will:3}); if (s.risk(0.35)) { s.die('死在你所属公爵的旗舰上'); return '你挡住第一条走廊。第二条塌了。'; } return '你守到舰身倾斜。撤出来的人，比上去的少一半。'; } },
          { t: '收拢残部，继续坚守', r: s => { s.add({will:3,fame:2,vit:-2}); return '你把能带回来的人都带回来了。你的公爵的残部在要塞重新集结。'; } },
        ],
        guard: [
          { t: '收拢城防军旧部', r: s => { s.add({fame:2,will:2}); return '你找到几个没脱军装的。他们跟着你走了。'; } },
          { t: '去把城墙缺口补上', r: s => { s.add({vit:-2,will:2,know:1}); return '你们补了一夜的墙。第二天，墙还在。'; } },
        ],
        selfsave: [
          { t: '去接从城墙上下来的人', r: s => { s.add({fame:3,will:3,vit:-2}); return '你接回来二十几个人。名字记满了一页。'; } },
          { t: '把消息发出去', r: s => { s.add({know:3,fame:1}); return '你把消息发出去。电台响了一整夜。'; } },
        ],
        deep: [
          { t: '把消息带给塔拉人', r: s => { s.add({fame:2,will:2,know:1}); return '你走了几条街。听完的人，有的哭，有的不说话。'; } },
          { t: '留在城里，等下一步', r: s => { s.add({fars:2,will:2}); return '你留在了城里。街上的气氛变了。'; } },
        ],
        court: [
          { t: '把捷报报上去', r: s => { s.add({fame:2,will:-1,wealth:1}); return '你把捷报交上去。上头批了一个字：好。'; } },
          { t: '等新命令', r: s => { s.add({will:1,fars:2}); return '你等新命令。命令没来，城里的旗子又换了。'; } },
        ],
      }
    },
    {
      text: '九月，银石崖那边打了一仗。开斯特的旗舰被击毁，典范军把从诸王长眠之所带出的国剑带到银石崖前线，送入剑座。',
      choices: [
        { t: '排队领配给', r: s => { s.add({vit:-1,will:2}); return '你排了一整天，领到半袋面。'; } },
        { t: '跟人去仓库抢', r: s => { s.add({vit:-2,wealth:2,fame:-1}); if (s.risk(0.2)) { s.die('死在伦蒂尼姆的仓库前'); return '仓库的门是铁做的。推的时候，后面有人开了铳。'; } return '仓库里比想象的空。你抢到一袋豆子和半桶油。'; } },
        { t: '去照顾伤员', r: s => { s.add({fame:2,will:2,vit:-1}); return '你看了一天伤员。有人一直在喊一个名字。'; } },
      ],
      choicesBy: {
        duke: [
          { t: '随联军推进', r: s => { s.add({fame:3,vit:-3,will:2}); if (s.risk(0.3)) { s.die('死在银石崖的推进里'); return '你们往前推。前面的人倒了，后面的人接着上。'; } return '你们推进了三道街。前面是城外了。'; } },
          { t: '在侧翼压住阵脚', r: s => { s.add({fars:3,will:2,vit:-2}); return '你们在侧翼压住阵脚。正面的人冲了出去。'; } },
        ],
        guard: [
          { t: '守住街口', r: s => { s.add({will:3,fame:2,vit:-2}); if (s.risk(0.2)) { s.die('死在伦蒂尼姆的街口'); return '你们守到天黑。最后一个人倒下的时候，街口还在你们手里。'; } return '你们守住了。天黑之后，对面退了。'; } },
          { t: '送伤员下去', r: s => { s.add({fame:2,will:2,vit:-1}); return '你送了一晚上伤员。抬下来的人比名单上少。'; } },
        ],
        selfsave: [
          { t: '把粮分给还在街上的人', r: s => { s.add({fame:3,will:3,wealth:-2}); return '你把粮分了。有人接了就走，有人抱着袋子哭了。'; } },
          { t: '带人去抢药', r: s => { s.add({vit:-2,fame:2}); if (s.risk(0.2)) { s.add({vit:-4,fame:-1}); return '你们撞上了另一拨人。药撒了一半。'; } return '你们搬回来两箱药。够撑一阵。'; } },
        ],
        deep: [
          { t: '跟着威灵顿的战线走', r: s => { s.add({fame:2,will:2}); return '你们跟着战线走。前面是塔拉的旗子。'; } },
          { t: '留在城内接应', r: s => { s.add({fars:3,know:2}); return '你留在城内。城外的炮声近了又远。'; } },
        ],
        court: [
          { t: '随王庭收缩', r: s => { s.add({will:2,vit:-1,fame:-1}); return '你们往城墙方向收缩。街上的人看着你们，没有让路。'; } },
          { t: '去石墙那边', r: s => { s.add({fars:2,know:2}); return '你们往石墙走。墙上的门还锁着。'; } },
        ],
      }
    },
    {
      text: '十月，圣王会西部大堂前的决战开始了。各方的人都在往那里赶。',
      choices: [
        { t: '上街去看', r: s => { s.add({fars:2,will:2}); return '你上了街。街上的人比你想的多，也比你想的安静。'; } },
        { t: '留在家里', r: s => { s.add({will:1,wealth:1}); return '你留在家里。外面的声音一直响到后半夜。'; } },
        { t: '去救火', r: s => { s.add({vit:-2,fame:3,will:2}); if (s.risk(0.2)) { s.die('死在大堂前的火里'); return '你冲进去。房梁塌了下来。'; } return '你救出两个人。街上的人都在往一个方向跑。'; } },
        { t: '撤军令到了，跟着萨卡兹队伍出城', when: s => s.race.n === '萨卡兹' || s.career === '王庭军', r: s => { s.startCampaign('sarkaz_retreat'); s.add({will:2}); return '撤军令到了。你跟着队伍往城外走，身后的大堂还在烧。'; } },
      ],
      choicesBy: {
        duke: [
          { t: '冲大堂', r: s => { s.add({vit:-4,fame:5,will:3}); if (s.risk(0.35)) { s.die('死在圣王会西部大堂前'); return '你冲上去。前面是空的，后面也是。'; } return '你们冲进大堂前的广场。旗子一面面立起来。'; } },
          { t: '掩护典范军', r: s => { s.add({fame:3,will:3,vit:-2}); return '你掩护典范军过去。回头的时候，旗子已经插上了。'; } },
        ],
        guard: [
          { t: '守最后一道街口', r: s => { s.add({fame:3,will:4,vit:-3}); if (s.risk(0.3)) { s.die('死在伦蒂尼姆的最后一道街口'); return '你们守到天黑。最后一个人倒下的时候，街口还在你们手里。'; } return '你们守住了。后面的人接着上来了。'; } },
          { t: '带人往外撤', r: s => { s.add({fars:3,will:2,vit:-1}); return '你带着人往外撤。街上已经没人了。'; } },
        ],
        selfsave: [
          { t: '跟典范军进城', r: s => { s.add({fame:3,will:3,vit:-2}); return '你跟着典范军进城。街上的人从门缝里看你们。'; } },
          { t: '抢救伤员', r: s => { s.add({fame:2,will:3,vit:-2}); return '你救了一晚上人。有人拉着你的手说了很久的话。'; } },
        ],
        deep: [
          { t: '在城门口接应', r: s => { s.add({fame:2,will:2,fars:2}); return '你在城门口接应。出来的人一批接一批。'; } },
          { t: '往城外撤', r: s => { s.add({fars:3,will:2}); return '你往城外撤。回头的时候，大堂方向的火还没灭。'; } },
        ],
        court: [
          { t: '守大堂外围', r: s => { s.add({vit:-3,fame:2,will:2}); if (s.risk(0.35)) { s.die('死在大堂外围'); return '你守在外围。缺口合上的时候，你没出来。'; } return '你们守了一阵。回头的时候，后面已经没有旗子了。'; } },
          { t: '带着残部撤出城', when: s => s.race.n === '萨卡兹' || s.career === '王庭军', r: s => { s.startCampaign('sarkaz_retreat'); s.add({will:2,fame:1}); return '你带着还能走的人往城外撤。城里的火光照着队尾。'; } },
          { t: '摘了徽记混进城', roles:['noble'], r: s => { s.leaveCareer(); s.setCareer('流民',0); s.add({fars:4,will:3}); return '你把徽记扔进河里。城里的风一吹，没人知道你从前跟着谁。'; } },
        ],
      }
    },
    {
      text: '十月，战争结束了。萨卡兹的旗子降下来，城头的旗换了新的。城里的人开始清点还剩什么。',
      choices: [
        { t: '留下来看看后面会怎样', r: s => { s.add({will:3,fame:1}); return '你留了下来。城里的告示换了新的写法。'; } },
        { t: '回乡下', r: s => { s.place='乡下'; s.add({fars:3,will:2}); return '你回了乡下。城里的事，你是从报纸上看的。'; } },
        { t: '把名字记下来', r: s => { s.add({know:3,will:2}); return '你记了满满一页。有些名字只记得一半。'; } },
      ],
      choicesBy: {
        duke: [
          { t: '回领地去', roles:['noble'], r: s => { const duchy = ['温德米尔公爵领','威灵顿公爵领','开斯特公爵领','高多汀公爵领'].includes(s.army) ? s.army.replace('公爵领','') : '温德米尔'; s.place=duchy; s.settlement='town'; s.add({will:3,fame:1}); return '你回了领地。领地上的人在等一个能管事的人。'; } },
          { t: '留在城里，等新的命令', r: s => { s.add({will:2,know:2}); return '你留在了城里。新的命令换了签发的名字。'; } },
        ],
        guard: [
          { t: '去城防军新名册上找自己的名字', r: s => { s.add({fame:1,will:2}); return '你的名字在第二页。后来你才知道，那本册子是给活人看的。'; } },
          { t: '脱下制服，回乡下', r: s => { s.leaveCareer(); s.setCareer('流民',0); s.place='乡下'; s.add({fars:3,will:2}); return '你脱了制服。走回家的时候，街上已经没有人看旗子了。'; } },
        ],
        selfsave: [
          { t: '留在自救军，继续做事', r: s => { s.add({will:3,fame:2}); return '你留了下来。自救军还在，只是事情换了一种做法。'; } },
          { t: '回家', r: s => { s.leaveCareer(); s.setCareer('流民',0); s.add({fars:3,will:2}); return '你回了家。家里人问你在外面做了什么，你说没什么。'; } },
        ],
        deep: [
          { t: '回塔拉去', r: s => { s.place='小丘郡'; s.flag('dp_return'); s.add({fars:3,will:2}); return '你回了塔拉。小丘郡的墙还没修完；深池的袖标你没有交。'; } },
          { t: '留在伦蒂尼姆', r: s => { s.add({will:2,fars:2}); return '你留在了伦蒂尼姆。城里的口音换了一种。'; } },
        ],
        court: [
          { t: '跟着王庭撤', r: s => { s.leaveCareer(); s.setCareer('流民',0); s.place='乡下'; s.add({fars:3,will:2}); return '你跟着队伍往边境走。走到一半，队伍就散了。'; } },
          { t: '留下，把徽记摘了', roles:['noble'], r: s => { s.leaveCareer(); s.setCareer('流民',0); s.place='伦蒂尼姆'; s.add({will:3,know:2}); return '你把徽记扔进河里。城里的风一吹，没人知道你从前跟着谁。'; } },
        ],
      }
    },
  ]
};
