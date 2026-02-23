export interface ClockTime {
  hours: number;
  minutes: number;
}

export interface TimeOffset {
  hours: number;
  minutes: number;
}

export interface Question {
  displayTime: ClockTime;
  correctAnswer: ClockTime;
  questionText: string;
  offset?: TimeOffset;
}

export interface UserAnswer {
  hourTens: number;
  hourOnes: number;
  minuteTens: number;
  minuteOnes: number;
}
