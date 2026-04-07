import { useLocalStorage } from "../hooks/useLocalStorage";
import { useWindowSize } from "../hooks/useUtils";

export default function LocalStorageDemo() {
  const [notes, setNotes, clearNotes] = useLocalStorage("day6-notes", "");
  const [theme, setTheme] = useLocalStorage("day6-theme", "dark");
  const { width, height } = useWindowSize();

  return (
    <section className="section">
      <div className="section-header">
        <h2>💾 LocalStorage + Window Size <span className="badge">2 Custom Hooks</span></h2>
        <p className="desc">
          <code>useLocalStorage</code> syncs state to localStorage via <code>useEffect</code>.
          Notes persist across page refreshes! <code>useWindowSize</code> listens to resize events with cleanup.
        </p>
      </div>

      <div className="window-badge">
        🖥 Window: {width} × {height}px
      </div>

      <div className="note-area">
        <div className="note-header">
          <label>📝 Persistent Notes</label>
          <div>
            <button
              className={`theme-btn ${theme === "dark" ? "active" : ""}`}
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            >
              {theme === "dark" ? "🌙 Dark" : "☀️ Light"}
            </button>
            <button className="btn red small" onClick={clearNotes}>Clear</button>
          </div>
        </div>
        <textarea
          className="textarea"
          rows={6}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Type here... your notes will be saved to localStorage automatically!"
        />
        <p className="hint">✓ Saved automatically · Refreshing page won't lose your notes</p>
      </div>

      <div className="code-box">
        <pre>{`// useEffect syncs to localStorage
useEffect(() => {
  localStorage.setItem(key, JSON.stringify(value));
}, [key, value]); // runs whenever value changes

// useWindowSize cleanup
useEffect(() => {
  window.addEventListener('resize', handleResize);
  return () => window.removeEventListener('resize', handleResize);
}, []); // empty deps = mount once, cleanup on unmount`}</pre>
      </div>
    </section>
  );
}