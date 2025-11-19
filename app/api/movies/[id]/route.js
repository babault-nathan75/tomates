import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Movie from '@/models/Movie';
import { requireAdmin } from '@/lib/admin';
export const runtime = 'nodejs';

export async function GET(req,{params}){
  await connectDB();
  const m = await Movie.findById(params.id);
  if(!m) 
    return NextResponse.json({error:'not found'},{status:404});
  return NextResponse.json({ movie: m });
}

export async function DELETE(req,{params}){
  //requireAdmin(req.headers);
  await connectDB();
  const doc = await Movie.findByIdAndDelete(params.id);
  if(!doc) 
    return NextResponse.json({error:'not found'},{status:404});
  return NextResponse.json({ ok:true });
}
