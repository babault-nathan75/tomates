'use client';
import { useEffect, useState } from 'react';

export default function MovieDetailPage({ params }) {
  const { id } = params;
  const [movie, setMovie] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [avg, setAvg] = useState(null);
  const [count, setCount] = useState(0);
  const [favCount, setFavCount] = useState(0);
  const [myRating, setMyRating] = useState(10);
  const [myBody, setMyBody] = useState('');
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    try {
      const m = await fetch(`/api/movies/${id}`).then(r => r.json());

      if (m.movie)
        setMovie(m.movie);

      const rv = await fetch(`/api/movies/${id}/reviews?limit=20`).then(r => r.json());
      const items = rv.items || [];
      setReviews(items);
      setCount(rv.total || items.length || 0);

      if (items.length) {
        const a = items.reduce((s, x) => s + (x.rating || 0), 0) / items.length;
        setAvg(Number(a.toFixed(1)));
      }
      else setAvg(null);

      const fav = await fetch(`/api/movies/${id}/favorite`).then(r => r.json());
      setFavCount(fav.count || 0);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, [id]);

  async function saveReview() {
    const r = await fetch(`/api/movies/${id}/reviews`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ rating: Number(myRating), body: myBody }) });
    if (!r.ok)
      return alert("Impossible d'envoyer votre avis (connecté ?)");
    setMyBody('');
    load();
  }

  async function deleteReview() {
    const r = await fetch(`/api/movies/${id}/reviews`, { method: 'DELETE' });
    if (!r.ok)
      return alert('Suppression impossible');
    load();
  }

  async function fav() {
    const r = await fetch(`/api/movies/${id}/favorite`, { method: 'POST' });
    if (!r.ok)
      return alert('Action impossible');
    load();
  }

  async function unfav() {
    const r = await fetch(`/api/movies/${id}/favorite`, { method: 'DELETE' });
    if (!r.ok)
      return alert('Action impossible');
    load();
  }

  if (loading)
    return <div>Chargement…</div>;

  if (!movie)
    return <div>Film introuvable.</div>;

  return (
    <div className="space-y-4">
      <div className="flex gap-4">
        {movie.posterPath && <img src={`https://image.tmdb.org/t/p/w342${movie.posterPath}`} className="rounded" alt="" />}
        <div className="flex-1 space-y-2">
          <h1 className="text-2xl font-bold">{movie.title}</h1>
          <div className="text-neutral-300">{movie.overview}</div>
          <div className="text-sm text-neutral-400">Sortie: {movie.releaseDate || '—'}</div>
          <div className="text-sm">Note moyenne: {avg ? `${avg}/10` : '—'} ({count} avis)</div>
          <div className="text-sm">Favoris: {favCount}</div>
          <div className="flex gap-2">
            <button className="border rounded px-3 py-1" onClick={fav}>Ajouter aux favoris</button>
            <button className="border rounded px-3 py-1" onClick={unfav}>Retirer des favoris</button>
          </div>
        </div>
      </div>

      <div className="border border-neutral-800 rounded p-3 space-y-2">
        <div className="font-semibold">Mon avis</div>
        <div className="flex gap-2 items-center">
          <label className="text-sm">Note</label>
          <input type="number" min="1" max="10" className="border rounded px-2 py-1 bg-black w-20" value={myRating} onChange={e => setMyRating(e.target.value)} />
        </div>
        <textarea className="border rounded px-3 py-2 bg-black w-full" rows={3} placeholder="Commentaire (optionnel)" value={myBody} onChange={e => setMyBody(e.target.value)} />
        <div className="flex gap-2">
          <button className="border rounded px-3 py-1" onClick={saveReview}>Enregistrer / Mettre à jour</button>
          <button className="border rounded px-3 py-1" onClick={deleteReview}>Supprimer mon avis</button>
        </div>
      </div>

      <div className="border border-neutral-800 rounded p-3 space-y-2">
        <div className="font-semibold">Avis récents</div>
        {reviews.length === 0 && <div className="text-sm text-neutral-400">Aucun avis pour le moment.</div>}
        <div className="space-y-2">
          {reviews.map(r => (
            <div key={r._id} className="border border-neutral-800 rounded p-2">
              <div className="text-sm text-neutral-400">{r.user?.email || '—'} · {r.rating}/10</div>
              {r.body && <div className="mt-1">{r.body}</div>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
