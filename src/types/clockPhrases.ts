export type PhraseWordType = 'hour' | 'keyword' | 'distractor';

export interface PhraseWord {
  id: string;
  text: string;
  type: PhraseWordType;
  isCorrect: boolean;
}

export interface ClockPhraseData {
  correctPhrase: string[];
  wordBank: PhraseWord[];
}

export interface ClockPhrasesState {
  selectedWords: string[];
  mistakesCount: number;
  lastWrongWord: string | null;
}
