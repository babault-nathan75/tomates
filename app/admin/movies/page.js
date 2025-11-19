'use client';

import { useEffect, useState } from 'react';

export default function AdminMoviesPage() {
  const [q,setQ]=useState(''); const [tmdbId,setTmdbId]=useState('');
  const [tmdb,setTmdb]=useState([]); const [list,setList]=useState([]);
  const [m,setM]=useState({title:'',overview:'',releaseDate:'',posterPath:''});

  async function refresh(){ 
    const r=await fetch('/api/movies'); 
    const d=await r.json(); 
    setList(d.items||[]); 
  }

  useEffect(()=>{ 
    refresh(); 
  }, [] );
  
  async function searchTMDB(){ 
    const url = tmdbId?`/api/tmdb/search?id=${encodeURIComponent(tmdbId)}`:`/api/tmdb/search?q=${encodeURIComponent(q)}`; 
    const r=await fetch(url); 
    const d=await r.json(); 
    setTmdb(d.results||[]); 
  }
  
  async function importId(id) { 
    const r=await fetch('/api/movies', {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({tmdbId:Number(id)})}); 
    if(!r.ok) 
      return alert('Import failed'); 
    setTmdb([]); refresh(); 
  }
  
  async function createManual(){ 
    const r=await fetch('/api/movies', {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(m)}); 
    if(!r.ok) 
      return alert('Create failed'); 
    setM({title:'',overview:'',releaseDate:'',posterPath:''}); 
    refresh();
  }
  
  async function del(id){ 
    if(!confirm('Supprimer ?')) return; 
    const r=await fetch(`/api/movies/${id}`,{method:'DELETE'}); 
    if(!r.ok) 
      return alert('Delete failed'); 
    refresh(); 
  }
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-[#1a001f] to-[#2a0047] text-gray-100 p-6 space-y-10">
      <h1 className="text-3xl font-bold text-center text-purple-400"> Panneau d'administration des films</h1>

      {/* Import TMDB à enlever après*/}
      <section className="bg-[#0a0013] border border-purple-800 rounded-2xl p-5 shadow-lg shadow-purple-900/30">
        <h2 className="text-xl font-semibold text-purple-300 mb-3">Importer depuis TMDB</h2>

        <div className="flex flex-wrap gap-3 mb-4">
          <input
            className="flex-1 border border-purple-700 rounded-lg px-3 py-2 bg-black text-white placeholder-gray-400"
            placeholder="Nom du film…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          <input
            className="flex-1 border border-purple-700 rounded-lg px-3 py-2 bg-black text-white placeholder-gray-400"
            placeholder="Ou TMDB ID…"
            value={tmdbId}
            onChange={(e) => setTmdbId(e.target.value)}
          />
          <button
            className="px-4 py-2 bg-purple-700 hover:bg-purple-600 rounded-lg font-semibold transition"
            onClick={searchTMDB}
          >
             Rechercher
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {tmdb.map((r) => (
            <div
              key={r.id}
              className="border border-purple-800 bg-black/60 rounded-xl p-3 hover:shadow-lg hover:shadow-purple-800/30 transition"
            >
              {r.poster_path && (
                <img
                  src={`https://image.tmdb.org/t/p/w185${r.poster_path}`}
                  className="rounded-lg mx-auto"
                  alt={r.title}
                />
              )}
              <div className="mt-2 text-center font-medium text-purple-300">{r.title}</div>
              <div className="text-xs text-gray-400 text-center">{r.release_date}</div>
              <button
                className="mt-3 w-full bg-purple-700 hover:bg-purple-600 rounded-lg py-1 font-semibold"
                onClick={() => importId(r.id)}
              >
                Importer
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Create Manual */}
      <section className="bg-[#0a0013] border border-purple-800 rounded-2xl p-5 shadow-lg shadow-purple-900/30">
        <h2 className="text-xl font-semibold text-purple-300 mb-3">Créer manuellement un film</h2>

        <div className="space-y-3">
          <input
            type="text"
            className="w-full border border-purple-700 rounded-lg px-3 py-2 bg-black text-white placeholder-gray-400"
            placeholder="Titre"
            value={m.title}
            onChange={(e) => setM({ ...m, title: e.target.value })}
          />
          <input
            type="date"
            className="w-[13%] border border-purple-700 rounded-lg px-3 py-2 bg-black text-white hover:bg-gray-400"
            value={m.releaseDate}
            onChange={(e) => setM({ ...m, releaseDate: e.target.value })}
          />
          <input
            type="file"
            accept="image/*"
            className="w-full border border-purple-700 rounded-lg px-3 py-2 bg-black text-white"
            onChange={(e) => setM({ ...m, posterFile: e.target.files[0] })}
          />
          <textarea
            className="w-full border border-purple-700 rounded-lg px-3 py-2 bg-black text-white placeholder-gray-400"
            rows="4"
            placeholder="Résumé du film"
            value={m.overview}
            onChange={(e) => setM({ ...m, overview: e.target.value })}
          />
          <button
            className="w-full bg-purple-700 hover:bg-purple-600 rounded-lg py-2 font-semibold disabled:opacity-50 transition"
            onClick={createManual}
            disabled={!m.title.trim()}
          >
            + Créer le film
          </button>
        </div>
      </section>

      {/* Movies list */}
      <section className="bg-[#0a0013] border border-purple-800 rounded-2xl p-5 shadow-lg shadow-purple-900/30">
        <h2 className="text-xl font-semibold text-purple-300 mb-4">Films existants</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {list.map((x) => (
            <div
              key={x._id}
              className="flex flex-col sm:flex-row items-center gap-3 border border-purple-800 bg-black/60 rounded-xl p-3 hover:shadow-md hover:shadow-purple-800/30 transition"
            >
              {x.posterPath && (
                <img
                  src={`https://image.tmdb.org/t/p/w92${x.posterPath}`}
                  className="w-16 h-20 rounded-lg object-cover"
                  alt={x.title}
                />
              )}
              <div className="flex-1 text-center sm:text-left">
                <div className="font-semibold text-purple-300">{x.title}</div>
                <div className="text-xs text-gray-400">{x.releaseDate}</div>
              </div>
              <div className="flex gap-2">
                <a
                  href={`/movie/${x._id}`}
                  className="px-3 py-1 bg-purple-700 hover:bg-purple-600 rounded-lg text-sm font-semibold"
                >
                  Ouvrir
                </a>
                <button
                  className="px-3 py-1 bg-red-700 hover:bg-red-600 rounded-lg text-sm font-semibold"
                  onClick={() => del(x._id)}
                >
                  Supprimer
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

