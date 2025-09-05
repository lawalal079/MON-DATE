'use client';

import { useState } from 'react';
import { setClientSession } from '../lib/auth';
import { usePrivy, useCrossAppAccounts } from '@privy-io/react-auth';

export default function LandingPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { ready, authenticated, user, login, getAccessToken } = usePrivy();
  const { loginWithCrossAppAccount } = useCrossAppAccounts();
  const providerAppId = process.env.NEXT_PUBLIC_PRIVY_PROVIDER_APP_ID;

  const doLogin = async () => {
    setLoading(true); setError('');
    try {
      // Step 1: ensure Privy session
      if (!authenticated) {
        await login();
      }
      // Step 2: prioritize Monapp cross-app flow if configured
      if (providerAppId) {
        try {
          await loginWithCrossAppAccount({ appId: providerAppId });
        } catch (err) {
          // Common case: origin not allowed on provider app settings
          console.error('Cross-app login error:', err);
          throw err;
        }
      }
      // Step 3: persist session using Privy access token
      const token = await getAccessToken?.();
      const uid = user?.id || user?.userId || user?.sub || null;
      const email = user?.email?.address || user?.email || null;
      const name = user?.name || null;
      if (!token || !uid) throw new Error('No token');
      const session = { userId: uid, email, name, token };
      setClientSession(session);
      await fetch('/api/auth', { method: 'POST', headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` }, body: JSON.stringify({ email, name }) });
      window.location.href = '/dashboard';
    } catch (e) {
      const msg = (e && (e.message || e.toString())) || 'Login failed';
      setError(msg.includes('Origin not allowed')
        ? 'Origin not allowed: add your site origin (e.g., http://localhost:3000) to the Allowed Origins of the Monapp provider in the Privy dashboard.'
        : msg);
    } finally { setLoading(false); }
  };

  return (
    <div className="max-w-2xl mx-auto text-center space-y-6">
      <h1 className="text-4xl font-bold">Find your match on MonDate</h1>
      <p className="text-gray-600 dark:text-gray-300">A clean, minimal dating MVP powered by Monad testnet. Login with Monapp to get started.</p>
      <button className="btn" onClick={doLogin} disabled={loading || !ready}>{loading ? 'Connecting…' : 'Login with Monapp'}</button>
      {error && <p className="text-red-500 text-sm">{error}</p>}
    </div>
  );
}
