import { NextResponse } from 'next/server';
import { getUserFromHeaders } from '@/lib/auth';


export async function GET(req) {

  const me = getUserFromHeaders(req.headers);
  return NextResponse.json({ user: me || null });
  
}
