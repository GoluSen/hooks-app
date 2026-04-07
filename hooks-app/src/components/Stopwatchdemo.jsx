import { useTimer } from "../hooks/useUtils";

export default function StopwatchDemo() {
  const { formatted, running, start, pause, reset } = useTimer();

  return (
    <section className="section">
      <div className="section-header">
        <h2>⏱ Stopwatch <span className="badge">useTimer Hook</span></h2>
        <p className="desc">
          Uses <code>setInterval</code> inside <code>useEffect</code>.
          Cleanup function clears the interval when component unmounts or timer stops — prevents memory leaks.
        </p>
      </div>

      <div className="timer-display">
        <div className="clock">{formatted}</div>
        <div className="timer-status">{running ? "🟢 Running" : "⏸ Paused"}</div>
        <div className="timer-btns">
          {!running ? (
            <button className="btn green" onClick={start}>▶ Start</button>
          ) : (
            <button className="btn yellow" onClick={pause}>⏸ Pause</button>
          )}
          <button className="btn red" onClick={reset}>↺ Reset</button>
        </div>
      </div>

      <div className="code-box">
        <pre>{`useEffect(() => {
  if (!running) return;

  const interval = setInterval(() => {
    setTime(t => t + 1);
  }, 1000);

  // Cleanup: clear interval when stopped
  return () => clearInterval(interval);
}, [running]); // re-runs when 'running' changes`}</pre>
      </div>
    </section>
  );
}