'use client';

import { useEffect, useState } from 'react';
import { getClientSession } from '../lib/auth';
import ProfileCard from '../components/ProfileCard';

export default function Dashboard() {
  const [candidate, setCandidate] = useState(null);

  const load = async () => {
    const session = getClientSession();
    if (!session) { window.location.href = '/'; return; }
    const bearer = session.token || session.userId;
    const r = await fetch('/api/match', { headers: { 'Authorization': `Bearer ${bearer}` } });
    if (r.ok) { const d = await r.json(); setCandidate(d.profile || null); }
  };

  useEffect(() => { load(); }, []);

  const act = async (type) => {
    const session = getClientSession();
    if (!session || !candidate) return;
    const bearer = session.token || session.userId;
    await fetch('/api/match', { method: 'POST', headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${bearer}` }, body: JSON.stringify({ targetId: candidate.userId || candidate.id, type }) });
    await load();
  };

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold">Discover</h2>
      <ProfileCard profile={candidate} onLike={()=>act('like')} onPass={()=>act('pass')} onSuperLike={()=>act('super-like')} />
      {!candidate && <p className="text-gray-500">No more suggestions, check back later.</p>}
    </div>
  );
}
