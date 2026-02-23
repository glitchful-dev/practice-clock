import { useAppContext } from '../../context/AppContext';
import { useTheme, type ThemePreference } from '../../context/ThemeContext';
import {
  QUESTION_MODES,
  QUESTION_MODE_LABELS,
  GRANULARITY,
  GRANULARITY_LABELS,
  type QuestionMode,
  type Granularity,
} from '../../constants';
import { Button } from '../../components/common/Button/Button';
import { RadioGroup } from '../../components/common/RadioGroup/RadioGroup';
import styles from './SettingsScreen.module.css';

const questionModeOptions = Object.values(QUESTION_MODES).map((value) => ({
  value,
  label: QUESTION_MODE_LABELS[value],
}));

const granularityOptions = Object.values(GRANULARITY).map((value) => ({
  value,
  label: GRANULARITY_LABELS[value],
}));

const themeOptions = [
  { value: 'system', label: 'System' },
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
];

export const SettingsScreen: React.FC = () => {
  const { state, dispatch } = useAppContext();
  const { settings } = state;
  const { preference, setPreference } = useTheme();
  const isClockPhrasesMode = settings.questionMode === QUESTION_MODES.CLOCK_PHRASES;

  const handleStart = () => {
    dispatch({ type: 'START_PRACTICE' });
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Practice Clock</h1>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Question Type</h2>
        <RadioGroup
          name="questionMode"
          options={questionModeOptions}
          value={settings.questionMode}
          onChange={(value) =>
            dispatch({ type: 'SET_QUESTION_MODE', payload: value as QuestionMode })
          }
        />
      </section>

      {!isClockPhrasesMode && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Minute Difficulty</h2>
          <RadioGroup
            name="granularity"
            options={granularityOptions}
            value={settings.granularity}
            onChange={(value) =>
              dispatch({ type: 'SET_GRANULARITY', payload: value as Granularity })
            }
          />
        </section>
      )}

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Theme</h2>
        <RadioGroup
          name="theme"
          options={themeOptions}
          value={preference}
          onChange={(value) => setPreference(value as ThemePreference)}
        />
      </section>

      <Button onClick={handleStart}>Start</Button>
    </div>
  );
};
