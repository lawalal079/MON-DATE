import db from '../../../lib/db';
import { NextResponse } from 'next/server';
import { getServerUserId } from '../../../lib/auth';

export async function POST(request) {
  const userId = await getServerUserId(request.headers);
  if (!userId) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  const body = await request.json();
  if (body.action === 'unlock') {
    // Fake token check: always succeed
    const other = body.matchWith;
    if (!other) return NextResponse.json({ error: 'bad_request' }, { status: 400 });
    db.ensureChat(userId, other);
    const ok = db.unlockChat(userId, other);
    return NextResponse.json({ unlocked: !!ok });
  }
  return NextResponse.json({ error: 'bad_request' }, { status: 400 });
}
