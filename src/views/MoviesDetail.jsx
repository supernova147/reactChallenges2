import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getMovie } from "../api/movies";

export default function MovieDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [movie, setMovie] = React.useState(null);
    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState("");

React.useEffect(() => {
    let cancelled = false;
    (async () => {
    setLoading(true); setError("");
    try {
        const data = await getMovie(id);
        if (!cancelled) setMovie(data);
    } catch (e) {
        if (!cancelled) setError("Failed to load details.");
    } finally {
        if (!cancelled) setLoading(false);
    }
    })();
    return () => { cancelled = true; };
}, [id]);

    if (loading) return <div className="panel">Loading…</div>;
    if (error)   return <div className="panel">{error}</div>;
    if (!movie)  return <div className="panel">No data.</div>;

return (
    <section className="panel stack">
        <button onClick={() => navigate(-1)}>&larr; Back</button>
        <div className="row" style={{alignItems:'flex-start', gap:'1rem'}}>
        {movie.poster && (
        <img
            src={movie.poster}
            alt={`${movie.title} poster`}
            style={{width:220, borderRadius:12}}
        />
        )}
        <div className="stack" style={{flex:1}}>
        <h1 style={{margin:0}}>
            {movie.title} <span className="muted">({movie.year})</span>
        </h1>
        <div className="muted">
            {movie.genres?.join(", ") || "—"} • {movie.runtime}
            </div>
            {movie.tagline && <em style={{opacity:.8, marginTop:'.5rem'}}>{movie.tagline}</em>}
            <p style={{marginTop:'.5rem', lineHeight:1.6}}>{movie.overview}</p>
            {movie.homepage && (
            <p><a href={movie.homepage} target="_blank" rel="noreferrer">Official site ↗</a></p>
        )}
        </div>
    </div>
    </section>
);
}
