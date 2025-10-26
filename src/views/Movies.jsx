import React from "react";
import { searchMovies } from "../api/movies";
import MovieCard from "../components/MovieCard";

export default function Movies() {
    const [q, setQ] = React.useState("");
    const [results, setResults] = React.useState([]);
    const [loading, setLoading] = React.useState(false);
    const [error, setError] = React.useState("");

async function onSubmit(e) {
    e.preventDefault();
    const term = q.trim();
    if (!term) { setResults([]); return; }
    if (loading) return;     
        setLoading(true);
        setError("");
    try {
        const data = await searchMovies(term);
        setResults(data);
    } catch (e) {
        console.error(e);
        setError("Could not fetch movies.");
    } finally {
        setLoading(false);
    }
}

return (
    <section className="stack">
    <div className="panel stack">
        <h1 style={{ margin: 0 }}>Movies</h1>
        <form onSubmit={onSubmit} className="row">
        <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search movies"
            aria-label="Search movies"
        />
        <button type="submit" disabled={loading}>
            {loading ? "Searching…" : "Search"}
        </button>
        </form>
        {error && <p style={{ color: "salmon" }}>{error}</p>}
    </div>

    <div className="grid">
        {results.map((m) => (
            <MovieCard key={m.id} movie={m} />
        ))}
    </div>
    </section>
);
}
