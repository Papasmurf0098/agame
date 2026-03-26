# AGENTS.md

## Mission

Build **POKEMON BORICUA** as a clean-room, original monster-RPG with a strong handheld-era feel, while avoiding any copying of Pokémon IP, code, assets, dialogue, maps, names, or proprietary content.

The immediate goal is **Phase 1**: a playable vertical slice that proves the architecture, state transitions, and persistence model work end to end.

## Read before coding

Before making material code changes, read these files in this order:

1. `AGENTS.md`
2. `PHASE1_BLUEPRINT.md`
3. `docs/PLANS.md`
4. `docs/GAME_SPEC.md`
5. `docs/ARCHITECTURE.md`
6. `docs/LEGAL_GUARDRAILS.md`
7. `docs/REFERENCES.md`
8. `docs/DATA_SCHEMA.md`
9. `docs/PHASE1_STATUS.md`

If there is a conflict, priority order is:
1. `AGENTS.md`
2. `PHASE1_BLUEPRINT.md`
3. `docs/PLANS.md`
4. `docs/GAME_SPEC.md`
5. `docs/DATA_SCHEMA.md`
6. other docs

## Non-negotiable rules

### 1) Clean-room only
Do not copy or closely imitate:
- Pokémon names, species, trainers, rivals, regions, towns, routes, items, or move lists
- copyrighted sprites, tiles, UI layouts, dialogue, music, sound effects, or fonts
- disassembly code or line-by-line logic translations
- canonical map layouts reconstructed from official games

References may be used only for:
- architecture concepts
- pacing
- system boundaries
- map/event structure ideas
- battle phase structure
- tooling and workflow patterns

### 2) Data-driven design
- Content belongs in JSON or other typed data assets.
- Engine code must not hardcode creatures, moves, trainers, encounters, dialogue, or map metadata.
- Cross-file links must use stable IDs.

### 3) Deterministic core logic
- Battle logic must run without Phaser.
- RNG must be injectable or seedable for tests.
- Save/load must be versioned.
- Event progression must be explicit and flag-based.

### 4) Vertical slice first
Deliver one complete gameplay path before expanding breadth.

Primary required path:
`boot -> title screen -> new game/load game -> outdoor map -> interior map -> NPC interaction -> dialogue box -> patch of grass -> wild encounter -> one trainer battle -> save/load`

### 5) Verify as you go
After each milestone:
- run the smallest relevant tests
- run lint/build when appropriate
- record what changed in `docs/PHASE1_STATUS.md`
- update `docs/PLANS.md` if sequence or scope changes

## Default stack

Unless the repository already establishes a different stack that is clearly better, use:
- **TypeScript**
- **Phaser 3**
- **Tiled JSON**
- **Node-based tooling**
- **Vitest**
- **ESLint + Prettier**
- **Zod** or equivalent runtime schema validation

## Canonical repository layout

```text
/
├─ AGENTS.md
├─ PHASE1_BLUEPRINT.md
├─ README.md
├─ docs/
│  ├─ PLANS.md
│  ├─ GAME_SPEC.md
│  ├─ ARCHITECTURE.md
│  ├─ PHASE1_STATUS.md
│  ├─ LEGAL_GUARDRAILS.md
│  ├─ REFERENCES.md
│  └─ DATA_SCHEMA.md
├─ public/
│  ├─ maps/
│  ├─ tilesets/
│  ├─ sprites/
│  └─ audio/
├─ src/
│  ├─ engine/
│  ├─ world/
│  ├─ events/
│  │  └─ commands/
│  ├─ battle/
│  │  ├─ core/
│  │  ├─ ui/
│  │  └─ adapters/
│  ├─ ui/
│  ├─ save/
│  ├─ data/
│  │  ├─ content/
│  │  ├─ schemas/
│  │  └─ loaders/
│  └─ shared/
│     ├─ types/
│     └─ utils/
└─ tests/
```

## Ownership by module

### `src/engine/`
Owns:
- bootstrap
- scene registration/routing
- input abstraction
- RNG service
- asset loading hooks
- debug helpers

Must not own:
- battle rules
- dialogue content
- quest logic
- map content

### `src/world/`
Owns:
- map loading
- grid movement
- collision
- warp detection
- encounter zone detection
- NPC placement and blocking

### `src/events/`
Owns:
- event flags
- script execution
- interaction triggers
- trainer activation
- conditional branching
- event command handlers

### `src/battle/`
Owns:
- deterministic battle state
- turn sequencing
- action resolution
- damage/accuracy
- battle outcomes
- adapters to and from save/party data
- Phaser battle UI wrapper, but not battle rules

### `src/ui/`
Owns:
- title menu
- dialogue box
- prompts
- menu stack
- battle HUD widgets

### `src/save/`
Owns:
- save schema
- serialization/deserialization
- versioning
- migration hooks
- save manager

### `src/data/`
Owns:
- content definitions
- validation
- content loading

## Coding standards

- Prefer explicit names over compressed names.
- Prefer pure functions in battle, save, and validation code.
- Prefer discriminated unions for state transitions and event commands.
- Avoid hidden mutable shared state.
- Keep scene code thin and orchestration-focused.
- Use dedicated config/constants modules rather than magic values.
- Do not mix loading, validation, and rendering in one file.

## Battle rules

- Battle logic must be testable without Phaser.
- Every turn should have explicit phases and traceable state changes.
- A seeded RNG must make damage/accuracy tests repeatable.

Suggested phases:
1. init
2. intro
3. player choice
4. opponent choice
5. order resolution
6. action execution
7. faint checks
8. end-of-turn effects
9. result resolution

## Event rules

- Use data-defined triggers, not scene-specific conditionals, wherever practical.
- Support at minimum these commands:
  - `showText`
  - `setFlag`
  - `clearFlag`
  - `ifFlag`
  - `startTrainerBattle`
  - `startWildBattle`
  - `warp`
  - `facePlayer`

## Save rules

- Save files must include a version number.
- Scene code must never write arbitrary save blobs directly.
- Save/load must preserve map, position, flags, party, and defeated trainer state.

## Verification commands

Use and maintain these commands when the project is scaffolded:

```bash
npm install
npm run lint
npm run test
npm run build
```

If something cannot run yet, state the blocker clearly and record the next required setup step.

## Reporting format for Codex

For each milestone-sized task, report:
1. what changed
2. why it changed
3. files added or edited
4. verification run
5. remaining gaps / next step
