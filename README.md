# Rythamo Monorepo

Welcome to the **Rythamo** monorepo—a polyglot, edge-first architecture containing all application modules, utilities, and infrastructure.

## Project Structure

```
rythamo-monorepo/
├── apps/
│   └── rythamo-day/          # Next.js Landing Page (app.rythamo.qzz.io)
├── packages/
│   └── tsconfig/             # Shared TypeScript configurations
├── pnpm-workspace.yaml       # pnpm workspace definition
└── package.json              # Monorepo root scripts & configuration
```

## Setup & Running

This monorepo uses **pnpm** as its primary package manager.

### Prerequisites
- Node.js >= 22.0.0
- pnpm >= 9.0.0

### Installation
Run the following from the root directory to install all dependencies across the workspace:
```bash
pnpm install
```

### Running Locally
To start the **Rythamo Day Landing Page** development server:
```bash
pnpm dev
```

### Building Projects
To build all applications inside the monorepo:
```bash
pnpm build
```

---

## Future Monorepo Road Map

- **Masked Email App (`mask.rythamo.qzz.io`):** Custom email router built with Flutter, Supabase ledger, and Cloudflare Workers.
- **Engineering Portfolio & DevLog (`me.rythamo.qzz.io`):** Interactive developer blog and portfolio using Next.js.
- **100-Day Challenge Tracker (`challenge.rythamo.qzz.io`):** Brutalist grid calendar tracking daily ships.
- **Live AI Agent Showcase (`agents.rythamo.qzz.io`):** Interactive sandbox testing real-time agent pipelines.
- **Universal Webhook Catcher (`hook.rythamo.qzz.io`):** Edge-based request inspector and API ledger.
- **Private Analytics Shortener (`go.rythamo.qzz.io`):** Custom link shortener leveraging Cloudflare D1.
