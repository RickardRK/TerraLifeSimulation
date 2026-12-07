import type { CampaignDef } from '../../../campaigns/types';

export const rebellion: CampaignDef = {
  id: 'rebellion',
  name: '大叛乱',
  intensity: 4,
  year: 1074,
  month: 12,
  stages: [
    {
      text: '1074 年冬，第六集团军占领格里高利省，把省议会全员以军法处死。命令传到你们营：收拾行装，向圣骏堡开拔。',
      choices: [
        { t: '跟着第六集团军走', roles: ['soldier'], r: s => { s.add({fame:2,will:2,vit:-1}); s.flag('rb_sixth'); return '你们连夜出发。路边的村子门窗紧闭，没有人出来看。'; } },
        { t: '把消息送给第五集团军', r: s => { s.add({fars:3,will:3,fame:-2}); s.flag('rb_report'); if (s.chance(0.3)) { s.add({vit:-5}); return '你绕小路把信送了出去。回营时，营门口已经换了岗。'; } return '信送到了。你不知道它最后落在谁手里。'; } },
        { t: '称病，留在营地', r: s => { s.add({fars:2,will:1,fame:-1}); s.flag('rb_stay'); return '你留在了营地。前线的消息一天比一天乱。'; } }
      ]
    },
    {
      text: '年末，第五集团军在圣骏堡城外迎面撞上第六、第八集团军。雪地上摆不开阵，命令一层层传下来，最后只剩下两个字：顶住。',
      choices: [
        { t: '守住自己这一段', roles: ['soldier'], r: s => { s.add({vit:-3,will:3,fame:2}); if (s.chance(0.25)) { s.die('死在大叛乱的第一场会战'); return '你没有等到换防。'; } return '你们守住了。撤下去的时候，阵地上还站着的人不到一半。'; } },
        { t: '带人往城边撤', r: s => { s.add({fars:3,will:2,fame:-2}); return '你带着几个人退到城墙根下。后面的人没有跟上来。'; } },
        { t: '去找能主事的人', r: s => { s.add({know:3,fars:2}); return '你找到一个参谋。他看了你一眼，说：现在没有人能主事。'; } }
      ]
    },
    {
      text: '第二年春天，第二、第七集团军从卡西米尔前线回援。战火沿着铁路烧遍乌萨斯，圣骏堡的城门关了整整一个冬天。',
      choices: [
        { t: '随援军回师', roles: ['soldier'], r: s => { s.add({fame:3,will:2,vit:-2}); s.flag('rb_return'); return '你们从西边回来。沿途的车站都停了，铁轨上全是雪。'; } },
        { t: '留在原地守粮道', r: s => { s.add({know:2,will:2,wealth:-1}); return '你留下来守粮道。前线缺的不是人，是能送到嘴里的东西。'; } },
        { t: '趁乱把家里人送走', r: s => { s.add({fars:4,will:2,wealth:-2}); s.flag('rb_family'); return '你把家里人送上了往北的车。车开走以后，你在站台上站了很久。'; } }
      ]
    },
    {
      text: '1076 年冬，叛乱平定。第六、第八集团军的军旗被收走，番号等着清算；活下来的人先要学会怎么在名册上消失。',
      choices: [
        { t: '交出兵籍，回地方', roles: ['soldier'], r: s => { s.leaveCareer(); s.setCareer('流民',0); s.add({will:3,fars:2}); return '你把军装叠好，交回去。走出营门的时候，没有人送你。'; } },
        { t: '留下来等整编', roles: ['soldier'], r: s => { s.add({will:2,fame:-1}); s.flag('rb_wait'); return '你留在了营里。整编的册子一本一本往下发，你的名字在很后面。'; } },
        { t: '去打听那些被裁掉的人', r: s => { s.add({know:3,fars:2,fame:-1}); return '你问了几个人。有人让你别问，有人自己也想知道。'; } }
      ]
    }
  ]
};
