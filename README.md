# DylanLongHome

Dylan Long's personal homepage, built with vinext and deployed to Vercel.

## Prerequisites

- Node.js `>=22.13.0`

## Quick Start

```bash
pnpm install
pnpm dev
pnpm build
```

## Project Shape

- edit site code under `app/`
- `vite.config.ts` connects vinext to Nitro's Vercel preset
- `pnpm build` generates the Vercel build output in `.vercel/output`

## Useful Commands

- `pnpm dev`: start local development
- `pnpm build`: create the Vercel deployment output
- `pnpm test`: build the site and verify rendered HTML
- `pnpm lint`: lint source files without scanning generated output

## Learn More

- [vinext Documentation](https://github.com/cloudflare/vinext)
- [Nitro Vercel Deployment](https://nitro.build/deploy/providers/vercel)
