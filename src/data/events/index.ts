import type { EventDef } from "../../types";
import { EVENTS as MOD0 } from "./generic";  // generic
import { EVENTS as MOD1 } from "./multi";  // multi
import { EVENTS as MOD2 } from "./东";  // 东
import { EVENTS as MOD3 } from "../packs/ursus/events/index";  // 乌萨斯（拆成 4 片）
import { EVENTS as MOD4 } from "./伊比利亚";  // 伊比利亚
import { EVENTS as MOD5 } from "./卡兹戴尔";  // 卡兹戴尔
import { EVENTS as MOD6 } from "./kazimierz/index";  // 卡西米尔（按层级拆分）
import { EVENTS as MOD7 } from "./叙拉古";  // 叙拉古
import { EVENTS as MOD8 } from "./哥伦比亚";  // 哥伦比亚
import { EVENTS as MOD9 } from "./拉特兰";  // 拉特兰
import { EVENTS as MOD10 } from "./炎";  // 炎
import { EVENTS as MOD11 } from "./玻利瓦尔";  // 玻利瓦尔
import { EVENTS as MOD12 } from "../packs/victoria/events/index";  // 维多利亚（拆成 8 片）
import { EVENTS as MOD13 } from "./荒地";  // 荒地
import { EVENTS as MOD14 } from "./莱塔尼亚";  // 莱塔尼亚
import { EVENTS as MOD15 } from "./萨尔贡";  // 萨尔贡
import { EVENTS as MOD16 } from "./萨米";  // 萨米
import { EVENTS as MOD17 } from "../packs/kjerag/events/index";  // 谢拉格（拆成 4 片）
import { EVENTS as MOD18 } from "./阿戈尔";  // 阿戈尔
import { EVENTS as MOD19 } from "./雷姆必拓";  // 雷姆必拓
import { EVENTS as MOD20 } from "./echoes";  // 阵营选择回声
import { EVENTS as MOD21 } from "./courier";  // 全球信使职业线
import { EVENTS as MOD22 } from "./student_life";  // 学生日常/三年校园
import { EVENTS as MOD23 } from "./refugee";  // 流民转业
import { EVENTS as MOD24 } from "./infected_review";  // 感染者就业审查
import { EVENTS as MOD25 } from "./education_life";  // 13–15 校园/家学
import { EVENTS as MOD26 } from "./travel";  // D25 临时出国/外派
import { EVENTS as MOD27 } from "./study_abroad";  // D26 无学校国家出国留学

export const EVENTS: EventDef[] = [
  ...MOD0,
  ...MOD1,
  ...MOD2,
  ...MOD3,
  ...MOD4,
  ...MOD5,
  ...MOD6,
  ...MOD7,
  ...MOD8,
  ...MOD9,
  ...MOD10,
  ...MOD11,
  ...MOD12,
  ...MOD13,
  ...MOD14,
  ...MOD15,
  ...MOD16,
  ...MOD17,
  ...MOD18,
  ...MOD19,
  ...MOD20,
  ...MOD21,
  ...MOD22,
  ...MOD23,
  ...MOD24,
  ...MOD25,
  ...MOD26,
  ...MOD27,
];
