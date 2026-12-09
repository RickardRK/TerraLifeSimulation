import type { EventDef, State } from "../../types";
import { CAREERS } from "../career/careers";
import { COUNTRY_CAREER_POOLS } from "../career/careerPools";
import { localCareer } from "../career/careerTables";
import { canEnterCareer } from "../career/careerEligibility";
import { LOCAL_CAREERS } from "../career/careerTables";

/* 流民转业：每年一次，候选职业按本地表门禁筛，不用主 RNG 抽职业。 */

function refugeeJobs(s: State): string[] {
  const pool = (COUNTRY_CAREER_POOLS[s.country] && COUNTRY_CAREER_POOLS[s.country].length)
    ? COUNTRY_CAREER_POOLS[s.country]
    : (LOCAL_CAREERS[s.country] || []).map(c => c.id);
  return pool.filter(id => {
    if (id === '流民' || id === '拾荒') return false;
    if (s.infected && s.country === '乌萨斯' && ['文官','学者','议员','公司职员','商人'].includes(id)) return false;
    return canEnterCareer(s, id, { allowGlobal: true }).ok;
  });
}

function jobResult(s: State, id: string): string {
  if (['文官','议员','公司职员'].includes(id)) return '你去了官署/商行，先做文书。管事的问你以前在哪任职，你说了一个地方，他没有再追问。';
  if (id === '学者') return '你进了学院/研究院，先做旁听和整理。有人给你一张借阅条，说先熟悉目录。';
  if (id === '军人') return '你去了征兵处。登记的人问过你的旧伤，让你第二天来领装备。';
  if (id === '农人') return '你去了田庄。管事的看了你的手，让你先跟着下地，工钱按日结。';
  if (id === '商人') return '你在市场找了个摊位。管市场的吏员收了地皮钱，给你写了一个摊号。';
  return '你去了。工头看了你一眼，让你第二天来上工；没有问太多。';
}

function jobLabel(s: State, id: string): string {
  const lc: any = localCareer(s.country, id);
  const c: any = CAREERS[id];
  return (lc && lc.stages && lc.stages[0]) || (c && c.stages && c.stages[0]) || id;
}

export const EVENTS: EventDef[] = [
  {
    id: 'refugee_job_search', w: 6, once: false, pri: 1, cooldown: 3,
    cond: s => s.career === '流民' && s.age >= 18 && !s.has('retired') && !s.has('refugee_job_' + s.year),
    text: s => s.has('refugee_transition')
      ? '你刚失去了原来的差事，身上只剩下一点钱。城里有人招工，也有人说可以替你引荐；但每一处都先问你做过什么、身体怎么样、有没有案底。'
      : '你不能再这么漂下去了。城里有人招工，也有人说可以替你引荐；但每一处都先问你做过什么、身体怎么样、有没有案底。',
    choices: s => {
      const out: any[] = [];
      const jobs = refugeeJobs(s).slice(0, 2);
      for (const id of jobs) {
        out.push({
          t: '去当' + jobLabel(s, id),
          r: (st: State) => {
            st.flag('refugee_job_' + st.year);
            st.leaveCareer();
            st.setCareer(id, 0);
            st.add({ will: 1, wealth: 1 });
            return jobResult(st, id);
          }
        });
      }
      out.push({
        t: '先不找，继续混',
        r: (st: State) => {
          st.flag('refugee_job_' + st.year);
          st.add({ will: 2, fars: 1 });
          return '你又在城里晃了一年。认识的人越来越多，能借的钱越来越少。';
        }
      });
      return out;
    }
  }
];
