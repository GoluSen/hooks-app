import { useFetch } from "../hooks/useFetch";

export default function UserList() {
  const { data: users, loading, error, refetch } = useFetch(
    "https://jsonplaceholder.typicode.com/users"
  );

  return (
    <section className="section">
      <div className="section-header">
        <h2>👥 User List <span className="badge">useFetch Hook</span></h2>
        <p className="desc">Fetches 10 users from JSONPlaceholder API. Custom <code>useFetch</code> hook handles loading, error, and AbortController cleanup.</p>
        <button className="btn" onClick={refetch} disabled={loading}>
          {loading ? "Loading..." : "↺ Refetch"}
        </button>
      </div>

      {loading && (
        <div className="state-box loading">
          <span className="spinner" />
          Fetching users...
        </div>
      )}

      {error && (
        <div className="state-box error">
          ⚠️ Error: {error}
        </div>
      )}

      {users && (
        <div className="grid">
          {users.map((user) => (
            <div key={user.id} className="card">
              <div className="avatar">{user.name[0]}</div>
              <div className="card-info">
                <strong>{user.name}</strong>
                <span>@{user.username}</span>
                <a href={`mailto:${user.email}`}>{user.email}</a>
                <span className="city">📍 {user.address.city}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}