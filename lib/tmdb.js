const TMDB_API_KEY = process.env.TMDB_API_KEY;

async function tmdbFetch(path, params = {}) {
  if (!TMDB_API_KEY) 
    throw new Error('TMDB_API_KEY missing');
  
  const url = new URL(`https://api.themoviedb.org/3${path}`);
  
  url.searchParams.set('api_key', TMDB_API_KEY);
  
  for (const [k, v] of Object.entries(params)) 
    url.searchParams.set(k, v);
  
  const res = await fetch(url.toString());
  
  if (!res.ok) 
    throw new Error(`TMDB error ${res.status}`);
  return res.json();
}

export async function tmdbSearchMovie(query, page = 1) {
  return tmdbFetch('/search/movie', { query, page: String(page), include_adult: 'false', language: 'en-US' });
}

export async function tmdbMovieById(id) {
  return tmdbFetch(`/movie/${id}`, { language: 'en-US' });
}
