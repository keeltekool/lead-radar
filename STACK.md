# Lead Radar — STACK.md

> AI-powered lead generation — find and score local businesses for consulting outreach.
> Last updated: 2026-02-28

## Services & Env Vars (7 on Vercel)

| Service | Purpose | Env Var(s) |
|---------|---------|------------|
| Clerk | Auth (Google + email) | `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY` + 2 URL vars |
| Neon | PostgreSQL (saved_leads, lead_analyses) | `DATABASE_URL` |
| Anthropic | Claude Sonnet — review analysis + pitch generation (SSE) | `ANTHROPIC_API_KEY` |
| Google Cloud | Places API (search) + PageSpeed Insights (website scoring) | `GOOGLE_PLACES_API_KEY` |

Env vars stored in: Vercel (7 vars), `.env.local` (local dev)

## Brand

Midnight Teal — teal-950 #0F2B2E primary, teal-500 #14B8A6 accent. DM Sans + JetBrains Mono.

## Gotchas

| Issue | Fix |
|-------|-----|
| Turbopack font bug (DM Sans) | Always use `--webpack` flag: `next dev -p 3002 --webpack` |
| Google Places photo URLs expire | Proxy through `/api/photo` route, don't store URLs |
| PageSpeed API rate limits | Cache results in `lead_analyses` table |
| Score thresholds changed from 60/30 to 70/40 | Updated in scoring.ts, dashboard filters, and brand spec |

## Deployment

```bash
npx next dev -p 3002 --webpack    # local dev
npx vercel --prod                  # deploy to Vercel
npx drizzle-kit push               # push DB schema
```
