import { SCROLLER_DIGITS } from '../../../constants';
import type { UserAnswer } from '../../../types';
import { NumberScroller } from '../NumberScroller/NumberScroller';
import styles from './TimeInput.module.css';

interface TimeInputProps {
  value: UserAnswer;
  onChange: (answer: Partial<UserAnswer>) => void;
}

export const TimeInput: React.FC<TimeInputProps> = ({ value, onChange }) => {
  const hourOnesValues = value.hourTens === 0
    ? SCROLLER_DIGITS.HOUR_ONES_WHEN_TENS_ZERO
    : SCROLLER_DIGITS.HOUR_ONES_WHEN_TENS_ONE;

  const handleHourTensChange = (newTens: number) => {
    if (newTens === 0 && value.hourOnes === 0) {
      onChange({ hourTens: newTens, hourOnes: 1 });
    } else if (newTens === 1 && value.hourOnes > 2) {
      onChange({ hourTens: newTens, hourOnes: 0 });
    } else {
      onChange({ hourTens: newTens });
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.scrollerGroup}>
        <NumberScroller
          values={[...SCROLLER_DIGITS.HOUR_TENS]}
          selectedValue={value.hourTens}
          onChange={handleHourTensChange}
        />
        <NumberScroller
          key={`hourOnes-${value.hourTens}`}
          values={[...hourOnesValues]}
          selectedValue={value.hourOnes}
          onChange={(v) => onChange({ hourOnes: v })}
        />
      </div>

      <span className={styles.colon}>:</span>

      <div className={styles.scrollerGroup}>
        <NumberScroller
          values={[...SCROLLER_DIGITS.MINUTE_TENS]}
          selectedValue={value.minuteTens}
          onChange={(v) => onChange({ minuteTens: v })}
        />
        <NumberScroller
          values={[...SCROLLER_DIGITS.MINUTE_ONES]}
          selectedValue={value.minuteOnes}
          onChange={(v) => onChange({ minuteOnes: v })}
        />
      </div>
    </div>
  );
};
