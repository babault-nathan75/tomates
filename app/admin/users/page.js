'use client';
import { useEffect, useState } from 'react';

export default function AdminUsersPage(){
  const [users,setUsers]=useState([]);

  const [form,setForm]=useState({email:'',password:'',role:'user'});

  async function refresh() { 
    const resp = await fetch('/api/admin/users');
    const data = await resp.json()
    setUsers(data.items||[]); 
  }
  useEffect(()=>{ refresh(); },[]);

  async function createUser() { 
    const r=await fetch('/api/admin/users',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(form)});
    if(!resp.ok) 
      return alert('Create failed'); 
    setForm({email:'',password:'',role:'user'}); 
    refresh(); 
    }

  async function setRole(id,role){ 
    const resp = await fetch(`/api/admin/users/${id}`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({role})}); 
    if(!resp.ok) 
      return alert('Update role failed');
   refresh(); 
  
  }
  async function del(id)
  { 
    if(!confirm('Supprimer cet utilisateur ?'))
      return; 
    const resp = await fetch(`/api/admin/users/${id}`,{method:'DELETE'}); 
    if(!resp.ok)
      return alert('Delete failed'); 
    refresh(); 
  }
  return (
  <div className="space-y-6">
    <h1 className="text-2xl font-bold">Users</h1>
    <div className="border border-neutral-800 rounded p-3 space-y-2">
      <div className="font-semibold">Create</div>
      <input className="border rounded px-3 py-1 bg-black" placeholder="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} />
      <input type="password" className="border rounded px-3 py-1 bg-black" placeholder="mot de passe" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} />
      <select className="border rounded px-3 py-1 bg-black" value={form.role} onChange={e=>setForm({...form,role:e.target.value})}>
        <option value="user">user</option>
        <option value="admin">admin</option>
      </select>
      <button className="border rounded px-3 py-1" onClick={createUser}>Créer</button>
    </div>
    <div className="border border-neutral-800 rounded p-3 space-y-2">
      <div className="font-semibold">Users list</div>
      <ul>
      {users.map((user)  => (
            <li key={user.id} className="border border-neutral-800 rounded p-2 flex gap-3 items-center">
            <div className="flex-1">{user.email}</div>
            <div className="text-xs text-neutral-400">{user.role}</div>
            <button className="border rounded px-3 py-1" onClick={()=>setRole(user.id, user.role==='admin'?'user':'admin')}>{u.role==='admin'?'Rendre user':'Promouvoir admin'}</button>
            <button className="border rounded px-3 py-1" onClick={()=>del(user.id)}>Supprimer</button>
            </li>
        ))}
      </ul>
    </div>
  </div>);
}
