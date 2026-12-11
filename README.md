# CodeSicario Portfolio

Personal engineering portfolio for Odo Martins Chiemerie.

## Stack
- Next.js App Router with static export
- React
- TypeScript
- CSS Modules and global CSS
- Cloudflare Workers Static Assets

## Local development
```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Quality checks
```bash
npm run typecheck
npm run build
```

The `check` script runs both checks in sequence. The old `next lint` script was removed because that command is not provided by Next.js 16.

## Deployment
The project is configured for Cloudflare Workers Static Assets. Build with `npm run build`, then deploy the generated `out` directory with `npx wrangler deploy`.

A deployment requires a Cloudflare account and an appropriately scoped API token. Do not commit credentials. Configure the production domain and metadata URL only after the domain is verified and connected.

## Demo boundaries
PulseGrid, HookLab, DataForge, QueueCraft and ContrastIQ are self-contained public demonstrations. They use synthetic data and local browser-side simulations; they are not connected to production systems or private commercial projects.
