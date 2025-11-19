import { cookies } from 'next/headers';
import { verify } from 'jsonwebtoken';
import { connectDB } from '@/lib/db';
import Favorite from '@/models/Favorite';
import Movie from '@/models/Movie';

const COOKIE_NAME = process.env.COOKIE_NAME || 'token';
const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret';
export const runtime = 'nodejs';

export default async function FavoritesPage() {
  const cookie = cookies().get(COOKIE_NAME)?.value || null;
  let me = null;
  if (cookie) {
    try {
      me = verify(cookie, JWT_SECRET);
    } catch { }
  }
  if (!me)
    return <div>Veuillez vous connecter.</div>;

  await connectDB();

  const favs = await Favorite.find({ user: me.userId }).populate('movie');

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Mes favoris</h1>
      {favs.length === 0 && <div>Aucun favori.</div>}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {favs.map(f => (
          <a key={String(f._id)} href={`/movie/${f.movie?._id}`} className="border border-neutral-800 rounded-xl p-3">
            {f.movie?.posterPath && <img src={`https://image.tmdb.org/t/p/w185${f.movie.posterPath}`} className="w-full rounded" alt="" />}
            <div className="mt-2 font-semibold">{f.movie?.title}</div>
            <div className="text-sm text-neutral-400">{f.movie?.releaseDate}</div>
          </a>
        ))}
      </div>
    </div>);
}
