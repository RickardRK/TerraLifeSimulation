import type { CampaignDef } from '../../../campaigns/types';

export const coffin_lab: CampaignDef = {
  id: 'coffin_lab',
  name: '石棺研究所',
  intensity: 3,
  year: 1077,
  month: 4,
  stages: [
    {
      text: '研究所从各处挑人，条件是「识字、手稳、不问」。你被挑中了，调令上只写了三个字：去报到。',
      choices: [
        { t: '去报到', r: s => { s.add({know:2,vit:1}); s.startCampaign('coffin_lab'); return '你去了。研究所的墙是新的，门是从里面锁的。'; } },
        { t: '找借口推掉', r: s => { s.add({fars:3,will:1,fame:-1}); return '你推掉了。调令收回去的时候，来人看了你很久。'; } },
        { t: '先去打听里面在做什么', r: s => { s.add({know:3,fars:1}); return '你打听到几个词。没有一个听起来像好事。'; } },
      ]
    },
    {
      text: '里面的人只谈编号，不谈名字。你被分到一张桌子，桌上放着一沓没有署名的表格。',
      choices: [
        { t: '照着做，不多问', r: s => { s.add({know:3,will:-1,wealth:1}); return '你做了一季。表格一张张填满，人一个个变少。'; } },
        { t: '偷偷抄一份数据', r: s => { s.add({know:4,fame:-1}); if (s.risk(0.2)) { s.add({vit:-4}); return '你抄到一半，有人从后面走过来。你没有回头。'; } return '你把抄好的东西缝进大衣里。'; } },
        { t: '记住那些名字', r: s => { s.add({know:3,will:3}); return '你把名字记在脑子里。后来有些名字，你再也想不起来。'; } },
      ]
    },
    {
      text: '那天夜里，研究所的灯全灭了。等外面的人反应过来，里面已经没了一大半。',
      choices: [
        { t: '冲进去抢出资料', r: s => { s.add({know:4,arts:2,vit:-3}); if (s.risk(0.4)) { s.die('死在石棺事件的那一夜'); return '你冲进去了。里面很黑，也很静。'; } return '你抢出一箱纸。后来那些纸成了你唯一没被收走的东西。'; } },
        { t: '躲进储物间，别出声', roles:['civilian','student','noble','infected','retired'], r: s => { s.add({fars:3,will:2}); return '你在储物间躲了一夜。外面的人走路很轻。'; } },
        { t: '带里面的人往外跑', r: s => { s.add({will:4,fame:3,vit:-4}); if (s.risk(0.3)) { s.die('死在石棺事件的夜里'); return '你带出来几个人，最后那个没能跟上。'; } return '你带出来五个人。他们都改了名字。'; } },
      ]
    },
    {
      text: '活下来的人被带走问话，回来之后改了自己的名字。研究所被填平了，上面盖了别的东西。',
      choices: [
        { t: '把名字改掉，把事忘掉', r: s => { s.add({fars:3,will:2,wealth:-1}); s.leaveCareer(); s.setCareer('流民',0); return '你改了名字。后来再有人问起，你说你没听说过那个研究所。'; } },
        { t: '把资料藏好，等以后', r: s => { s.add({know:3,will:3,fame:-1}); return '你把资料藏在地板下面。很多年后，它们还在那里。'; } },
        { t: '去找当年一起活下来的人', r: s => { s.add({fars:3,know:2,will:2}); return '你找到两个。第三个的名字，已经没人记得。'; } },
      ]
    },
  ]
};
