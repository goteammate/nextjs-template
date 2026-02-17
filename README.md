# Next.js Template

A production-ready Next.js 16 starter with shadcn/studio, four dashboard layouts, Cursor skills, and Railway deployment.

## Quick Start

```bash
# Create from template
gh repo create my-project --template goteammate/nextjs-template --private
git clone https://github.com/your-org/my-project.git
cd my-project

# Install dependencies
npm install

# Start dev server
npm run dev
```

Open in Cursor — the `/project-setup` skill triggers automatically to configure your project.

## What's Included

- **Next.js 16** with App Router and `proxy.ts` route protection
- **TypeScript** + **Tailwind CSS v4**
- **shadcn/studio** component library (21 components pre-installed)
- **4 Dashboard Layouts**: SaaS Admin, Analytics, E-commerce, Minimal Shell
- **Auth stubs**: Login and signup pages ready for integration
- **Railway deployment**: `railway.toml` configured for one-click deploy
- **Cursor Skills**: `project-setup` and `feature-build` bundled
- **Git hooks**: Conventional commits + secret detection via lefthook

## Dashboard Layouts

During project setup, choose from:

| Layout | Best For |
|--------|----------|
| SaaS Admin | User management, billing, activity tracking |
| Analytics | Charts, metrics, data tables, exports |
| E-commerce | Products, orders, customers, inventory |
| Minimal Shell | Clean slate with just auth + sidebar |

## Project Structure

```
src/
  app/
    (auth)/         Login, signup pages
    (dashboard)/    Protected dashboard pages
  components/
    ui/             shadcn/studio base components
    dashboard/      Dashboard layout variants
  providers/        React context providers
  hooks/            Custom React hooks
  lib/              Utility functions
proxy.ts            Next.js 16 route protection
railway.toml        Railway deployment config
```

## Cursor Skills

| Skill | Purpose |
|-------|---------|
| `project-setup` | Interactive onboarding — configures project.mdc, selects dashboard |
| `feature-build` | Complete feature lifecycle — task → design → build → test → commit |

Import more skills: Cursor Settings → Rules → Remote Rule → `https://github.com/aussiegingersnap/cursor-skills`

## Environment Variables

Copy `.env.example` to `.env.local` and configure:

```bash
cp .env.example .env.local
```

Or use 1Password:

```bash
op inject -i .env.op -o .env.local
```

## Deploy to Railway

```bash
railway login
railway link
railway up
```

Or connect your GitHub repo in Railway for auto-deploy on push.

## License

MIT
