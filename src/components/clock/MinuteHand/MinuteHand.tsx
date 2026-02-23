import { CLOCK } from '../../../constants';

interface MinuteHandProps {
  angle: number;
}

export const MinuteHand: React.FC<MinuteHandProps> = ({ angle }) => {
  return (
    <line
      x1={CLOCK.CENTER}
      y1={CLOCK.CENTER}
      x2={CLOCK.CENTER}
      y2={CLOCK.CENTER - CLOCK.MINUTE_HAND_LENGTH}
      stroke="var(--clock-minute-hand)"
      strokeWidth={CLOCK.MINUTE_HAND_WIDTH}
      strokeLinecap="round"
      transform={`rotate(${angle}, ${CLOCK.CENTER}, ${CLOCK.CENTER})`}
    />
  );
};
