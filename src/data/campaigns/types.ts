/* 战役数据结构的共享类型：拆成四个分片后放在这里，避免每片重复声明。 */
import type { CampaignStage } from '../../types';
import type { Perspective } from '../career/perspective';

export interface CampaignDef {
  id: string;
  name: string;
  intensity?: number;
  year: number;
  month: number;
  stages: CampaignStage[];
  /** 可选：本战役按职业（必要时按状态，如所属军队）覆写视角（不写就用全局 perspectiveOf）。
      用于「你站在哪一边」比「你干哪一行」更重要的战役，目前只有 zerograd_joint。 */
  perspOf?: (career: string, s?: import('../../types').State) => Perspective | null;
  /** 战役走完时的一次性收尾（记录完成标记等） */
  onEnd?: (s: import('../../types').State) => void;
  /** 战役期间每日风险暴露量；0 表示无源石暴露。默认 2。 */
  dailyExposure?: number;
  /** 战役日常句基调；quiet 用于议会/仪式战役，默认 battle。 */
  dailyTone?: 'battle' | 'quiet';
}
