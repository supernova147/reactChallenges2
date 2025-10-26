import React from "react";
import { Link } from "react-router-dom";

export default function MovieCard({ movie }) {
return (
    <article className="card">
    {movie.poster && <img src={movie.poster} alt={`${movie.title} poster`} />}
    <div className="content">
        <div className="title">{movie.title}</div>
        <div className="muted">{movie.year}</div>
        <div style={{marginTop:'.4rem'}}>
        <Link to={`/movies/${movie.id}`}>Details →</Link>
        </div>
    </div>
    </article>
);
}
