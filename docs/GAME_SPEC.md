# Game Spec (Phase 1)

## Design Pillars
- Clean-room original world with Taino-inspired influences.
- Handheld-era pacing and readability.
- Data-driven content and deterministic core simulation.

## Required Loop
`boot -> title -> new/load -> world -> interior -> NPC dialogue -> grass -> wild battle -> trainer battle -> save/load`

## Phase 1 Boundaries
- Deliver one complete playable path, not broad content.
- Keep battle/state/event logic renderer-independent where possible.
