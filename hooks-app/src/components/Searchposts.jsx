import { useState } from "react";
import { useDebounce } from "../hooks/useUtils";
import { useFetch } from "../hooks/useFetch";

export default function SearchPosts() {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 500); // waits 500ms after typing stops

  const { data: posts, loading, error } = useFetch(
    "https://jsonplaceholder.typicode.com/posts"
  );

  const filtered = posts
    ? posts.filter(
        (p) =>
          debouncedQuery === "" ||
          p.title.toLowerCase().includes(debouncedQuery.toLowerCase()) ||
          p.body.toLowerCase().includes(debouncedQuery.toLowerCase())
      ).slice(0, 12)
    : [];

  return (
    <section className="section">
      <div className="section-header">
        <h2>🔍 Debounced Search <span className="badge">useDebounce Hook</span></h2>
        <p className="desc">
          Search through 100 posts. <code>useDebounce</code> delays filter by 500ms —
          avoids re-renders on every keystroke. Try typing fast!
        </p>
      </div>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search posts by title or body..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="input"
        />
        {query !== debouncedQuery && <span className="debounce-indicator">⌨️ typing...</span>}
        {query === debouncedQuery && query && <span className="debounce-indicator ready">✓ searching</span>}
      </div>

      {loading && <div className="state-box loading"><span className="spinner" /> Loading posts...</div>}
      {error && <div className="state-box error">⚠️ {error}</div>}

      {!loading && (
        <div className="search-results">
          <p className="count">{filtered.length} results {debouncedQuery && `for "${debouncedQuery}"`}</p>
          {filtered.map((post) => (
            <div key={post.id} className="post-card">
              <span className="post-id">#{post.id}</span>
              <div>
                <strong>{post.title}</strong>
                <p>{post.body}</p>
              </div>
            </div>
          ))}
          {filtered.length === 0 && debouncedQuery && (
            <div className="state-box">No posts match your search.</div>
          )}
        </div>
      )}
    </section>
  );
}