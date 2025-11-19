import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import User from '@/models/user';
import bcrypt from 'bcryptjs';
import { requireAdmin } from '@/lib/admin';

export const runtime = 'nodejs';

export async function GET(req){
  // const users = await grtUsers();
    requireAdmin(req.headers);

  await connectDB();
  const items = await User.find({}).sort({ createdAt: -1 }).select('email role createdAt');
  return NextResponse.json({ items });
}
export async function POST(req){
  requireAdmin(req.headers);
  await connectDB();
  const { email, password, role } = await req.json().catch(()=>({}));

  if (!email || !password) 
    return NextResponse.json({error:'email/password required'},{status:400});

  const exists = await User.findOne({ email });

  if (exists) 
    return NextResponse.json({error:'email already used'},{status:409});
  
  const passwordHash = await bcrypt.hash(password, 10);
  const user = await User.create({ email, passwordHash, role: role==='admin'?'admin':'user' });
  return NextResponse.json({ user }, { status:201 });
}
