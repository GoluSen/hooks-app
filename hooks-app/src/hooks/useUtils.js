import { useState, useEffect } from "react";

/**
 * useDebounce - Delays updating a value until user stops typing
 * Used for search inputs to avoid API calls on every keystroke
 * Cleanup: clears the timeout if value changes before delay ends
 */
export function useDebounce(value, delay = 500) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // Cleanup: cancel previous timer when value changes
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}

/**
 * useWindowSize - Tracks browser window dimensions
 * Cleanup: removes resize event listener on unmount
 */
export function useWindowSize() {
  const [size, setSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    const handleResize = () => {
      setSize({ width: window.innerWidth, height: window.innerHeight });
    };

    window.addEventListener("resize", handleResize);

    // Cleanup: unsubscribe event listener on unmount
    return () => window.removeEventListener("resize", handleResize);
  }, []); // Empty deps = run once on mount, cleanup on unmount

  return size;
}

/**
 * useTimer - Stopwatch using setInterval
 * Cleanup: clears interval on unmount or when stopped
 */
export function useTimer() {
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;

    const interval = setInterval(() => {
      setTime((t) => t + 1);
    }, 1000);

    // Cleanup: clear interval when running becomes false or component unmounts
    return () => clearInterval(interval);
  }, [running]); // Re-run when running changes

  const start = () => setRunning(true);
  const pause = () => setRunning(false);
  const reset = () => {
    setRunning(false);
    setTime(0);
  };

  const format = (secs) => {
    const m = Math.floor(secs / 60).toString().padStart(2, "0");
    const s = (secs % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  return { time, running, start, pause, reset, formatted: format(time) };
}