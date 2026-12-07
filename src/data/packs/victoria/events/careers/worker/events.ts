import type { EventDef } from '../../../../../../types';

export const VIC_CAREER_WORKER: EventDef[] = [
{
    id:'victoria_strike', w:8, once:true, pri:1,
    cond:s => s.country==='维多利亚' && s.career==='工人' && s.age>=16,
    text:s => '厂门口站满了人，谁都不说话。有人递给你一块木牌，上面写着停工两个字，字是新的。',
    choices:[
      { t:'举起来', r:s => { s.add({fame:4,will:3,wealth:-2}); if (s.chance(0.25)) { s.add({vit:-5}); return '第三天来了城防军。你的门牙掉了一颗，木牌被折成两段踩进泥里。'; } return '你们站了九天。厂主最后加了半成工钱，也记住了几副脸。'; } },
      { t:'从后门进厂', r:s => { s.add({wealth:2,fame:-4}); return '你照常上班。那天车间里只有你一个人的声音，很响。'; } },
      { t:'站远点看着', r:s => { s.add({will:2,know:1}); return '你站在街对面看了一天。回家路上你想，明年大概还会这样。'; } },
      { t:'给罢工的人送饭', r:s => { s.add({wealth:-1,fame:2,will:1}); return '你每天煮两锅土豆送过去。没人把你当英雄，但也没人饿着。'; } }
    ]
  },
{
    id:'victoria_floor', w:8, once:true, pri:1,
    cond:s => s.country==='维多利亚' && s.career==='工人' && s.age>=15,
    text:s => '机器卡住了。伸手去掏的是老汤姆，回来的只有半条胳膊。工头说这是他自己不注意，赔偿按最低档算。',
    choices:[
      { t:'签联名信，要个说法', r:s => { s.add({fame:4,will:3,wealth:-1}); if (s.chance(0.3)) { s.add({vit:-5}); s.flag('blacklisted'); return '第二天名单就贴出来了。你的名字在第一行，往后三个月没有厂肯要你。'; } return '赔的钱涨了两档。老汤姆没说什么，只是不再看那台机器。'; } },
      { t:'把机器修好，别耽误工', r:s => { s.add({know:3,wealth:1,will:-1}); return '你把卡住的东西掏了出来。工头拍了拍你的肩，说这才是明白人。'; } },
      { t:'辞工不干了', r:s => { s.add({will:2,wealth:-2}); s.setCareer('流民',0); return '你交了工牌走了。走出厂门的时候，正听见下一班的人在做安全宣誓。'; } }
    ]
  },
{
    id:'chain_victoria_union', w:6, once:true, pri:1,
    cond:s => s.country==='维多利亚' && s.career==='工人' && s.careerTier>=1 && s.stats.fame>=28,
    text:s => '厂里死了人。工友们问你要不要停工，厂主问你要不要「谈谈」。',
    choices:[
      { t:'停工', r:s => { s.add({fame:4,will:3,wealth:-2}); s.flag('union_lead'); if (s.chance(0.35)) { s.add({vit:-4}); s.flag('wanted'); return '停工了三天。第四天，名单上多了一个名字，你也在上面。'; } return '停了三天。厂主最后答应了赔偿，也答应了不再开夜班。'; } },
      { t:'只谈，不停工', r:s => { s.add({know:2,fame:1,wealth:-1}); return '你谈了。赔偿拿到了，夜班照旧。'; } },
      { t:'不掺和', r:s => { s.add({will:1,wealth:1}); return '你没掺和。厂里后来换了几个工头，你照旧上工。'; } }
    ]
  }
];
