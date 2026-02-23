import { CLOCK } from '../../../constants';

interface HourHandProps {
  angle: number;
}

export const HourHand: React.FC<HourHandProps> = ({ angle }) => {
  return (
    <line
      x1={CLOCK.CENTER}
      y1={CLOCK.CENTER}
      x2={CLOCK.CENTER}
      y2={CLOCK.CENTER - CLOCK.HOUR_HAND_LENGTH}
      stroke="var(--clock-hour-hand)"
      strokeWidth={CLOCK.HOUR_HAND_WIDTH}
      strokeLinecap="round"
      transform={`rotate(${angle}, ${CLOCK.CENTER}, ${CLOCK.CENTER})`}
    />
  );
};
