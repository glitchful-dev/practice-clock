import styles from './PhraseBuilder.module.css';

interface PhraseBuilderProps {
  selectedWords: string[];
  correctPhrase: string[];
}

export const PhraseBuilder: React.FC<PhraseBuilderProps> = ({
  selectedWords,
  correctPhrase,
}) => {
  const totalSlots = correctPhrase.length;

  return (
    <div className={styles.phraseBuilder}>
      {Array.from({ length: totalSlots }, (_, i) => (
        <span
          key={i}
          className={`${styles.slot} ${selectedWords[i] ? styles.filled : ''}`}
        >
          {selectedWords[i] || '_____'}
        </span>
      ))}
    </div>
  );
};
