import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Favorite from '@/models/Favorite';
import Movie from '@/models/Movie';
import  requireAuth  from '@/lib/admin';
export const runtime = 'nodejs';

export async function GET(req,{params}){
  await connectDB();
  const exists = await Movie.exists({ _id: params.id });
  if (!exists) 
    return NextResponse.json({error:'not found'},{status:404});
  
  const count = await Favorite.countDocuments({ movie: params.id });
  return NextResponse.json({ count });
}

export async function POST(req,{params}){
  const me = requireAuth(req.headers);
  await connectDB();
  const exists = await Movie.exists({ _id: params.id });
  if (!exists) 
    return NextResponse.json({error:'not found'},{status:404});

  await Favorite.updateOne({ user: me.userId, movie: params.id }, { $setOnInsert: { user: me.userId, movie: params.id } }, { upsert: true });
  const count = await Favorite.countDocuments({ movie: params.id });
  return NextResponse.json({ favored:true, count }, { status:201 });
}

export async function DELETE(req,{params}){
  const me = requireAuth(req.headers);
  await connectDB();
  await Favorite.findOneAndDelete({ user: me.userId, movie: params.id });
  const count = await Favorite.countDocuments({ movie: params.id });
  return NextResponse.json({ favored:false, count });
}
