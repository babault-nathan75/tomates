import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Movie from '@/models/Movie';
import { tmdbMovieById } from '@/lib/tmdb';
import { requireAdmin } from '@/lib/admin';
export const runtime = 'nodejs';

export async function GET(req){
  await connectDB();
  const { searchParams } = new URL(req.url);
  const q = (searchParams.get('q')||'').trim();
  const director = (searchParams.get('director')||'').trim();
  const genre = (searchParams.get('genre')||'').trim();
  const from = (searchParams.get('from')||'').trim();
  const to = (searchParams.get('to')||'').trim();
  const query = {};

  if (q) 
    query.title = { $regex: q, $options: 'i' };
  if (director) 
    query.directors = { $elemMatch: { $regex: director, $options: 'i' } };
  if (genre) 
    query.genres = { $elemMatch: { $regex: genre, $options: 'i' } };
  if (from || to) { 
    const s={}; 
    if(from) 
      s.$gte=from; 
    if(to) 
      s.$lte=to;
    query.releaseDate=s; 
  }

  const items = await Movie.find(query).sort({ createdAt: -1 }).limit(100);
  return NextResponse.json({ items });
}

export async function POST(req){
  //requireAdmin(req.headers);
  await connectDB();
  const body = await req.json().catch(()=>({}));

  if (typeof body.tmdbId === 'number') {
    const tm = await tmdbMovieById(body.tmdbId);
    const doc = { tmdbId: tm.id, title: tm.title, overview: tm.overview||'', posterPath: tm.poster_path||'', releaseDate: tm.release_date||'', genres: Array.isArray(tm.genres)?tm.genres.map(g=>g.name):[] };
    const saved = await Movie.findOneAndUpdate({ tmdbId: tm.id }, { $set: doc }, { new: true, upsert: true });
    return NextResponse.json({ ok:true, movie: saved }, { status:201 });
  }
  if (typeof body.title === 'string' && body.title.trim()) {
    const payload = { title: body.title.trim(), overview: body.overview||'', posterPath: body.posterPath||'', releaseDate: body.releaseDate||'', genres: Array.isArray(body.genres)?body.genres:[] };
    const saved = await Movie.create(payload);
    return NextResponse.json({ ok:true, movie: saved }, { status:201 });
  }
  return NextResponse.json({ error:'Invalid payload' }, { status:400 });
}
