export const QUESTION_MODES = {
  CURRENT_TIME: 'current_time',
  OFFSET_MINUTES: 'offset_minutes',
  OFFSET_HOURS_MINUTES: 'offset_hours_minutes',
  CLOCK_PHRASES: 'clock_phrases',
} as const;

export type QuestionMode = typeof QUESTION_MODES[keyof typeof QUESTION_MODES];

export const QUESTION_MODE_LABELS: Record<QuestionMode, string> = {
  [QUESTION_MODES.CURRENT_TIME]: 'What time is it now?',
  [QUESTION_MODES.OFFSET_MINUTES]: 'What time will/was it X minutes from now/ago?',
  [QUESTION_MODES.OFFSET_HOURS_MINUTES]: 'What time will/was it X hours, Y minutes from now/ago?',
  [QUESTION_MODES.CLOCK_PHRASES]: 'Clock phrases (quarter past, half past, etc.)',
};

export const OFFSET_RANGES = {
  MINUTES_ONLY: { min: 5, max: 55 },
  HOURS: { min: 1, max: 11 },
  MINUTES_WITH_HOURS: { min: 0, max: 59 },
} as const;
