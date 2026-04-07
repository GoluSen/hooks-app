import { useState } from "react";
import UserList from "./components/UserList";
import SearchPosts from "./components/SearchPosts";
import StopwatchDemo from "./components/StopwatchDemo";
import LocalStorageDemo from "./components/LocalStorageDemo";
import GitHubSearch from "./components/GitHubSearch";
import "./App.css";

const TABS = [
  { id: "users", label: "👥 User List", hook: "useFetch" },
  { id: "search", label: "🔍 Search", hook: "useDebounce" },
  { id: "timer", label: "⏱ Timer", hook: "useTimer" },
  { id: "storage", label: "💾 Storage", hook: "useLocalStorage" },
  { id: "github", label: "🐙 GitHub", hook: "useFetch + refetch" },
];

export default function App() {
  const [activeTab, setActiveTab] = useState("users");

  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <div className="logo">
            <span className="logo-icon">⚛</span>
            <div>
              <h1>React Hooks Lab</h1>
              <p>Day 6 — useEffect & Custom Hooks</p>
            </div>
          </div>
          <div className="internship-tag">Linkific Internship · Day 6</div>
        </div>
        <div className="concept-pills">
          {["useEffect", "Dependency Array", "Cleanup Functions", "Custom Hooks", "Data Fetching"].map(c => (
            <span key={c} className="pill">{c}</span>
          ))}
        </div>
      </header>

      <nav className="tabs">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            className={`tab ${activeTab === tab.id ? "active" : ""}`}
            onClick={() => setActiveTab(tab.id)}
          >
            <span>{tab.label}</span>
            <code className="tab-hook">{tab.hook}</code>
          </button>
        ))}
      </nav>

      <main className="main">
        {activeTab === "users" && <UserList />}
        {activeTab === "search" && <SearchPosts />}
        {activeTab === "timer" && <StopwatchDemo />}
        {activeTab === "storage" && <LocalStorageDemo />}
        {activeTab === "github" && <GitHubSearch />}
      </main>

      <footer className="footer">
        <p>
          Custom Hooks: <code>useFetch</code> · <code>useLocalStorage</code> ·{" "}
          <code>useDebounce</code> · <code>useWindowSize</code> · <code>useTimer</code>
        </p>
        <p>APIs: JSONPlaceholder · GitHub REST API</p>
      </footer>
    </div>
  );
}