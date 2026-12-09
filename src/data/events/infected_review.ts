import type { EventDef, State } from "../../types";
import { careerIn } from "../core/cond";

/* 感染者就业审查：只在严苛/中等国家、只对体面职业、按国家给权重与冷却。
   乌萨斯在 1102 新乌萨斯后停；维多利亚在 1099 共和国后停。 */

const WHITE_COLLAR = ['文官', '学者', '议员', '公司职员', '商人'];

interface Policy {
  country: string;
  level: 'strict' | 'medium';
  maxYear: number;
  weight: number;
  cooldown: number;
  minTier: number;
  minFame: number;
  dismiss: number;
}

const POLICIES: Policy[] = [
  { country: '乌萨斯', level: 'strict', maxYear: 1101, weight: 10, cooldown: 4, minTier: 1, minFame: 6, dismiss: 0.70 },
  { country: '维多利亚', level: 'medium', maxYear: 1098, weight: 5, cooldown: 4, minTier: 2, minFame: 10, dismiss: 0.35 }
];

function canReview(s: State, p: Policy): boolean {
  if (!s.infected || s.age < 18) return false;
  if (s.country !== p.country) return false;
  if (!WHITE_COLLAR.includes(s.career)) return false;
  if (s.year > p.maxYear) return false;
  if (s.careerTier < p.minTier && s.stats.fame < p.minFame) return false;
  return s.year - (s.lastInfectedJobYear ?? -Infinity) >= p.cooldown;
}

function reviewText(s: State, p: Policy): string {
  const desk = careerIn(['文官', '议员', '公司职员'])(s);
  const academic = s.career === '学者';
  const trade = s.career === '商人';
  if (p.country === '乌萨斯') {
    if (academic) return '学院把你的教席材料调走了。审查的人没有提“辞退”，只说要重新核对你的讲义和论文；办公室门口多了一张登记表。';
    if (trade) return '商会把你的账目调走了。审查的人说只是核对税目，可他们问的每一笔都绕开了账本，只问你和谁做过生意。';
    if (desk) return '你的档案被' + securityBureau(s) + '的人调走了。他们没直接说辞退，只让你去窗口“说明情况”；窗口后面的人正在翻你的任免记录。';
    return '体检表上多了一行红字。管事的没有直接说辞退，只让你去' + securityBureau(s) + '的窗口“说明情况”；窗口后面的人正在翻你的档案。';
  }
  if (academic) return '学院的董事会把你的教席材料抽了出去。复核表上有一栏写着“是否继续留任”，旁边没有人签字；同事在走廊里避开你的目光。';
  if (trade) return '商会的复核官把你的账本调走了。他说只是核对税目，可问的全是客户和货路；港口那边开始有人退单。';
  if (desk) return '议会医务室把你的档案调了出来。复核官说只是例行核对，可表上有一栏“是否继续留任”；你的上司让你先回家等通知。';
  return '议会医务室把你的档案抽了出来。厂医说只是例行复核，可复核表上有一栏写着“是否继续留任”，旁边没有人签字。';
}

function makeChoices(p: Policy) {
  return (s: State) => {
    const resist = Math.min(0.25, (s.stats.will + s.stats.fame * 2) / 400);
    const lose = Math.max(0.2, p.dismiss - resist);
    return [
      {
        t: '配合审查，把档案交上去',
        r: (st: State) => {
          st.lastInfectedJobYear = st.year;
          if (st.chance(lose)) {
            st.setCareerTier(0);
            st.add({ will: 2, fame: -2, wealth: -1 });
            return '审查结束了。你的名字从原岗位上被划掉，调去下面一层；工位第二天就坐了别人。';
          }
          st.add({ will: 1, fame: 1 });
          return '审查结束了。他们让你先回去等通知；通知一直没来，但工位还留着。';
        }
      },
      {
        t: '托关系，把这件事压下去',
        req: (st: State) => st.stats.wealth >= 2,
        reqText: '需要财富 2',
        r: (st: State) => {
          st.lastInfectedJobYear = st.year;
          st.add({ wealth: -2 });
          if (st.chance(lose * 0.6)) {
            st.setCareerTier(0);
            st.add({ fame: -1, will: 1 });
            return '钱花了，关系没办成。你被调去一个没有名字的岗位，级别降了一档，但人还在编制里。';
          }
          st.add({ fame: 1, will: 1 });
          return '钱花了，事情压下去了。没有人再提那份档案。';
        }
      },
      {
        t: '主动辞职，不给他们开口的机会',
        r: (st: State) => {
          st.lastInfectedJobYear = st.year;
          st.leaveCareer(); st.leaveToRefugee();
          st.add({ will: 3, fame: -1 });
          return '你把辞呈放在桌上，没有等答复。走出去的时候，门卫没有拦你。';
        }
      }
    ];
  };
}

const URSUS_POLICY = POLICIES[0];
const VICTORIA_POLICY = POLICIES[1];

function securityBureau(s: State): string {
  if (s.year > 1102 || (s.year === 1102 && s.month >= 4)) return '新政府的人';
  if (s.year === 1102 && s.month >= 2) return '特辖局';
  return '第三局';
}

export const EVENTS: EventDef[] = [
  {
    id: 'infected_job_review_ursus', w: URSUS_POLICY.weight, once: false, pri: 1, cooldown: URSUS_POLICY.cooldown,
    cond: (s: State) => canReview(s, URSUS_POLICY),
    text: (s: State) => reviewText(s, URSUS_POLICY),
    choices: makeChoices(URSUS_POLICY)
  },
  {
    id: 'infected_job_review_victoria', w: VICTORIA_POLICY.weight, once: false, pri: 1, cooldown: VICTORIA_POLICY.cooldown,
    cond: (s: State) => canReview(s, VICTORIA_POLICY),
    text: (s: State) => reviewText(s, VICTORIA_POLICY),
    choices: makeChoices(VICTORIA_POLICY)
  }
];
