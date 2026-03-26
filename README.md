# POKEMON BORICUA

Clean-room, original monster-RPG repo for a **Phase 1 vertical slice** with Taino-inspired influences.

## Stack
- TypeScript
- Phaser 3
- Vite
- Vitest
- ESLint + Prettier
- Zod

## Quickstart
```bash
npm config set registry=https://registry.npmjs.org/
npm install
npm run dev
```

## Validation
```bash
npm run lint
npm run test
npm run build
```

## Cloudflare Pages (Static)
1. Push this repository to GitHub.
2. In Cloudflare Dashboard, create a new **Pages** project and connect the GitHub repo.
3. Build settings:
   - Build command: `npm run build`
   - Build output directory: `dist`
4. Deploy. Vite base is configured for static hosting.

## Read order
1. `AGENTS.md`
2. `PHASE1_BLUEPRINT.md`
3. `docs/PLANS.md`
4. `docs/GAME_SPEC.md`
5. `docs/ARCHITECTURE.md`
6. `docs/LEGAL_GUARDRAILS.md`
7. `docs/REFERENCES.md`
8. `docs/DATA_SCHEMA.md`
9. `docs/PHASE1_STATUS.md`
