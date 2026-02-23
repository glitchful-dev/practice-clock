import type { PhraseWord, ClockPhraseData } from '../../../types';
import { PhraseBuilder } from '../PhraseBuilder/PhraseBuilder';
import { WordBank } from '../WordBank/WordBank';
import styles from './ClockPhrasesInput.module.css';

interface ClockPhrasesInputProps {
  phraseData: ClockPhraseData;
  selectedWords: string[];
  onWordSelect: (word: PhraseWord) => void;
  shakingWord: string | null;
  isComplete: boolean;
}

export const ClockPhrasesInput: React.FC<ClockPhrasesInputProps> = ({
  phraseData,
  selectedWords,
  onWordSelect,
  shakingWord,
  isComplete,
}) => {
  return (
    <div className={styles.container}>
      <PhraseBuilder
        selectedWords={selectedWords}
        correctPhrase={phraseData.correctPhrase}
      />
      <WordBank
        words={phraseData.wordBank}
        selectedWords={selectedWords}
        onWordClick={onWordSelect}
        shakingWord={shakingWord}
        disabled={isComplete}
      />
    </div>
  );
};
