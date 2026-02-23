import { useEffect, useState, useRef } from 'react';
import { useAppContext } from '../../context/AppContext';
import { AnalogClock } from '../../components/clock/AnalogClock/AnalogClock';
import { TimeInput } from '../../components/scroller/TimeInput/TimeInput';
import { Button } from '../../components/common/Button/Button';
import { generateQuestion } from '../../utils/questionGenerator';
import { isAnswerCorrect } from '../../utils/timeCalculations';
import styles from './PracticeScreen.module.css';

function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export const PracticeScreen: React.FC = () => {
  const { state, dispatch } = useAppContext();
  const { currentQuestion, userAnswer, settings, correctCount } = state;
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const lastTickRef = useRef(Date.now());

  useEffect(() => {
    if (!currentQuestion) {
      const question = generateQuestion(settings);
      dispatch({ type: 'SET_QUESTION', payload: question });
    }
  }, [currentQuestion, settings, dispatch]);

  useEffect(() => {
    let intervalId: number;

    const tick = () => {
      if (!document.hidden) {
        const now = Date.now();
        const delta = Math.floor((now - lastTickRef.current) / 1000);
        if (delta >= 1) {
          setElapsedSeconds((prev) => prev + delta);
          lastTickRef.current = now;
        }
      } else {
        lastTickRef.current = Date.now();
      }
    };

    const handleVisibilityChange = () => {
      lastTickRef.current = Date.now();
    };

    intervalId = window.setInterval(tick, 1000);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      clearInterval(intervalId);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  const isCorrect = currentQuestion
    ? isAnswerCorrect(userAnswer, currentQuestion.correctAnswer)
    : false;

  const handleNext = () => {
    dispatch({ type: 'INCREMENT_CORRECT' });
    const question = generateQuestion(settings);
    dispatch({ type: 'SET_QUESTION', payload: question });
    dispatch({ type: 'RESET_ANSWER', payload: question.correctAnswer });
  };

  const handleBack = () => {
    dispatch({ type: 'RETURN_TO_SETTINGS' });
  };

  if (!currentQuestion) {
    return <div className={styles.container}>Loading...</div>;
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <button className={styles.backButton} onClick={handleBack}>
          Back
        </button>
        <div className={styles.score}>
          <span>{correctCount} correct</span>
          <span className={styles.separator}>|</span>
          <span>{formatTime(elapsedSeconds)}</span>
        </div>
      </div>

      <div className={styles.main}>
        <div className={styles.clockContainer}>
          <AnalogClock time={currentQuestion.displayTime} />
        </div>

        <div className={styles.inputSection}>
          <p className={styles.question}>{currentQuestion.questionText}</p>

          <TimeInput
            value={userAnswer}
            onChange={(partial) => dispatch({ type: 'UPDATE_ANSWER', payload: partial })}
          />

          <div className={styles.buttonRow}>
            <Button onClick={handleNext} disabled={!isCorrect}>
              Next
            </Button>
            <span className={`${styles.correct} ${isCorrect ? styles.visible : ''}`}>
              Correct!
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
