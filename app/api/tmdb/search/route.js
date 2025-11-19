import { NextResponse } from 'next/server';
import { tmdbSearchMovie, tmdbMovieById } from '@/lib/tmdb';

export const runtime = 'nodejs';

export async function GET(req){
  const { searchParams } = new URL(req.url);
  const q = (searchParams.get('q')||'').trim();
  const id = (searchParams.get('id')||'').trim();

  try{
    if (id) {
      const tm = await tmdbMovieById(id); 
      return NextResponse.json({ results:[tm] }); 
    }
    if (!q) 
      return NextResponse.json({ results: [] });
    
    const data = await tmdbSearchMovie(q); return NextResponse.json({ results: data.results||[] });
  } catch(e) { 
    return NextResponse.json({ error:String(e.message||e) }, { status:500 }); 
  }
}
