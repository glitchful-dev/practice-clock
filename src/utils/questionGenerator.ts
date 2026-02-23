import {
  QUESTION_MODES,
  GRANULARITY_VALUES,
  OFFSET_RANGES,
  QUARTER_HOUR_MINUTES,
  type Granularity,
} from '../constants';
import type { Settings, Question, ClockTime } from '../types';
import { addTime, subtractTime, randomInt, randomFromArray } from './timeCalculations';
import { generateClockPhraseData } from './clockPhraseGenerator';

function roundToGranularity(minutes: number, granularity: Granularity): number {
  const validValues = GRANULARITY_VALUES[granularity];
  return validValues.reduce((closest, val) =>
    Math.abs(val - minutes) < Math.abs(closest - minutes) ? val : closest
  );
}

function generateRandomTime(granularity: Granularity): ClockTime {
  const validMinutes = GRANULARITY_VALUES[granularity];
  return {
    hours: randomInt(1, 12),
    minutes: randomFromArray(validMinutes),
  };
}

function formatMinutePlural(count: number): string {
  return count === 1 ? 'minute' : 'minutes';
}

function formatHourPlural(count: number): string {
  return count === 1 ? 'hour' : 'hours';
}

export function generateQuestion(settings: Settings): Question {
  const { questionMode, granularity } = settings;
  const validMinutes = GRANULARITY_VALUES[granularity];

  const answerTime = generateRandomTime(granularity);

  switch (questionMode) {
    case QUESTION_MODES.CURRENT_TIME:
      return {
        displayTime: answerTime,
        correctAnswer: answerTime,
        questionText: 'What time is it?',
      };

    case QUESTION_MODES.OFFSET_MINUTES: {
      let offsetMinutes = randomInt(
        OFFSET_RANGES.MINUTES_ONLY.min,
        OFFSET_RANGES.MINUTES_ONLY.max
      );
      offsetMinutes = roundToGranularity(offsetMinutes, granularity);
      if (offsetMinutes === 0) offsetMinutes = validMinutes[1] || 5;

      const isFuture = Math.random() < 0.5;
      const displayTime = isFuture
        ? subtractTime(answerTime, { hours: 0, minutes: offsetMinutes })
        : addTime(answerTime, { hours: 0, minutes: offsetMinutes });

      const questionText = isFuture
        ? `What time will it be in ${offsetMinutes} ${formatMinutePlural(offsetMinutes)}?`
        : `What time was it ${offsetMinutes} ${formatMinutePlural(offsetMinutes)} ago?`;

      return {
        displayTime,
        correctAnswer: answerTime,
        questionText,
        offset: { hours: 0, minutes: offsetMinutes },
      };
    }

    case QUESTION_MODES.OFFSET_HOURS_MINUTES: {
      const offsetHours = randomInt(OFFSET_RANGES.HOURS.min, OFFSET_RANGES.HOURS.max);
      const offsetMinutes = randomFromArray(validMinutes);

      const isFuture = Math.random() < 0.5;
      const displayTime = isFuture
        ? subtractTime(answerTime, { hours: offsetHours, minutes: offsetMinutes })
        : addTime(answerTime, { hours: offsetHours, minutes: offsetMinutes });

      const minutePart = offsetMinutes > 0
        ? ` and ${offsetMinutes} ${formatMinutePlural(offsetMinutes)}`
        : '';

      const questionText = isFuture
        ? `What time will it be in ${offsetHours} ${formatHourPlural(offsetHours)}${minutePart}?`
        : `What time was it ${offsetHours} ${formatHourPlural(offsetHours)}${minutePart} ago?`;

      return {
        displayTime,
        correctAnswer: answerTime,
        questionText,
        offset: { hours: offsetHours, minutes: offsetMinutes },
      };
    }

    case QUESTION_MODES.CLOCK_PHRASES: {
      const minutes = randomFromArray([...QUARTER_HOUR_MINUTES]);
      const hours = randomInt(1, 12);
      const displayTime = { hours, minutes };
      const clockPhraseData = generateClockPhraseData(hours, minutes);

      return {
        displayTime,
        correctAnswer: displayTime,
        questionText: 'What time is it?',
        clockPhraseData,
      };
    }

    default:
      throw new Error(`Unknown question mode: ${questionMode}`);
  }
}
