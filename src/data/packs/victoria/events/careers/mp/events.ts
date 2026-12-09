import type { EventDef } from '../../../../../../types';

export const VIC_CAREER_MP: EventDef[] = [
{
    id:'chain_victoria_mp', w:6, once:true, pri:1,
    cond:s => s.country==='维多利亚' && s.career==='议员' && s.careerTier>=1 && s.stats.fame>=25 && s.age>=28,
    text:s => '议会要表决一项法案：工厂的工时与赔偿。两边都在数票，数到你这里。',
    choices:[
      { t:'投给工人', r:s => { s.add({fame:4,will:3,wealth:-2}); s.flag('mp_reform'); return '投完了。散会时有人笑着握你的手，握得很用力。'; } },
      { t:'投给厂主', r:s => { s.add({wealth:4,fame:1,will:-2}); return '投完了。第二天，你的账户里多了一笔「咨询费」。'; } },
      { t:'弃权，回去听选区怎么说', r:s => { s.add({know:2,fame:-1}); return '你弃权了。法案一票之差没过。有人记下了这一票。'; } }
    ]
  },
{
    id:'vic_parliament', w:6, once:false,
    cond:s => s.country==='维多利亚' && s.career==='议员' && s.age>=25,
    text:s => '议会要表决一份法案。名字很长，内容简单：是否拨款给感染者建专门收治区。有人来找你，说反对有好处；也有人来说，投赞成才有人记住你。',
    choices:[
      { t:'投反对', r:s => { s.add({wealth:2,know:2,fame:-1}); return '法案没通过。散会时有人拍你的肩，说你是明白人。'; } },
      { t:'投赞成', r:s => { s.add({fame:3,will:2,wealth:-1}); return '法案还是没通过，但你的名字被抗议者铭记。'; } },
      { t:'弃权', r:s => { s.add({know:2,fars:1}); return '你弃权了。两边都不满意，但都没得罪。'; } }
    ]
  }
];
