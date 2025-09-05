'use client';

import { useEffect, useState } from 'react';
import { getClientSession } from '../lib/auth';
import ChatBox from '../components/ChatBox';

export default function ChatPage() {
  const [unlocked, setUnlocked] = useState(false);
  const [status, setStatus] = useState('');

  useEffect(() => {
    const session = getClientSession();
    if (!session) { window.location.href = '/'; return; }
  }, []);

  const unlock = async () => {
    setStatus('Processing mock payment...');
    const session = getClientSession();
    if (!session) return;
    const bearer = session.token || session.userId;
    const r = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${bearer}` }, body: JSON.stringify({ action: 'unlock', matchWith: 'u2' }) });
    if (r.ok) { const d = await r.json(); setUnlocked(d.unlocked); setStatus('Unlocked!'); }
    else setStatus('Failed to unlock');
  };

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold">Chat</h2>
      {!unlocked && (
        <div className="card p-4 space-y-2 max-w-xl">
          <p className="text-gray-600 dark:text-gray-300">Unlock chat with a mock token payment.</p>
          <button className="btn-accent" onClick={unlock}>Unlock (0.01 MOCK)</button>
          {status && <p className="text-sm text-gray-500">{status}</p>}
        </div>
      )}
      {unlocked && <ChatBox matchId="demo" />}
    </div>
  );
}
