'use client';

import { useEffect, useState } from 'react';
import { getClientSession } from '../lib/auth';

export default function ProfilePage() {
  const [form, setForm] = useState({ name: '', age: '', bio: '', interests: '', avatar: '/default-avatar.svg' });
  const [status, setStatus] = useState('');

  useEffect(() => {
    const session = getClientSession();
    if (!session) { window.location.href = '/'; return; }
    const bearer = session.token || session.userId;
    fetch('/api/profile', { headers: { 'Authorization': `Bearer ${bearer}` } })
      .then(r => r.ok ? r.json() : null)
      .then(d => { if (d && d.profile) setForm({ ...d.profile, interests: (d.profile.interests || []).join(', ') }); })
      .catch(() => {});
  }, []);

  const save = async () => {
    setStatus('Saving...');
    const session = getClientSession();
    if (!session) return;
    const payload = { ...form, age: Number(form.age || 0), interests: form.interests.split(',').map(s=>s.trim()).filter(Boolean) };
    const bearer = session.token || session.userId;
    const res = await fetch('/api/profile', { method: 'POST', headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${bearer}` }, body: JSON.stringify(payload) });
    setStatus(res.ok ? 'Saved!' : 'Error saving');
  };

  return (
    <div className="max-w-xl mx-auto space-y-4">
      <h2 className="text-2xl font-semibold">Your Profile</h2>
      <div className="card p-4 space-y-3">
        <input className="w-full border rounded-lg px-3 py-2" placeholder="Name" value={form.name} onChange={e=>setForm({...form, name: e.target.value})} />
        <input type="number" className="w-full border rounded-lg px-3 py-2" placeholder="Age" value={form.age} onChange={e=>setForm({...form, age: e.target.value})} />
        <textarea className="w-full border rounded-lg px-3 py-2" placeholder="Bio" value={form.bio} onChange={e=>setForm({...form, bio: e.target.value})} />
        <input className="w-full border rounded-lg px-3 py-2" placeholder="Interests (comma-separated)" value={form.interests} onChange={e=>setForm({...form, interests: e.target.value})} />
        <input className="w-full border rounded-lg px-3 py-2" placeholder="Avatar URL" value={form.avatar} onChange={e=>setForm({...form, avatar: e.target.value})} />
        <button className="btn" onClick={save}>Save</button>
        {status && <p className="text-sm text-gray-500">{status}</p>}
      </div>
    </div>
  );
}
