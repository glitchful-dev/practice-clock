import { CLOCK } from '../../../constants';
import type { ClockTime } from '../../../types';
import { ClockFace } from '../ClockFace/ClockFace';
import { HourHand } from '../HourHand/HourHand';
import { MinuteHand } from '../MinuteHand/MinuteHand';
import styles from './AnalogClock.module.css';

interface AnalogClockProps {
  time: ClockTime;
}

export const AnalogClock: React.FC<AnalogClockProps> = ({ time }) => {
  const { hours, minutes } = time;

  const minuteAngle = (minutes / 60) * 360;
  const hourAngle = ((hours % 12) / 12) * 360 + (minutes / 60) * 30;

  return (
    <svg
      viewBox={`0 0 ${CLOCK.VIEWBOX_SIZE} ${CLOCK.VIEWBOX_SIZE}`}
      className={styles.clock}
      role="img"
      aria-label={`Clock showing ${hours}:${minutes.toString().padStart(2, '0')}`}
    >
      <ClockFace />
      <HourHand angle={hourAngle} />
      <MinuteHand angle={minuteAngle} />
      <circle
        cx={CLOCK.CENTER}
        cy={CLOCK.CENTER}
        r={CLOCK.CENTER_DOT_RADIUS}
        fill="var(--clock-center)"
      />
    </svg>
  );
};
