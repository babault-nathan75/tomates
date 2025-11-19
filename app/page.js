import { connectDB } from '../lib/db';
import Movie from '../models/Movie';
export const runtime = 'nodejs';

function MovieCard({ m }) {
  return (
    <a
      href={`/movie/${m._id}`}
      className="relative group bg-[#1c1c1c] rounded overflow-hidden shadow hover:shadow-lg transition"
    >
      {m.posterPath ? (
        <img
          src={`https://image.tmdb.org/t/p/w342${m.posterPath}`}
          alt={m.title}
          className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-300"
        />
      ) : (
        <div className="w-full h-52 bg-neutral-800 flex items-center justify-center text-neutral-400">
          No poster
        </div>
      )}

      <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-300">
        <span className="bg-purple-600 px-4 py-2 rounded text-sm hover:bg-white hover:text-purple-600 font-['cursive']">
          Voir le détail
        </span>
      </div>

      <div className="p-2">
        <h3 className="text-sm font-semibold truncate">{m.title}</h3>
        <p className="text-xs text-gray-400">
          {m.releaseDate || '—'}{m.genres?.length ? ` • ${(m.genres || []).join(', ')}` : ''}
        </p>
      </div>

      {m.releaseDate ? (
        <span className="absolute top-2 left-2 bg-purple-600 text-white text-xs px-2 py-1 rounded">
          {m.releaseDate.slice(0, 4)}
        </span>
      ) : null}
    </a>
  );
}

function Filters() {
  return (
    <form className="mb-6 flex flex-wrap gap-2">
      <input className="border border-neutral-700 rounded px-3 py-2 bg-black placeholder-neutral-500" name="q" placeholder="Titre…" />
      <input className="border border-neutral-700 rounded px-3 py-2 bg-black placeholder-neutral-500" name="director" placeholder="Réalisateur…" />
      <input className="border border-neutral-700 rounded px-3 py-2 bg-black placeholder-neutral-500" name="genre" placeholder="Genre…" />
      <input className="border border-neutral-700 rounded px-3 py-2 bg-black placeholder-neutral-500" name="from" placeholder="Depuis (YYYY-MM-DD)" />
      <input className="border border-neutral-700 rounded px-3 py-2 bg-black placeholder-neutral-500" name="to" placeholder="Jusqu'à (YYYY-MM-DD)" />
      <button className="border border-purple-700 rounded px-3 py-2 hover:bg-purple-600 transition">Filtrer</button>
    </form>
  );
}

export default async function HomePage({ searchParams }) {
  await connectDB();

  const q = (searchParams?.q || '').trim();
  const director = (searchParams?.director || '').trim();
  const genre = (searchParams?.genre || '').trim();
  const from = (searchParams?.from || '').trim();
  const to = (searchParams?.to || '').trim();

  const query = {};

  if (q) 
    query.title = { $regex: q, $options: 'i' };
  
  if (director) 
    query.directors = { $elemMatch: { $regex: director, $options: 'i' } };
  
  if (genre) 
    query.genres = { $elemMatch: { $regex: genre, $options: 'i' } };
  
  if (from || to) {
    const s = {};

    if (from) 
      s.$gte = from;
    
    if (to) 
      s.$lte = to;
    
    query.releaseDate = s;
  }

  const movies = await Movie.find(query).sort({ createdAt: -1 }).limit(100);

  return (
    <section className="bg-[#200052] min-h-screen flex flex-col justify-between">

      <svg viewBox="0 0 1437 116" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
        <path
          d="M0.0415039 108.599L15 93.6191C29.9584 78.8634 59.8754 48.5667 89.7923 33.8111C119.709 18.831 149.626 18.8309 179.543 18.8309C209.46 18.8309 239.377 18.831 269.294 45.7614C299.211 72.6919 337.083 42.1423 367 69.0728C373 111.573 434.625 87.672 464.542 81.6687C494.458 75.8899 541.125 84.474 571.042 81.6687C600.958 78.8634 636.083 126.385 666 108.599C695.917 90.4772 700.583 108.767 730.5 93.6191C760.417 78.4707 791.083 72.8602 821 93.6191C850.917 114.378 867.633 60.9098 897.55 63.715C927.467 66.5203 948.083 87.8403 978 63.715C1007.92 39.5898 1047.13 42.9562 1077.05 42.7879C1106.97 42.9562 1136.89 66.5203 1166.8 63.715C1196.72 60.9098 1226.64 30.6131 1256.55 39.7582C1286.47 48.5667 1316.39 96.8171 1346.3 111.573C1376.22 126.553 1381.54 90.6455 1396.5 81.6687L1436.05 90.6455V0.877274H1421.1C1406.14 0.877274 1376.22 0.877274 1346.3 0.877274C1316.39 0.877274 1286.47 0.877274 1256.55 0.877274C1226.64 0.877274 1196.72 0.877274 1166.8 0.877274C1136.89 0.877274 1106.97 0.877274 1077.05 0.877274C1047.13 0.877274 1017.22 0.877274 987.3 0.877274C957.384 0.877274 927.467 0.877274 897.55 0.877274C867.633 0.877274 837.716 0.877274 807.799 0.877274C777.882 0.877274 747.965 0.877274 718.048 0.877274C688.131 0.877274 658.214 0.877274 628.297 0.877274C598.38 0.877274 568.463 0.877274 538.546 0.877274C508.629 0.877274 478.713 0.877274 448.796 0.877274C418.879 0.877274 388.962 0.877274 359.045 0.877274C329.128 0.877274 299.211 0.877274 269.294 0.877274C239.377 0.877274 209.46 0.877274 179.543 0.877274C149.626 0.877274 119.709 0.877274 89.7923 0.877274C59.8754 0.877274 29.9584 0.877274 15 0.877274H0.0415039V108.599Z"
          fill="#7A0BC0"
        ></path>
      </svg>

      <section className="px-6 py-12 max-w-7xl mx-auto bg-transparent text-white w-full">
        <div className="flex items-center justify-between pb-6">
          <div className="text-lg font-semibold">My Rotten Tomatoes</div>
          <a href="/favorites" className="bg-purple-600 rounded px-3 py-2 text-sm hover:bg-white hover:text-purple-700 transition">
            Mes favoris
          </a>
        </div>

        <Filters />

        <h2 className="text-2xl font-bold font-['cursive'] mb-6 border-l-4 border-purple-500 pl-3">
          Trending Movies
        </h2>

        {movies.length === 0 && (
          <div className="text-sm text-neutral-300">Aucun film.</div>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {movies.map((m) => (
            <MovieCard key={String(m._id)} m={m} />
          ))}
        </div>
      </section>

      <svg viewBox="0 0 1190 195" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full mt-10">
        <path
          d="M0 35L51 18.1756C70.8333 36.1083 79.3333 0.243001 119 9.33327C158.667 18.4235 198.333 0.243002 238 0.490919C277.667 0.243002 317.333 18.4235 357 18.1756C396.667 18.4235 436.333 0.243003 476 13.7131C515.667 26.6874 555.333 71.3124 595 88.6666C634.667 106.021 674.333 97.7568 714 93.0464C753.667 88.6666 793.333 88.6665 833 71.0645C872.667 53.1318 912.333 18.4235 952 9.33327C991.667 0.243001 1031.33 18.4235 1071 22.5555C1110.67 26.6874 1150.33 18.4235 1170.17 13.7131L1190 9.33327V194.444H1170.17C1150.33 194.444 1110.67 194.444 1071 194.444C1031.33 194.444 991.667 194.444 952 194.444C912.333 194.444 872.667 194.444 833 194.444C793.333 194.444 753.667 194.444 714 194.444C674.333 194.444 634.667 194.444 595 194.444C555.333 194.444 515.667 194.444 476 194.444C436.333 194.444 396.667 194.444 357 194.444C317.333 194.444 277.667 194.444 238 194.444C198.333 194.444 158.667 194.444 119 194.444C79.3333 194.444 39.6667 194.444 19.8333 194.444H0V35Z"
          fill="#7A0BC0"
        ></path>
      </svg>
    </section>
  );
}
