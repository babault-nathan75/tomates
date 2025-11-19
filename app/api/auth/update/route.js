import { NextResponse } from 'next/server';
import { requireAuth } from '@/lib/admin';
import { connectDB } from '@/lib/db';
import User from '@/models/User';
import bcrypt from 'bcryptjs';

export const runtime = 'nodejs';

export async function POST(req){
  const me = requireAuth(req.headers);
  await connectDB();

  const { email, password } = await req.json().catch(()=>({}));
  const update = {};

  if (email && email.trim()) 
    update.email = email.trim();

  if (password && password.length >= 4) 
    update.passwordHash = await bcrypt.hash(password, 10);

  if (!Object.keys(update).length) 
    return NextResponse.json({error:'nothing to update'},{status:400});
  
  await User.findByIdAndUpdate(me.userId, update);
  return NextResponse.json({ ok:true });
}
