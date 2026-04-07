import { useState } from "react";
import { useFetch } from "../hooks/useFetch";

const GITHUB_USERS = ["gaearon", "sindresorhus", "tj", "addyosmani", "wesbos"];

export default function GitHubSearch() {
  const [username, setUsername] = useState("gaearon");
  const [inputVal, setInputVal] = useState("");

  const { data: user, loading, error } = useFetch(
    `https://api.github.com/users/${username}`
  );

  const { data: repos } = useFetch(
    `https://api.github.com/users/${username}/repos?sort=stars&per_page=5`
  );

  const handleSearch = (e) => {
    e.preventDefault();
    if (inputVal.trim()) setUsername(inputVal.trim());
  };

  return (
    <section className="section">
      <div className="section-header">
        <h2>🐙 GitHub API <span className="badge">Refetch on Dependency</span></h2>
        <p className="desc">
          When <code>username</code> changes, <code>useFetch</code> re-runs because URL dependency changes.
          This demonstrates "specific dependencies" in the dependency array.
        </p>
      </div>

      <form className="search-bar" onSubmit={handleSearch}>
        <input
          className="input"
          placeholder="GitHub username..."
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
        />
        <button className="btn" type="submit">Search</button>
      </form>

      <div className="quick-btns">
        {GITHUB_USERS.map((u) => (
          <button
            key={u}
            className={`chip ${username === u ? "active" : ""}`}
            onClick={() => setUsername(u)}
          >
            {u}
          </button>
        ))}
      </div>

      {loading && <div className="state-box loading"><span className="spinner" /> Fetching {username}...</div>}
      {error && <div className="state-box error">⚠️ User not found: {error}</div>}

      {user && !loading && (
        <div className="github-card">
          <img src={user.avatar_url} alt={user.login} className="gh-avatar" />
          <div className="gh-info">
            <h3>{user.name || user.login}</h3>
            <p>{user.bio || "No bio available"}</p>
            <div className="gh-stats">
              <span>⭐ {user.public_repos} repos</span>
              <span>👥 {user.followers} followers</span>
              <span>🔗 {user.following} following</span>
            </div>
            <a href={user.html_url} target="_blank" rel="noreferrer" className="gh-link">
              View on GitHub →
            </a>
          </div>
        </div>
      )}

      {repos && repos.length > 0 && !loading && (
        <div className="repos-list">
          <h4>Top Repos by Stars</h4>
          {repos.map((repo) => (
            <a key={repo.id} href={repo.html_url} target="_blank" rel="noreferrer" className="repo-item">
              <span className="repo-name">{repo.name}</span>
              <span className="repo-stars">⭐ {repo.stargazers_count.toLocaleString()}</span>
            </a>
          ))}
        </div>
      )}
    </section>
  );
}