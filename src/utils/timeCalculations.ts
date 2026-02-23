import type { ClockTime, TimeOffset, UserAnswer } from '../types';

const MINUTES_IN_12_HOURS = 720;

export function addTime(time: ClockTime, offset: TimeOffset): ClockTime {
  let totalMinutes = time.hours * 60 + time.minutes;
  totalMinutes += offset.hours * 60 + offset.minutes;

  totalMinutes = ((totalMinutes % MINUTES_IN_12_HOURS) + MINUTES_IN_12_HOURS) % MINUTES_IN_12_HOURS;
  if (totalMinutes === 0) totalMinutes = MINUTES_IN_12_HOURS;

  const hours = Math.floor(totalMinutes / 60) || 12;
  const minutes = totalMinutes % 60;

  return { hours, minutes };
}

export function subtractTime(time: ClockTime, offset: TimeOffset): ClockTime {
  return addTime(time, {
    hours: -offset.hours,
    minutes: -offset.minutes,
  });
}

export function isAnswerCorrect(answer: UserAnswer, correct: ClockTime): boolean {
  const answerHours = answer.hourTens * 10 + answer.hourOnes;
  const answerMinutes = answer.minuteTens * 10 + answer.minuteOnes;

  return answerHours === correct.hours && answerMinutes === correct.minutes;
}

export function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function randomFromArray<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}
