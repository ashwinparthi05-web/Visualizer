import { AlgorithmCodeMap } from '../../types/trace';
import { CODE_BANK_PART1 } from './part1_linear_hash';
import { CODE_BANK_PART2 } from './part2_trees_heaps';
import { CODE_BANK_PART3 } from './part3_graphs';
import { CODE_BANK_PART4 } from './part4_dp_greedy';
import { CODE_BANK_PART5 } from './part5_strings_math';

export const FULL_CODE_BANK: Record<string, AlgorithmCodeMap> = {
  ...CODE_BANK_PART1,
  ...CODE_BANK_PART2,
  ...CODE_BANK_PART3,
  ...CODE_BANK_PART4,
  ...CODE_BANK_PART5,
};
