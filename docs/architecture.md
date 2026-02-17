# Architecture

## Tech Stack

- **Framework**: Next.js 16 (App Router, `proxy.ts`)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4 + shadcn/studio
- **Components**: shadcn/ui via shadcn/studio
- **Deployment**: Railway

## Project Structure

```
src/
  app/
    layout.tsx              # Root layout with providers
    page.tsx                # Landing/redirect
    (auth)/                 # Auth route group
      login/page.tsx
      signup/page.tsx
    (dashboard)/            # Dashboard route group
      layout.tsx            # Dashboard shell (sidebar + header)
      page.tsx              # Dashboard home
      settings/page.tsx
  components/
    ui/                     # shadcn/studio base components
    dashboard/              # Dashboard layout variants
  lib/
    utils.ts
  hooks/
  providers/
proxy.ts                    # Next.js 16 route protection
```

## Patterns

### Server vs Client Components

- Default to Server Components for data fetching
- Add `'use client'` only when needed (state, events, browser APIs)
- Pass server data as props to client components

### Route Groups

- `(auth)` — Login/signup pages, no dashboard layout
- `(dashboard)` — Protected pages with sidebar + header

### Data Fetching

- Server Components fetch data directly
- Client Components use API hooks
- Cache with `next: { revalidate: N }` or tags

## Decisions

| Decision | Choice | Rationale |
|----------|--------|-----------|
| Router | App Router | Server components, layouts, streaming |
| Styling | Tailwind v4 + shadcn | Utility-first, component library |
| Deployment | Railway | Simple, fast, auto-deploy from GitHub |
