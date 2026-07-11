import { useEffect, useState } from "react";
import { formatMsToHMS } from "../utils/timeFormatters";

export function useFastingTimer(fastStartTime, fastingPlan) {
  const [elapsedMs, setElapsedMs] = useState(0);

  useEffect(() => {
    let interval;
    if (fastStartTime) {
      setElapsedMs(Date.now() - fastStartTime); // immediate tick
      interval = setInterval(() => {
        setElapsedMs(Date.now() - fastStartTime);
      }, 1000);
    } else {
      setElapsedMs(0);
    }
    return () => clearInterval(interval);
  }, [fastStartTime]);

  const targetMs = fastingPlan * 60 * 60 * 1000;
  const elapsedHours = elapsedMs / (1000 * 60 * 60);
  const progressPercent = Math.min((elapsedMs / targetMs) * 100, 100);

  const remainingMs = targetMs - elapsedMs;
  const isOvertime = remainingMs < 0;
  const displayMs = Math.abs(remainingMs);

  const getBiologicalStage = (hours) => {
    if (hours >= 18) return "Autophagy";
    if (hours >= 12) return "Ketosis (Fat Burning)";
    if (hours >= 8) return "Glycogen Depletion";
    if (hours >= 2) return "Blood Sugar Drops";
    return "Blood Sugar Rises";
  };

  return {
    elapsedMs,
    targetMs,
    elapsedHours,
    progressPercent,
    remainingMs,
    isOvertime,
    displayMs,
    currentStage: getBiologicalStage(elapsedHours),
    formattedRemaining: formatMsToHMS(displayMs),
    formattedElapsed: formatMsToHMS(elapsedMs),
  };
}
