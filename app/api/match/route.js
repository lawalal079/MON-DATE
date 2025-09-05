import db from '../../../lib/db';
import { NextResponse } from 'next/server';
import { getServerUserId } from '../../../lib/auth';

export async function GET(request) {
  const userId = await getServerUserId(request.headers);
  if (!userId) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  const best = db.suggestProfileFor(userId);
  return NextResponse.json({ profile: best || null });
}

export async function POST(request) {
  const userId = await getServerUserId(request.headers);
  if (!userId) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  const body = await request.json();
  const targetId = body.targetId;
  const type = body.type;
  if (!targetId || !type) return NextResponse.json({ error: 'bad_request' }, { status: 400 });

  db.addLike(userId, targetId, type);
  if (type !== 'pass' && db.hasMutualLike(userId, targetId)) {
    db.ensureChat(userId, targetId);
  }
  return NextResponse.json({ ok: true });
}
