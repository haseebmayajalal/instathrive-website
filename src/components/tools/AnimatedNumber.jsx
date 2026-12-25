import React, { useEffect, useRef, useState } from 'react';

export default function AnimatedNumber({
  value,
  format = (n) => Math.round(n).toLocaleString('en-CA'),
  duration = 240,
}) {
  const [displayValue, setDisplayValue] = useState(value);
  const previousRef = useRef(value);
  const frameRef = useRef(null);

  useEffect(() => {
    const startVal = previousRef.current;
    const endVal = Number(value) || 0;

    if (startVal === endVal) {
      setDisplayValue(endVal);
      return;
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || duration <= 0) {
      previousRef.current = endVal;
      setDisplayValue(endVal);
      return;
    }

    const startTime = performance.now();

    const step = (now) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - t, 3);
      const current = startVal + (endVal - startVal) * eased;
      setDisplayValue(current);

      if (t < 1) {
        frameRef.current = requestAnimationFrame(step);
      } else {
        previousRef.current = endVal;
        setDisplayValue(endVal);
      }
    };

    frameRef.current = requestAnimationFrame(step);

    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
      previousRef.current = endVal;
    };
  }, [value, duration]);

  return <>{format(displayValue)}</>;
}
