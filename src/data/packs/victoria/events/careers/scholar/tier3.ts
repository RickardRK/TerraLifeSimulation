import type { EventDef } from '../../../../../../types';
import { atCareerPlace } from '../../../../../core/cond';
import { victoriaEra } from '../../../../../world/victoria';

/* 维多利亚职业：学者 / vic_scholar_t3（T3 学会会员；旧 events.ts 保留，不并入本文件） */

export const VIC_SCHOLAR_TIER3: EventDef[] = [
  {
    id: 'vic_scholar_t3', w: 6, pri: 1, once: true, after: ['E:vic_scholar_t2'],
    cond: s => s.country === '维多利亚' && s.career === '学者' && s.careerTier >= 2 && s.has('vic_scholar_t2') && s.age >= 26
      && atCareerPlace(s),
    text: s => {
      if ((victoriaEra(s) === 'crown' || victoriaEra(s) === 'interregnum')) return s.estate === '贵族'
        ? '家里替你活动过，学会的名册上添了你的名字。学院的旧册子要清一批，命令是公爵的书记带来的——里面有几个公爵领的税册、几份被划掉名字的名单，还有你当年抄的讲义；书记要你亲手办。'
        : '你成了学会会员。学院的旧册子要清一批，命令是公爵的书记带来的——里面有几个公爵领的税册、几份被划掉名字的名单，还有你当年抄的讲义；书记要你亲手办。';
      return s.estate === '贵族'
        ? '家里替你活动过，学会的名册上添了你的名字。学院要把一批旧档案烧掉——里面有几个公爵领的税册、几份被划掉名字的名单，还有你当年抄的讲义。'
        : '你成了学会会员。学院要把一批旧档案烧掉——里面有几个公爵领的税册、几份被划掉名字的名单，还有你当年抄的讲义。';
    },
    choices: [
      { t: '亲手把箱子推进火里，只留下目录', r: s => { s.setCareerTier(Math.max(s.careerTier, 3)); s.add({ know: 2, wealth: 1, will: -3 }); return '箱子烧了一整夜。你留下了一本目录，上面只剩编号和页数，谁也对不上号。'; } },
      { t: '抽出最要紧的几页，其余的烧掉', r: s => { s.setCareerTier(Math.max(s.careerTier, 3)); s.add({ fars: 3, know: 2 }); if (s.chance(0.3)) { s.add({ fame: -2 }); return '少了几页的事后来还是被发现了。查的人没有问你，只在学会的名册上把你在的位置往后挪了一格。'; } return '你把几页纸藏进讲义夹层。灰烬凉了以后，学院里没有人再提起那批档案。'; } },
      { t: '把箱子封起来，写一张待查的条子', r: s => { s.setCareerTier(Math.max(s.careerTier, 3)); s.add({ will: 2, fame: 1, know: 1 }); if (s.chance(0.25)) { s.add({ wealth: -2 }); return '条子压了半年，学院换了人，箱子被搬进仓库最深处。你的选修课被排到了最偏的教室，没有人给你理由。'; } return '箱子封上了。第二年来查的人打开看了一眼，又把封条贴回去，什么也没拿走。'; } }
    ]
  }
];
