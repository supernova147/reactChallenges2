const PORT = 'http://localhost:5000';

export async function searchMovies(q) {
const r = await fetch(`${PORT}/api/movies/search`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ q })
    });
    if (!r.ok) throw new Error('search_failed');
    return r.json();
}

export async function getMovie(id) {
    const r = await fetch(`${PORT}/api/movies/${id}`);
    if (!r.ok) throw new Error('detail_failed');
    return r.json();
}
