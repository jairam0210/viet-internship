
import { useState } from "react";
import "./App.css";

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchUser = async () => {
    setLoading(true);
    setError("");
    setUser(null);

    try {
      const response = await fetch(
        "https://randomuser.me/api/"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch user data");
      }

      const data = await response.json();
      setUser(data.results[0]);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <h1>Random User API</h1>
      <p>Fetch random user details using a free public API.</p>

      <button onClick={fetchUser} disabled={loading}>
        {loading ? "Loading..." : "Get Random User"}
      </button>

      {loading && <h3>Loading user details...</h3>}

      {error && <p className="error">{error}</p>}

      {user && (
        <div className="user-card">
          <img src={user.picture.large} alt="User" />
          <h2>
            {user.name.first} {user.name.last}
          </h2>
          <p>Email: {user.email}</p>
          <p>Phone: {user.phone}</p>
          <p>Country: {user.location.country}</p>
        </div>
      )}
    </div>
  );
}

export default App;
