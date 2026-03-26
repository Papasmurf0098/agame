# Architecture

## Module Boundaries
- `engine/`: bootstrap, scene routing, input service, RNG.
- `world/`: movement/collision/warps/encounter zones.
- `events/`: script commands + event flags.
- `battle/`: deterministic battle state/resolution.
- `ui/`: menus, dialogue, prompts, HUD wrappers.
- `save/`: schema, versioning, persistence service.
- `data/`: typed content and validation/loaders.

## Guiding Rules
- No hard-coded gameplay content in engine.
- Stable IDs for data cross-references.
- Battle logic testable without Phaser.
