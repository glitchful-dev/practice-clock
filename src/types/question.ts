export interface ClockTime {
  hours: number;
  minutes: number;
}

export interface TimeOffset {
  hours: number;
  minutes: number;
}

import type { ClockPhraseData } from './clockPhrases';

export interface Question {
  displayTime: ClockTime;
  correctAnswer: ClockTime;
  questionText: string;
  offset?: TimeOffset;
  clockPhraseData?: ClockPhraseData;
}

export interface UserAnswer {
  hourTens: number;
  hourOnes: number;
  minuteTens: number;
  minuteOnes: number;
}
