import db from '../../../lib/db';
import { NextResponse } from 'next/server';
import { getServerUserId } from '../../../lib/auth';

export async function POST(request) {
  const userId = await getServerUserId(request.headers);
  const body = await request.json();
  if (!userId) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  try {
    db.upsertUser({ id: userId, email: body.email || null, name: body.name || null, avatar: body.avatar || null });
    return NextResponse.json({ ok: true, userId });
  } catch (e) {
    return NextResponse.json({ error: 'db_error' }, { status: 500 });
  }
}
