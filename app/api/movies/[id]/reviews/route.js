import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Review from '@/models/Review';
import Movie from '@/models/Movie';
import User from '@/models/User'; 
import { requireAuth } from '@/lib/admin';
export const runtime = 'nodejs';

export async function GET(req,{params}){
  await connectDB();
  const { searchParams } = new URL(req.url);
  const page = parseInt(searchParams.get('page')||'1');
  const limit = parseInt(searchParams.get('limit')||'20');
  const exists = await Movie.exists({ _id: params.id });
  if (!exists) return NextResponse.json({error:'not found'},{status:404});
  const [items, total] = await Promise.all([
    Review.find({ movie: params.id }).sort({ createdAt: -1 }).skip((page-1)*limit).limit(limit).populate('user','email'),
    Review.countDocuments({ movie: params.id })
  ]);
  return NextResponse.json({ items, total, page, pages: Math.ceil(total/limit) });
}

export async function POST(req,{params}){
  const me = requireAuth(req.headers);
  await connectDB();
  const { rating, body } = await req.json().catch(()=>({}));
  if (typeof rating !== 'number' || rating < 1 || rating > 10) return NextResponse.json({error:'rating 1..10'},{status:400});
  const exists = await Movie.exists({ _id: params.id });
  if (!exists) return NextResponse.json({error:'not found'},{status:404});
  const review = await Review.findOneAndUpdate({ user: me.userId, movie: params.id }, { $set: { rating, body } }, { new: true, upsert: true });
  return NextResponse.json({ review }, { status:201 });
}

export async function DELETE(req,{params}){
  const me = requireAuth(req.headers);
  await connectDB();
  const deleted = await Review.findOneAndDelete({ user: me.userId, movie: params.id });
  if(!deleted) return NextResponse.json({error:'not found'},{status:404});
  return NextResponse.json({ ok:true });
}
