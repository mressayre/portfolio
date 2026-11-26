import { useEffect, useRef, useState } from "react";
import { computeEaseOutCubic, formatMetricNumber } from "./sscIntroFormatters";

export default function AnimatedMetricNumber({ targetValue, mode, decimals = 2, duration = 550 }) {
  const [displayValue, setDisplayValue] = useState(targetValue);
  const currentRef = useRef(targetValue);

  useEffect(() => {
    const startValue = currentRef.current;
    const endValue = targetValue;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = computeEaseOutCubic(progress);
      const interpolated = startValue + (endValue - startValue) * eased;
      currentRef.current = interpolated;
      setDisplayValue(interpolated);

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        currentRef.current = endValue;
        setDisplayValue(endValue);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [targetValue, duration]);

  return (
    <span className="ssc-kpi-value">
      {formatMetricNumber(displayValue, mode, decimals)}
    </span>
  );
}