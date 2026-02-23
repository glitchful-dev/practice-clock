import type { PhraseWord } from '../../../types';
import styles from './WordButton.module.css';

interface WordButtonProps {
  word: PhraseWord;
  onClick: (word: PhraseWord) => void;
  disabled: boolean;
  isShaking: boolean;
  isUsed: boolean;
}

export const WordButton: React.FC<WordButtonProps> = ({
  word,
  onClick,
  disabled,
  isShaking,
  isUsed,
}) => {
  const classNames = [
    styles.wordButton,
    isShaking && styles.shake,
    isUsed && styles.used,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      className={classNames}
      onClick={() => onClick(word)}
      disabled={disabled || isUsed}
    >
      {word.text}
    </button>
  );
};
