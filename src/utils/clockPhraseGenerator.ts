import { HOUR_WORDS, PHRASE_KEYWORDS } from '../constants/clockPhrases';
import type { PhraseWord, ClockPhraseData } from '../types/clockPhrases';

function buildCorrectPhrase(hours: number, minutes: number): string[] {
  const hourWord = HOUR_WORDS[hours];
  const nextHour = hours === 12 ? 1 : hours + 1;
  const nextHourWord = HOUR_WORDS[nextHour];

  switch (minutes) {
    case 0:
      return [hourWord, PHRASE_KEYWORDS.OCLOCK];
    case 15:
      return [PHRASE_KEYWORDS.QUARTER, PHRASE_KEYWORDS.PAST, hourWord];
    case 30:
      return [PHRASE_KEYWORDS.HALF, PHRASE_KEYWORDS.PAST, hourWord];
    case 45:
      return [PHRASE_KEYWORDS.QUARTER, PHRASE_KEYWORDS.TO, nextHourWord];
    default:
      throw new Error(`Invalid minutes for clock phrase: ${minutes}`);
  }
}

function isHourWord(word: string): boolean {
  return HOUR_WORDS.includes(word as typeof HOUR_WORDS[number]);
}

function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function getDistractorHours(hours: number, minutes: number): number[] {
  const distractors: number[] = [];
  const prevHour = hours === 1 ? 12 : hours - 1;
  const nextHour = hours === 12 ? 1 : hours + 1;

  if (minutes !== 45) {
    distractors.push(nextHour);
  } else {
    distractors.push(hours);
  }

  distractors.push(prevHour);

  let attempts = 0;
  while (distractors.length < 3 && attempts < 20) {
    const randomHour = Math.floor(Math.random() * 12) + 1;
    if (!distractors.includes(randomHour) && randomHour !== hours && (minutes !== 45 || randomHour !== nextHour)) {
      distractors.push(randomHour);
    }
    attempts++;
  }

  return distractors;
}

function generateDistractors(hours: number, minutes: number, correctPhrase: string[]): string[] {
  const distractors: string[] = [];

  if (!correctPhrase.includes(PHRASE_KEYWORDS.PAST)) distractors.push(PHRASE_KEYWORDS.PAST);
  if (!correctPhrase.includes(PHRASE_KEYWORDS.TO)) distractors.push(PHRASE_KEYWORDS.TO);
  if (!correctPhrase.includes(PHRASE_KEYWORDS.OCLOCK)) distractors.push(PHRASE_KEYWORDS.OCLOCK);
  if (!correctPhrase.includes(PHRASE_KEYWORDS.QUARTER)) distractors.push(PHRASE_KEYWORDS.QUARTER);
  if (!correctPhrase.includes(PHRASE_KEYWORDS.HALF)) distractors.push(PHRASE_KEYWORDS.HALF);

  const wrongHours = getDistractorHours(hours, minutes);
  wrongHours.forEach((h) => {
    const hourWord = HOUR_WORDS[h];
    if (!correctPhrase.includes(hourWord)) {
      distractors.push(hourWord);
    }
  });

  return distractors.slice(0, 6);
}

function generateWordBank(
  hours: number,
  minutes: number,
  correctPhrase: string[]
): PhraseWord[] {
  const words: PhraseWord[] = [];
  let idCounter = 0;

  correctPhrase.forEach((word) => {
    words.push({
      id: `word-${idCounter++}`,
      text: word,
      type: isHourWord(word) ? 'hour' : 'keyword',
      isCorrect: true,
    });
  });

  const distractors = generateDistractors(hours, minutes, correctPhrase);
  distractors.forEach((word) => {
    words.push({
      id: `word-${idCounter++}`,
      text: word,
      type: 'distractor',
      isCorrect: false,
    });
  });

  return shuffleArray(words);
}

export function generateClockPhraseData(hours: number, minutes: number): ClockPhraseData {
  const correctPhrase = buildCorrectPhrase(hours, minutes);
  const wordBank = generateWordBank(hours, minutes, correctPhrase);

  return { correctPhrase, wordBank };
}
