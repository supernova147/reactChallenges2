require('dotenv').config();
const express = require('express');
const cors = require('cors');
require('dotenv').config({ path: require('path').join(__dirname, '.env') });

const app = express();
const PORT = process.env.PORT || 5000;
const TMDB_TOKEN = process.env.API_READ_ACCESS_TOKEN;


if (!TMDB_TOKEN) {
    console.error('Missing API_READ_ACCESS_TOKEN in .env');
    process.exit(1);
}

app.use(cors()); 
app.use(express.json());

const TMDB_BASE = 'https://api.themoviedb.org/3';
const authHeaders = {
    accept: 'application/json',
    Authorization: `Bearer ${TMDB_TOKEN}`,
};

// Search movies by query string 
app.post('/api/movies/search', async (req, res) => {
try {
    const q = String(req.body?.q || '').trim();
    if (!q) return res.json([]);

    const url = `${TMDB_BASE}/search/movie?query=${encodeURIComponent(q)}&include_adult=false&language=en-US&page=1`;
    const r = await fetch(url, { headers: authHeaders });
    if (!r.ok) throw new Error('TMDB search failed');
    const data = await r.json();

    const movies = (data.results || []).slice(0, 24).map(m => ({
        id: m.id,
        title: m.title,
        year: m.release_date ? m.release_date.slice(0, 4) : '—',
        poster: m.poster_path ? `https://image.tmdb.org/t/p/w500${m.poster_path}` : null,
        overview: m.overview || '',
        vote_average: m.vote_average ?? null,
    }));

    res.json(movies);
} catch (err) {
    console.error(err);
    res.status(500).json({ error: 'search_failed' });
}
});

// Movie detail by ID
app.get('/api/movies/:id', async (req, res) => {
try {
    const { id } = req.params;
    const url = `${TMDB_BASE}/movie/${encodeURIComponent(id)}?language=en-US`;
    const r = await fetch(url, { headers: authHeaders });
    if (!r.ok) throw new Error('TMDB detail failed');
    const m = await r.json();

    const movie = {
        id: m.id,
        title: m.title,
        year: m.release_date ? m.release_date.slice(0, 4) : '—',
        poster: m.poster_path ? `https://image.tmdb.org/t/p/w500${m.poster_path}` : null,
        overview: m.overview || '',
        genres: (m.genres || []).map(g => g.name),
        runtime: m.runtime ? `${m.runtime} min` : '—',
        tagline: m.tagline || '',
        homepage: m.homepage || '',
        rating: m.vote_average ?? null,
    };

    res.json(movie);
} catch (err) {
    console.error(err);
    res.status(500).json({ error: 'detail_failed' });
}
});

app.listen(PORT, () => {
    console.log(`API server on http://localhost:${PORT}`);
});
