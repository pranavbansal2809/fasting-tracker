import { useEffect, useState } from "react";
import { formatMsToHMS } from "../utils/timeFormatters";

export function useFastingTimer(fastStartTime, fastingPlan) {
  const [elapsedMs, setElapsedMs] = useState(0);

  useEffect(() => {
    let interval;
    if (fastStartTime) {
      setElapsedMs(Date.now() - fastStartTime);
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

  const getBiologicalStages = (hours) => {
    if (hours >= 18)
      return { current: "Autophagy", next: "Max Benefits Reached" };
    if (hours >= 12)
      return { current: "Ketosis (Fat Burning)", next: "Autophagy at 18 hrs" };
    if (hours >= 8)
      return { current: "Glycogen Depletion", next: "Ketosis at 12 hrs" };
    if (hours >= 2)
      return {
        current: "Blood Sugar Drops",
        next: "Glycogen Depletion at 8 hrs",
      };
    return { current: "Blood Sugar Rises", next: "Blood Sugar Drops at 2 hrs" };
  };

  const stages = getBiologicalStages(elapsedHours);

  return {
    elapsedMs,
    targetMs,
    elapsedHours,
    progressPercent,
    remainingMs,
    isOvertime,
    displayMs,
    currentStage: stages.current,
    nextStage: stages.next,
    formattedRemaining: formatMsToHMS(displayMs),
    formattedElapsed: formatMsToHMS(elapsedMs),
  };
}
