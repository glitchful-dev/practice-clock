import { useCallback, useEffect, useRef, useState } from 'react';
import { UI } from '../../../constants';
import styles from './NumberScroller.module.css';

interface NumberScrollerProps {
  values: number[];
  selectedValue: number;
  onChange: (value: number) => void;
}

export const NumberScroller: React.FC<NumberScrollerProps> = ({
  values,
  selectedValue,
  onChange,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef({ y: 0, startIndex: 0 });
  const [dragOffset, setDragOffset] = useState(0);

  const selectedIndex = values.indexOf(selectedValue);
  const itemHeightPx = UI.SCROLLER_ITEM_HEIGHT_REM * 16;

  const handleWheel = useCallback(
    (e: WheelEvent) => {
      e.preventDefault();
      const delta = Math.sign(e.deltaY);
      const newIndex = Math.max(0, Math.min(values.length - 1, selectedIndex + delta));
      if (newIndex !== selectedIndex) {
        onChange(values[newIndex]);
      }
    },
    [selectedIndex, values, onChange]
  );

  const handleDragStart = useCallback(
    (clientY: number) => {
      setIsDragging(true);
      dragStartRef.current = { y: clientY, startIndex: selectedIndex };
      setDragOffset(0);
    },
    [selectedIndex]
  );

  const handleDragMove = useCallback(
    (clientY: number) => {
      if (!isDragging) return;
      const deltaY = clientY - dragStartRef.current.y;
      setDragOffset(deltaY);
    },
    [isDragging]
  );

  const handleDragEnd = useCallback(() => {
    if (!isDragging) return;
    setIsDragging(false);

    const indexOffset = Math.round(-dragOffset / itemHeightPx);
    const newIndex = Math.max(
      0,
      Math.min(values.length - 1, dragStartRef.current.startIndex + indexOffset)
    );
    onChange(values[newIndex]);
    setDragOffset(0);
  }, [isDragging, dragOffset, itemHeightPx, values, onChange]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    container.addEventListener('wheel', handleWheel, { passive: false });
    return () => container.removeEventListener('wheel', handleWheel);
  }, [handleWheel]);

  useEffect(() => {
    if (!isDragging) return;

    const handleMouseMove = (e: MouseEvent) => handleDragMove(e.clientY);
    const handleTouchMove = (e: TouchEvent) => {
      e.preventDefault();
      handleDragMove(e.touches[0].clientY);
    };
    const handleEnd = () => handleDragEnd();

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleEnd);
    window.addEventListener('touchmove', handleTouchMove, { passive: false });
    window.addEventListener('touchend', handleEnd);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleEnd);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleEnd);
    };
  }, [isDragging, handleDragMove, handleDragEnd]);

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    handleDragStart(e.clientY);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    handleDragStart(e.touches[0].clientY);
  };

  const currentIndexWithDrag = isDragging
    ? dragStartRef.current.startIndex - dragOffset / itemHeightPx
    : selectedIndex;

  const containerHeightRem = 14;
  const centerOffset = (containerHeightRem * 16 - itemHeightPx) / 2;

  return (
    <div
      ref={containerRef}
      className={styles.container}
      onMouseDown={handleMouseDown}
      onTouchStart={handleTouchStart}
    >
      <div className={styles.highlight} />
      <div className={styles.fadeTop} />
      <div className={styles.fadeBottom} />
      <div
        className={styles.track}
        style={{
          transform: `translateY(${-currentIndexWithDrag * itemHeightPx + centerOffset}px)`,
          transition: isDragging ? 'none' : `transform ${UI.SNAP_ANIMATION_MS}ms ease-out`,
        }}
      >
        {values.map((value, index) => {
          const distance = Math.abs(index - currentIndexWithDrag);
          const opacity = distance > 2 ? 0.2 : 1 - distance * 0.25;
          const displayValue = value;

          return (
            <div
              key={index}
              className={styles.item}
              style={{
                height: `${UI.SCROLLER_ITEM_HEIGHT_REM}rem`,
                opacity: Math.max(0.2, opacity),
              }}
            >
              {displayValue}
            </div>
          );
        })}
      </div>
    </div>
  );
};
