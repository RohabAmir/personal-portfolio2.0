import type { IconType } from "react-icons";
import {
  LuPlug,
  LuMap,
  LuFlaskConical,
  LuReceipt,
  LuShieldCheck,
  LuKeyRound,
  LuRoute,
  LuCpu,
  LuBrain,
  LuChartLine,
  LuUsers,
  LuScale,
  LuHeadset,
  LuBriefcase,
} from "react-icons/lu";

/** Maps the string icon keys in data/caseStudy.ts to icon components. */
export const caseIcons: Record<string, IconType> = {
  plug: LuPlug,
  map: LuMap,
  flask: LuFlaskConical,
  receipt: LuReceipt,
  shield: LuShieldCheck,
  key: LuKeyRound,
  route: LuRoute,
  cpu: LuCpu,
  brain: LuBrain,
  chart: LuChartLine,
  users: LuUsers,
  scale: LuScale,
  headset: LuHeadset,
  briefcase: LuBriefcase,
};
