// Client stores session in localStorage.
// Server verifies Authorization: Bearer <token> using Privy when configured.

export function getClientSession() {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem('session');
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}

export function setClientSession(session) {
  if (typeof window === 'undefined') return;
  localStorage.setItem('session', JSON.stringify(session));
}

// Async: verifies Privy token when server secret is present; falls back to legacy userId bearer for dev.
export async function getServerUserId(headers) {
  const auth = headers.get('authorization') || '';
  const m = auth.match(/^Bearer\s+(.+)$/i);
  const token = m ? m[1] : null;
  if (!token) return null;

  const secret = process.env.PRIVY_APP_SECRET;
  if (!secret) {
    // Dev fallback: treat bearer as userId (no verification)
    return token;
  }
  try {
    const { verifyAuthToken } = await import('@privy-io/server-auth');
    const verified = await verifyAuthToken(token, { appSecret: secret });
    // Map to a stable user id
    return verified?.userId || verified?.sub || null;
  } catch (e) {
    return null;
  }
}
