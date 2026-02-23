import type { QuestionMode } from '../constants/questionModes';
import type { Granularity } from '../constants/granularity';

export interface Settings {
  questionMode: QuestionMode;
  granularity: Granularity;
}
