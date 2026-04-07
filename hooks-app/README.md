# Day 6 — React Hooks: useEffect & Custom Hooks

**Linkific Internship** | Assigned: 4/7/2026 | React + Vite

---

## What's Built

A multi-tab React app demonstrating every `useEffect` pattern and 5 custom hooks, with real API integrations.

---

## Custom Hooks Created

### 1. `useFetch` — `/src/hooks/useFetch.js`
Reusable data fetching with loading/error states and **AbortController cleanup**.

```js
const { data, loading, error, refetch } = useFetch(url);
```

### 2. `useLocalStorage` — `/src/hooks/useLocalStorage.js`
Syncs React state to localStorage via `useEffect`. Reads on mount, writes on every change.

```js
const [value, setValue, remove] = useLocalStorage("key", defaultValue);
```

### 3. `useDebounce` — `/src/hooks/useUtils.js`
Delays a value update until user stops typing. Cleanup via `clearTimeout`.

```js
const debouncedSearch = useDebounce(inputValue, 500);
```

### 4. `useWindowSize` — `/src/hooks/useUtils.js`
Tracks window dimensions. Adds resize listener on mount, removes on unmount.

```js
const { width, height } = useWindowSize();
```

### 5. `useTimer` — `/src/hooks/useUtils.js`
Stopwatch with `setInterval`. Clears interval in cleanup when stopped or unmounted.

```js
const { formatted, running, start, pause, reset } = useTimer();
```

---

## useEffect Patterns Covered

| Pattern | Where Used |
|---|---|
| `[]` empty deps — run once on mount | `useWindowSize`, initial fetch |
| `[dep]` specific dep — refetch on change | `useFetch` re-runs when URL changes |
| Cleanup function returned | `useTimer`, `useDebounce`, `useWindowSize` |
| AbortController fetch cancel | `useFetch` — prevents state update on unmount |
| Multiple useEffects | `useLocalStorage` — separate effects for read/write |

---

## Apps / Tabs

| Tab | API | Hook |
|---|---|---|
| User List | JSONPlaceholder `/users` | `useFetch` |
| Debounced Search | JSONPlaceholder `/posts` | `useDebounce` + `useFetch` |
| Stopwatch | setInterval | `useTimer` |
| Notes + Window | localStorage | `useLocalStorage` + `useWindowSize` |
| GitHub Search | GitHub REST API | `useFetch` + refetch on dep change |

---

## Setup

```bash
cd hooks-app
npm install
npm run dev
```

---

## Key Concepts

**Side Effects** = API calls, timers, DOM manipulation, localStorage, event listeners.

**Dependency Array:**
- `[]` → mount only
- `[a, b]` → when a or b changes
- omitted → every render

**Cleanup** = returned function from `useEffect`. Runs before next effect + on unmount. Prevents memory leaks.

**Custom Hook** = `use`-prefixed function that calls hooks internally. Extracts reusable logic.