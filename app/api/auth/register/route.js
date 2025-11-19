import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import User from '@/models/User';
import bcrypt from 'bcryptjs';

export async function POST(req) {
  try {
    await connectDB();

    const { email, password } = await req.json();

    if (!email || !password)
      return NextResponse.json({ error: 'Email et mot de passe requis.' }, { status: 400 });

    const exists = await User.findOne({ email });
    if (exists)
      return NextResponse.json({ error: 'Cet email est déjà utilisé.' }, { status: 409 });

    const hash = await bcrypt.hash(password, 10);

    await User.create({ email, password: hash });

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (err) {
    console.error('Erreur register:', err);
    return NextResponse.json({ error: 'Erreur serveur.' }, { status: 500 });
  }
}