import db from '../../../lib/db';
import { NextResponse } from 'next/server';
import { getServerUserId } from '../../../lib/auth';

export async function GET(request) {
  const userId = await getServerUserId(request.headers);
  if (!userId) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  const row = db.getProfileByUserId(userId);
  if (!row) return NextResponse.json({ profile: null });
  return NextResponse.json({ profile: row });
}

export async function POST(request) {
  const userId = await getServerUserId(request.headers);
  if (!userId) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  const body = await request.json();
  const profile = {
    id: userId,
    userId,
    name: body.name || '',
    age: Number(body.age || 0),
    bio: body.bio || '',
    interests: body.interests || [],
    avatar: body.avatar || '/default-avatar.svg',
    createdAt: Date.now()
  };
  db.upsertProfile(profile);
  return NextResponse.json({ ok: true });
}
