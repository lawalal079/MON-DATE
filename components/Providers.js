'use client';

import { PrivyProvider } from '@privy-io/react-auth';

export default function Providers({ children }) {
  const appId = process.env.NEXT_PUBLIC_PRIVY_APP_ID;
  const providerAppId = process.env.NEXT_PUBLIC_PRIVY_PROVIDER_APP_ID; // Monapp provider app id
  if (!appId) {
    return (
      <div>
        <div className="container py-4">
          <div className="card p-4 border border-yellow-300 bg-yellow-50 text-yellow-800">
            <p className="font-semibold">Missing Privy App ID</p>
            <p className="text-sm">Set NEXT_PUBLIC_PRIVY_APP_ID in .env.local, then restart the dev server.</p>
          </div>
        </div>
        {children}
      </div>
    );
  }
  return (
    <PrivyProvider
      appId={appId}
      config={{
        // Only show the Monapp cross-app login in the modal
        // See mon app id.md: use "privy:" + provider app id
        ...(providerAppId ? {
          loginMethodsAndOrder: {
            primary: [`privy:${providerAppId}`],
          },
        } : {}),
        // Hide other methods entirely
        appearance: {
          showWalletLogin: false,
          showEmailLogin: false,
        },
        // Keep embedded wallet support off unless required by Monapp flow
        embeddedWallets: { createOnLogin: 'off' },
      }}
    >
      {children}
    </PrivyProvider>
  );
}
