// Placeholder Monad ID + testnet integration for MVP.
// In real use, integrate Monad ID SDK here.

export const MONAD = {
  rpcUrl: process.env.NEXT_PUBLIC_MONAD_RPC || 'https://testnet-rpc.monad.example',
  chainId: Number(process.env.NEXT_PUBLIC_MONAD_CHAIN_ID || 7000),
  explorer: process.env.NEXT_PUBLIC_MONAD_EXPLORER || 'https://explorer.monad.test'
};

// Fake Monad ID auth: exchange a token for a user profile.
export async function monadIdLogin(mockToken) {
  // Normally call Monad ID endpoints with client_id/secret.
  // Here we just derive a user id from token for demo.
  const uid = 'user-' + (mockToken || Math.random().toString(36).slice(2, 10));
  return { id: uid, email: uid + '@example.com', name: 'User ' + uid };
}
