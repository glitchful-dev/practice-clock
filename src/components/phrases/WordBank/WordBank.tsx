import type { PhraseWord } from '../../../types';
import { WordButton } from '../WordButton/WordButton';
import styles from './WordBank.module.css';

interface WordBankProps {
  words: PhraseWord[];
  selectedWords: string[];
  onWordClick: (word: PhraseWord) => void;
  shakingWord: string | null;
  disabled: boolean;
}

export const WordBank: React.FC<WordBankProps> = ({
  words,
  selectedWords,
  onWordClick,
  shakingWord,
  disabled,
}) => {
  return (
    <div className={styles.wordBank}>
      {words.map((word) => (
        <WordButton
          key={word.id}
          word={word}
          onClick={onWordClick}
          disabled={disabled}
          isShaking={shakingWord === word.text}
          isUsed={selectedWords.includes(word.text)}
        />
      ))}
    </div>
  );
};
