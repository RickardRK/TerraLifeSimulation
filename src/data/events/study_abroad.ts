import type { EventDef, State } from '../../types';
import { inYears } from '../core/cond';

/* D26：无学校国家（目前只有谢拉格）出国留学最小闭环。
   1. 16–18 岁的谢拉格角色在图里卡姆看到山外学院的告示，可选乌萨斯／维多利亚；
   2. 挂 travel.kind = 'study'：country/place 临时改到 host，career 临时为现有「学生」，
      careerCountry 记 host（临时学籍），三年后到期；
   3. 三年期满由 tick 收回本籍并设 study_abroad_returned / foreign_education；
   4. study_abroad_homecoming 决定去向：回乡（学生身份结束，回本地职业池），
      或留本地（接 host 学院聘书，migrateTo mode='career'，转 host 现有「学者」）。
   不新增职业：学生、学者都是现有职业。 */

function studyHostOf(s: State): string {
  const t = s.travel;
  if (t && t.kind === 'study') return t.hostCountry;
  return '';
}

/* 归国后 travel 已清空，靠入行时留下的国家标记认人。 */
function studiedHost(s: State): string {
  if (s.has('study_abroad_victoria')) return '维多利亚';
  if (s.has('study_abroad_ursus')) return '乌萨斯';
  return '';
}

function hostSeat(host: string): string {
  return host === '维多利亚' ? '伦蒂尼姆' : '圣骏堡';
}

export const EVENTS: EventDef[] = [
  {
    id: 'study_abroad_entry', w: 10, once: true, pri: 2,
    cond: s => s.country === '谢拉格' && inYears(1090, 1100)(s)
      && s.age >= 16 && s.age <= 18
      && !s.travel && !s.assignment && !s.has('retired')
      && s.career !== '学生',
    text: s => '图里卡姆的站台上贴着一张外文告示：山外有两所学院肯收谢拉格的孩子，读三年，学费和食宿自己出。谢拉格没有这样的学堂——这里的学问在蔓珠院的经卷里，也在车间的账本上。告示边上有人用炭笔添了一行：路费比学费还贵。',
    choices: [
      { t: '去乌萨斯，进圣骏堡的学院（学费 5）', req: st => st.stats.wealth >= 5, reqText: '家里凑不出这笔钱（需财富 5）',
        r: s => {
          s.add({ wealth: -5 });
          s.enterTravel('乌萨斯', '圣骏堡', 'study', s.year + 3);
          s.setCareer('学生', 0);
          s.add({ know: 1, fars: 1 });
          s.flag('study_abroad_ursus');
          return '你上了去圣骏堡的列车。山口的风灌进车厢，你把书箱抱在腿上，怕它被颠散。';
        } },
      { t: '去维多利亚，进伦蒂尼姆的学院（学费 6）', req: st => st.stats.wealth >= 6, reqText: '家里凑不出这笔钱（需财富 6）',
        r: s => {
          s.add({ wealth: -6 });
          s.enterTravel('维多利亚', '伦蒂尼姆', 'study', s.year + 3);
          s.setCareer('学生', 0);
          s.add({ know: 1, fars: 1 });
          s.flag('study_abroad_victoria');
          return '你出了图里卡姆的关口，在边境换乘维多利亚的列车，一路进伦蒂尼姆。站台的钟比图里卡姆的准，人比图里卡姆的多。';
        } },
      { t: '留下，跟家里学手上的活',
        r: s => {
          s.add({ will: 2, know: 1 });
          return '你把告示上的地址抄下来，收进箱底。第二天照旧上山、上工，没有人再提这件事。';
        } }
    ]
  },
  {
    id: 'study_abroad_lecture', w: 9, once: true, pri: 2,
    cond: s => !!s.travel && s.travel.kind === 'study'
      && s.career === '学生'
      && (s.travel.hostCountry === '乌萨斯' || s.travel.hostCountry === '维多利亚')
      && (s.place === '圣骏堡' || s.place === '伦蒂尼姆')
      && s.age >= 16 && inYears(1090, 1102)(s),
    text: s => studyHostOf(s) === '维多利亚'
      ? '伦蒂尼姆的学院把公开课排在一间旧厂房改的教室里。讲的是蒸汽和税，讲到一半，外面的汽笛响了，先生等它响完才继续。下课以后，有人问你是从哪来的。'
      : '圣骏堡的学院借了一间礼堂办公开课。台上的人讲帝国怎么收税，讲到底下有人咳嗽，没有人回头。散场时你听见两个本地学生低声说：山那边来的，也来听这个。',
    choices: [
      { t: '把听到的都记下来', r: s => { s.add({ know: 3, will: 1 }); return '你记满了半本。回去的路上，有几个词在脑子里翻来覆去。'; } },
      { t: '下课以后追出去问那个问题', r: s => { s.add({ know: 2, fars: 2 }); return '先生停下脚步，看了你一会儿，说：这个问题在山那边问不出口，在这儿也未必有人答。'; } },
      { t: '先跟同班的人认识认识', r: s => { s.add({ fame: 2, will: 1 }); return '你记住了几张嘴和几个名字。有人把笔记借给你抄。'; } }
    ]
  },
  {
    id: 'study_abroad_campus', w: 9, once: true, pri: 2,
    cond: s => !!s.travel && s.travel.kind === 'study'
      && s.career === '学生'
      && (s.travel.hostCountry === '乌萨斯' || s.travel.hostCountry === '维多利亚')
      && (s.place === '圣骏堡' || s.place === '伦蒂尼姆')
      && s.year - s.travel.startedYear >= 1 && inYears(1090, 1102)(s),
    text: s => studyHostOf(s) === '维多利亚'
      ? '第二年起，日子固定下来：早上进馆，傍晚回住处，雨一直下。同屋的人打算毕业后进厂，你还在抄一本借来的旧书；书页边上是上一个人的批注。'
      : '第二年起，日子固定下来：早上进馆，傍晚回住处。圣骏堡的冬天冷，墨水在瓶里冻过，你把它捂在怀里，等化开了再写。',
    choices: [
      { t: '把结业的考试应付过去', r: s => { s.add({ know: 3, will: 2 }); return '考试考了三天。交卷以后，你才发现自己已经能听懂先生的口音了。'; } },
      { t: '去城里找找毕业以后的去处', r: s => { s.add({ fars: 2, fame: 1, wealth: 1 }); return '你跑了几处门房，留下名字。有人让你等消息，有人直接说不要山外来的。'; } },
      { t: '省下钱，给家里写一封长信', r: s => { s.add({ will: 2, know: 1 }); return '你写了六页，把学院、城里的街和吃的东西都写进去。寄出去以后，才想起家里没人识字。'; } }
    ]
  },
  {
    id: 'study_abroad_homecoming', w: 20, once: true, pri: 1,
    cond: s => s.country === '谢拉格'
      && s.has('study_abroad_returned') && !s.has('study_abroad_settled')
      && (s.has('study_abroad_ursus') || s.has('study_abroad_victoria')),
    text: s => '三年学满，你带着几箱书回到谢拉格。图里卡姆的站台上，家里的信和学院开的那封聘书叠在一起：一封催你回山里去，一封没有明说，却把聘期和薪水都写清楚了。',
    choices: [
      { t: '回乡：把书箱搬回家里', r: s => {
        s.leaveCareer();
        s.flag('study_abroad_settled');
        s.add({ will: 2, fame: 1, know: 1 });
        return '你把书箱搬回家里。箱子里有几本没人看得懂的书，家里的人翻了翻，又合上了。';
      } },
      { t: '去山外：接下学院的聘书', req: s => s.has('foreign_education') && s.stats.know >= 40,
        reqText: '学院没有留你的意思（需学识 40）',
        r: s => {
          const host = studiedHost(s) || '乌萨斯';
          const place = hostSeat(host);
          s.leaveCareer();
          s.migrateTo(host, place, 'town', '学成留用', 'career');
          s.setCareer('学者', 0);
          s.flag('study_abroad_settled');
          s.add({ know: 3, fame: 2, will: 1 });
          return '你回了' + place + '。学院给了一间小屋和一份课表，薪水不高，够你留下来接着读。';
        } }
    ]
  }
];
