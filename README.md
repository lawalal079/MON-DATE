# MonDate (MVP)

A minimal full-stack dating web app built with Next.js (App Router), Tailwind CSS, SQLite (MVP), and Solidity contracts targeting the Monad testnet.

## Features
- Monad ID login (mocked for MVP)
- Create and edit profile
- Swipe/like/pass/super-like with simple matching
- Chat unlock after mock token payment
- Solidity contracts: ProfileRegistry, Matchmaking, Payments

## Tech Stack
- Next.js 14 App Router
- Tailwind CSS
- SQLite via better-sqlite3 (Node runtime)
- ethers v6 for future chain calls

## Getting Started

1. Install dependencies
```bash
npm install
```

2. Run dev server
```bash
npm run dev
```
Visit http://localhost:3000

3. Deploy to Vercel
- Create a new Vercel project and import this repo
- Set Environment Variables (optional):
  - NEXT_PUBLIC_MONAD_RPC, NEXT_PUBLIC_MONAD_CHAIN_ID, NEXT_PUBLIC_MONAD_EXPLORER
- Ensure default Node.js runtime (do not use Edge for API routes)
- Note: SQLite on Vercel is ephemeral (data resets on cold start). For persistence, replace with a hosted DB.

4. Deploy contracts to Monad testnet (example using Foundry)
```bash
# Assuming you have foundry installed and MONAD_RPC + PRIVATE_KEY set
forge create --rpc-url $MONAD_RPC --private-key $PRIVATE_KEY contracts/ProfileRegistry.sol:ProfileRegistry
forge create --rpc-url $MONAD_RPC --private-key $PRIVATE_KEY contracts/Matchmaking.sol:Matchmaking
forge create --rpc-url $MONAD_RPC --private-key $PRIVATE_KEY contracts/Payments.sol:Payments
```

## API Overview
- POST /api/auth → upsert user based on Authorization: Bearer <userId>
- GET/POST /api/profile → get or upsert profile
- GET /api/match → get suggested profile
- POST /api/match → submit action { targetId, type: 'like'|'pass'|'super-like' }
- POST /api/chat → { action: 'unlock', matchWith }

## Notes
- Monad ID is mocked in `lib/monad.js`. Replace with real Monad ID SDK for production.
- DB schema initialized in `lib/db.js`. Dummy profiles are seeded on first run.
- UI components in `components/` and pages in `app/`.

## License
MIT
