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

### RDathon Walk — AI Hackathon Learning Platform (`artifacts/hackai-platform`)
- **Type**: react-vite, preview at `/`
- **Purpose**: Minimalist AI Hackathon Learning Platform with stunning p5.js interactive visuals
- **Theme**: Dark #080812 bg, cyan-400/violet accents, Space Grotesk (headings) + Inter (body) loaded via Google Fonts
- **Hero**: `TextFormation.tsx` — particles start scattered, spiral and converge into "AI Hackathon" text over 10 seconds using p5.js v2.2.3. Nav + below-fold content hidden until formation completes.
- **p5.js Components**: TextFormation (hero), InteractiveConstellations (projects bg), WaveMesh (section dividers), OrbitalRings (learn section), ParticleNetwork (CTA bg)
- **p5.js v2 Notes**: Instance mode via `new p5(sketch, container)`. Text pixel sampling uses native `document.createElement('canvas')` (not p5's createGraphics) for reliability. The screenshot tool refreshes the page on each capture, resetting animations.
- **Features**: Numbered project list with hover-reveal takeaways, scroll-triggered fade-in animations, 6 featured projects with detail modals, events grid, newsletter CTA
- **Project Detail Modals**: `ProjectDetailModal.tsx` — full-screen overlay with sections for Why It Won, Problem Solved, Architecture, Tech Stack (4 categories: Frontend/Backend/AI/Infra), 5 Key Takeaways, Hackathon Tips, Key Metrics. Opened by clicking project rows, closed via X/Escape/overlay click.
- **Project Data**: Each project has ~15 fields including tagline, whyItWon, problemSolved, architecture, stack (frontend/backend/ai/infra arrays), takeaways (5 items with title+detail), hackathonTips (5 items), metrics (4 items), teamSize, buildTime
- **GitHub Links**: MedVision→nnUNet, ClimateOS→earthengine-api, LinguaFlow→mediapipe, CodeMentor→tree-sitter, NeuralFarm→ultralytics, SafeRoute→neo4j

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
