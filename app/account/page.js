'use client';
import { useEffect, useState } from 'react';

export default function AccountPage() {

  const [me, setMe] = useState(null); 
  const [email, setEmail] = useState(''); 
  const [password, setPassword] = useState('');
  useEffect(() => { fetch('/api/auth/me').then(r => r.json()).then(setMe); }, []);
  async function save(e) {
    e.preventDefault();
    const profile = await fetch('/api/auth/update', 
      { method: 'POST', 
        headers: { 'Content-Type': 'application/json' }, 
        body: JSON.stringify({ email, password }) 
      });
    if (!profile.ok) return alert('Update failed'); alert('Profil mis à jour');
  }
  return (<form onSubmit={save} className="space-y-3 max-w-sm">
    <h1 className="text-2xl font-bold">Mon compte</h1>
    <div className="text-sm text-neutral-400">Connecté: {me?.user?.email || '—'}</div>
    <input className="border rounded px-3 py-1 bg-black w-full" placeholder="nouvel email (optionnel)" value={email} onChange={e => setEmail(e.target.value)} />
    <input type="password" className="border rounded px-3 py-1 bg-black w-full" placeholder="nouveau mot de passe (optionnel)" value={password} onChange={e => setPassword(e.target.value)} />
    <button className="border rounded px-3 py-1">Enregistrer</button>
  </form>);
}
