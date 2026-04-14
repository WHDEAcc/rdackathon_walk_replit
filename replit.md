# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Artifacts

### HackAI Learning Platform (`artifacts/hackai-platform`)
- **Type**: react-vite, preview at `/`
- **Purpose**: AI Hackathon Learning Platform showcasing 2025–2026 winning projects
- **Theme**: Dark navy/slate with electric cyan + violet accents, Space Grotesk + Inter fonts
- **Features**: Project search/filter, 8 featured projects with images, category browsing, learning path, teams spotlight, upcoming events, newsletter CTA
- **Images**: `/public/images/` — hero-bg.png, project-medvision.png, project-climateos.png, project-linguaflow.png

### Canvas / Mockup Sandbox (`artifacts/mockup-sandbox`)
- **Type**: mockup-sandbox, preview at `/__mockup`
- **Purpose**: UI design canvas for prototyping components before graduating to a real artifact

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
