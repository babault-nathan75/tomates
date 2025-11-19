import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import User from '@/models/User';
import { requireAdmin } from '@/lib/admin';

export const runtime = 'nodejs';

export async function POST(req,{params}){
  requireAdmin(req.headers);
  await connectDB();
  const { role } = await req.json().catch(()=>({}));
  if (!['user','admin'].includes(role)) 
    return NextResponse.json({error:'invalid role'},{status:400});

  const u = await User.findByIdAndUpdate(params.id, { role }, { new:true });

  if (!u) 
    return NextResponse.json({error:'not found'},{status:404});

  return NextResponse.json({ user: u });
}

export async function DELETE(req,{params}){
  requireAdmin(req.headers);
  await connectDB();
  const r = await User.findByIdAndDelete(params.id);
  if (!r) 
    return NextResponse.json({error:'not found'},{status:404});
  
  return NextResponse.json({ ok:true });
}
