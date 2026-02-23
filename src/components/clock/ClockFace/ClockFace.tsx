import { useMemo } from 'react';
import { CLOCK } from '../../../constants';

export const ClockFace: React.FC = () => {
  const ticks = useMemo(() => {
    return Array.from({ length: CLOCK.TOTAL_TICKS }, (_, i) => {
      const angle = (i / CLOCK.TOTAL_TICKS) * 360;
      const isMajor = i % CLOCK.MAJOR_TICK_INTERVAL === 0;
      const innerRadius = isMajor
        ? CLOCK.TICK_INNER_RADIUS_MAJOR
        : CLOCK.TICK_INNER_RADIUS_MINOR;

      const angleRad = ((angle - 90) * Math.PI) / 180;
      const x1 = CLOCK.CENTER + innerRadius * Math.cos(angleRad);
      const y1 = CLOCK.CENTER + innerRadius * Math.sin(angleRad);
      const x2 = CLOCK.CENTER + CLOCK.TICK_OUTER_RADIUS * Math.cos(angleRad);
      const y2 = CLOCK.CENTER + CLOCK.TICK_OUTER_RADIUS * Math.sin(angleRad);

      return { x1, y1, x2, y2, isMajor, key: i };
    });
  }, []);

  return (
    <g>
      <circle
        cx={CLOCK.CENTER}
        cy={CLOCK.CENTER}
        r={CLOCK.FACE_RADIUS}
        fill="var(--clock-face)"
        stroke="var(--clock-border)"
        strokeWidth="2"
      />
      {ticks.map(({ x1, y1, x2, y2, isMajor, key }) => (
        <line
          key={key}
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          stroke={isMajor ? 'var(--clock-tick-major)' : 'var(--clock-tick-minor)'}
          strokeWidth={isMajor ? 2 : 1}
        />
      ))}
    </g>
  );
};
