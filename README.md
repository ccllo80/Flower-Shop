# Flower Shop

A bilingual (English / Arabic) rank storefront for the Flower Discord community.

## Stack

- Next.js App Router + TypeScript
- Tailwind CSS
- Lucide icons
- Motion-ready CSS transitions and animation
- Supabase Auth, Postgres and private Storage
- Discord OAuth through Supabase Auth
- Cloudflare Workers deployment through the OpenNext adapter

## Local development

```bash
npm install
cp .env.example .env.local
npm run dev
```

The Supabase environment values and Discord provider setup are required before sign-in, catalog data, or admin operations can work.

## Cloudflare Workers setup

The repository includes the OpenNext adapter and Wrangler configuration. Before deploying:

1. Sign in to Cloudflare with Wrangler (`npx wrangler login`).
2. Configure the required runtime secrets in the Worker environment: `SUPABASE_SECRET_KEY`, `DISCORD_ADMIN_USER_ID`, and `DISCORD_TICKET_URL`.
3. Configure `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` as build-time public variables so Next.js can include them in the browser bundle.
4. Preview with `npm run preview`; deploy only after the preview and auth flow have been tested.

No R2 bucket is configured, so the initial setup avoids adding an extra paid resource. The storefront uses request-time data and private Supabase Storage for rank icons.

## Supabase setup

1. Create a dedicated Supabase project for Flower Shop. Do not reuse the unrelated Lk Up project.
2. Apply `supabase/schema.sql` in the new project's SQL Editor.
3. Enable Discord under Authentication → Sign In / Providers.
4. Add the Discord application's Client ID and Client Secret in Supabase. Supabase displays the provider callback URL; add that exact URL to the Discord application's OAuth2 redirect list.
5. Add the website's `/auth/callback` URL to Supabase's redirect URL allowlist.
6. Copy the project URL and publishable key into `.env.local`.
7. Add the server-only Supabase secret key and the owner's Discord numeric user ID to the server environment. Never expose either in client-side code.
8. Set `DISCORD_TICKET_URL` to the Flower ticket destination and `NEXT_PUBLIC_DISCORD_INVITE_URL` to the server invite when they are available.

## Security model

- Every storefront route requires a valid Supabase session established through Discord OAuth.
- Catalog reads are restricted to authenticated users by RLS.
- Database writes and Storage uploads are server-side only.
- Admin routes must verify the authenticated Discord identity against `DISCORD_ADMIN_USER_ID` on the server. Hiding admin controls in the browser is not authorization.
- Never commit `.env.local`, OAuth secrets, service-role keys, or other credentials.

## Catalog model

Categories and ranks have explicit `sort_order` fields so the admin dashboard can provide manual ordering. Rank perks are stored as JSON arrays. No sample categories, ranks, icons, prices, or currency have been invented.

## Scripts

- `npm run dev` — local development
- `npm run typecheck` — TypeScript validation
- `npm run lint` — ESLint
- `npm run build` — Next.js production build
- `npm run cf-build` — Cloudflare/OpenNext production build
- `npm run preview` — preview the Worker locally
- `npm run deploy` — deploy to Cloudflare Workers (requires Cloudflare login)

## Current setup boundary

The repository contains the storefront UI and database schema blueprint. Live Supabase connectivity and Discord OAuth require a dedicated project plus its provider configuration and environment values. The Cloudflare Worker configuration is checked in. A live deployment still requires Cloudflare account authorization and the required environment secrets.
