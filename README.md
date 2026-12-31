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
npm ci
cp .env.example .env.local
npm run dev
```

The Supabase environment values and Discord provider setup are required before sign-in, catalog data, or admin operations can work.

## Supabase project status

A dedicated Supabase project named `flower-shop` has been created on the free quoted monthly tier in `ap-southeast-1`. The initial schema in `supabase/schema.sql` has been applied and verified.

Remaining Supabase/Auth setup:
1. Enable Discord under Authentication → Sign In / Providers.
2. Add the Discord application's Client ID and Client Secret in Supabase. Supabase displays the provider callback URL; add that exact URL to the Discord application's OAuth2 redirect list.
3. Add the deployed website's `/auth/callback` URL to Supabase's redirect URL allowlist.
4. Configure the project URL and publishable key as public build-time variables.
5. Configure the server-only Supabase secret key, the owner's Discord numeric user ID, the Flower ticket URL, and a Discord bot token (`DISCORD_BOT_TOKEN`, keeps profiles current) as server-side secrets. Never expose the secret key or admin ID in client-side code.

Do not reuse the unrelated Lk Up project.

## Cloudflare Workers setup

The repository includes the OpenNext adapter and Wrangler configuration. Before deploying:
1. Sign in to Cloudflare with Wrangler (`npx wrangler login`).
2. Configure `SUPABASE_SECRET_KEY`, `DISCORD_ADMIN_USER_ID`, and `DISCORD_TICKET_URL` as Worker secrets.
3. Configure `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` as build-time public variables.
4. Preview with `npm run preview`; deploy only after the preview and auth flow have been tested.

No R2 bucket is configured, avoiding an extra paid resource. The storefront uses private Supabase Storage for rank icons.

## Security model

- Every storefront route requires a valid Supabase session established through Discord OAuth.
- Catalog reads are restricted to authenticated users by RLS.
- Database writes and Storage uploads are server-side only.
- Admin routes verify the authenticated Discord identity on the server: the owner (`DISCORD_ADMIN_USER_ID`) or an ID in `public.admins`. Only the owner can change that list. Hiding admin controls in the browser is not authorization.
- Never commit `.env.local`, OAuth secrets, service-role keys, or other credentials.

## Catalog model

Categories and ranks have explicit `sort_order` fields for manual ordering. Rank perks are stored as JSON arrays. No sample categories, ranks, icons, prices, or currency have been invented.

## Scripts

- `npm run dev` — local development
- `npm run typecheck` — TypeScript validation
- `npm run lint` — ESLint
- `npm run build` — Next.js production build
- `npm run cf-build` — Cloudflare/OpenNext production build
- `npm run preview` — preview the Worker locally
- `npm run deploy` — deploy to Cloudflare Workers (requires Cloudflare login)

## Deployment boundary

The application and database schema are prepared, but live sign-in and deployment still require Discord OAuth credentials, the owner's Discord user ID, the Flower ticket destination, and Cloudflare account authorization/secrets.
