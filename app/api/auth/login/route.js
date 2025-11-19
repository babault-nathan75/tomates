import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import User from '@/models/User';
import bcrypt from 'bcryptjs';
import { signToken, cookieHeader } from '@/lib/auth';

export async function POST(req) {
  try {
    await connectDB();
    const { email, password } = await req.json();

    if (!email || !password)
      return NextResponse.json({ error: 'Email et mot de passe requis.' }, { status: 400 });

    const user = await User.findOne({ email });
    if (!user)
      return NextResponse.json({ error: 'Identifiants invalides.' }, { status: 401 });

    const match = await bcrypt.compare(password, user.password);
    if (!match)
      return NextResponse.json({ error: 'Identifiants invalides.' }, { status: 401 });

    const token = signToken({
      userId: String(user._id),
      email: user.email,
      role: user.role
    });

    return new NextResponse(JSON.stringify({ ok: true }), {
      status: 200,
      headers: {
        'Set-Cookie': cookieHeader(token),
        'Content-Type': 'application/json'
      }
    });
  } catch (err) {
    console.error('Erreur login:', err);
    return NextResponse.json({ error: 'Erreur serveur.' }, { status: 500 });
  }
}