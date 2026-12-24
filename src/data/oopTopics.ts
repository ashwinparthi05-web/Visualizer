import { OopTopic } from './oopTopicsTypes';
import { OOP_TIER1_BEGINNER_A } from './oop/tier1BeginnerA';
import { OOP_TIER1_BEGINNER_B } from './oop/tier1BeginnerB';
import { OOP_TIER2_PILLARS_A } from './oop/tier2PillarsA';
import { OOP_TIER2_PILLARS_B } from './oop/tier2PillarsB';
import { OOP_TIER2_PILLARS_C } from './oop/tier2PillarsC';
import { OOP_TIER3_ADVANCED_A } from './oop/tier3AdvancedA';
import { OOP_TIER3_ADVANCED_B } from './oop/tier3AdvancedB';
import { OOP_TIER4_MASTER_A } from './oop/tier4MasterA';
import { OOP_TIER4_MASTER_B } from './oop/tier4MasterB';

export * from './oopTopicsTypes';

export const OOP_TOPICS: OopTopic[] = [
  ...OOP_TIER1_BEGINNER_A,
  ...OOP_TIER1_BEGINNER_B,
  ...OOP_TIER2_PILLARS_A,
  ...OOP_TIER2_PILLARS_B,
  ...OOP_TIER2_PILLARS_C,
  ...OOP_TIER3_ADVANCED_A,
  ...OOP_TIER3_ADVANCED_B,
  ...OOP_TIER4_MASTER_A,
  ...OOP_TIER4_MASTER_B,
];

export const OOP_TOPIC_MAP = new Map<string, OopTopic>(
  OOP_TOPICS.map((topic) => [topic.slug, topic])
);

export const TOTAL_OOP_SUBTYPES = OOP_TOPICS.reduce(
  (sum, topic) => sum + topic.subTypes.length,
  0
);
