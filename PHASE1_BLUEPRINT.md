# PHASE1_BLUEPRINT.md

## Purpose

Build a **Phase 1 vertical slice** for **POKEMON BORICUA**: a clean-room, original monster-RPG prototype that proves the core loop works.

This repository is intended for an agentic coding workflow. The expected loop is:
**plan -> edit code -> run tools -> observe results -> repair failures -> update docs/status -> repeat**

---

## Phase 1 goal

Ship a playable vertical slice with this path:

**boot -> title screen -> new game/load game -> outdoor map -> interior map -> NPC interaction -> dialogue box -> patch of grass -> wild encounter -> one trainer battle -> save/load**

The objective is **not content breadth**.  
The objective is proving the project architecture, game-state transitions, and persistence model.

---

## Non-negotiable rules

1. **Clean-room only**
   - Do not reuse copyrighted Pokémon code, assets, dialogue, maps, names, scripts, or text.
   - Build original systems inspired by classic monster-RPG structure.

2. **Data-driven design**
   - Game content must live in JSON or equivalent typed content files.
   - Engine logic must not hardcode species, items, encounters, NPC dialogue, or maps.

3. **Deterministic core logic**
   - Battle logic must be testable outside rendering.
   - Save/load must be versioned.
   - Event progression must be flag-based.

4. **Vertical slice first**
   - Prefer one complete implementation path over many partial systems.

---

## Assumed tech stack

Unless the repository already establishes something else, assume:

- **TypeScript**
- **Phaser 3** for rendering and scenes
- **Tiled JSON** for maps
- **Node-based tooling**
- **Vitest or Jest** for unit tests
- **ESLint + Prettier**

If the repo differs, adapt the structure while preserving the architectural boundaries below.

---

## Phase 1 playable scope

### Required player flow

- Launch the game
- See title screen with:
  - New Game
  - Continue
- Start a new game
- Spawn in a small outdoor map
- Move in 4 directions on a tile grid
- Respect collision
- Enter one interior building via warp
- Exit back outside via warp
- Talk to at least one NPC
- Trigger at least one dialogue sequence
- Walk in a defined encounter zone
- Trigger at least one wild battle
- Talk to one trainer and trigger one trainer battle
- Win/lose/exit battle and return to field correctly
- Save game
- Reload into the same meaningful state

### Nice-to-have, but not required

- Audio
- Inventory UI beyond minimal placeholder
- Party management UI beyond minimal debug view
- Advanced battle effects
- Shops
- Quest log
- Animation polish

---

## Out of scope for Phase 1

- Multiple towns/routes
- Complex story progression
- Creature capture
- Evolution
- Breeding
- Multiplayer
- Complex overworld cutscenes
- Full item economy
- Long-form trainer roster
- Storage/PC systems
- Full menu suite

Anything outside the playable path is secondary.

---

## Deliverables

Phase 1 is complete only if the repo contains all of the following:

### 1. Playable prototype
A runnable game with the full Phase 1 path.

### 2. Stable architecture
A clear subsystem split across:

- `engine/`
- `world/`
- `events/`
- `battle/`
- `ui/`
- `save/`
- `data/`

### 3. Seed content
Minimal original content files for:

- 2 maps
- 1 player spawn
- 1 indoor warp pair
- 1 NPC
- 1 trainer
- 1 encounter table
- 2-4 sample creatures
- 2-4 sample moves
- 2-3 dialogue entries

### 4. Test coverage
At minimum:

- battle damage/turn sequencing tests
- event flag tests
- save serialization round-trip tests
- movement/collision tests where practical

### 5. Documentation
- `README.md` updated with setup/run instructions
- `docs/PHASE1_STATUS.md` summarizing what works
- `docs/ARCHITECTURE.md` describing module boundaries

---

## Required architecture

### `src/engine/`
Responsibilities:
- game bootstrap
- scene registration and routing
- input abstraction
- RNG service
- asset loading hooks
- debug/dev helpers

Must not own:
- battle rules
- quest logic
- dialogue content
- map content

Suggested files:
- `Game.ts`
- `SceneRouter.ts`
- `InputManager.ts`
- `RNG.ts`
- `AssetRegistry.ts`

### `src/world/`
Responsibilities:
- map loading
- collision checks
- tile movement
- facing direction
- warp tiles
- trigger zones
- encounter zones
- NPC placement and blocking

Suggested files:
- `WorldScene.ts`
- `MapRuntime.ts`
- `Collision.ts`
- `MovementController.ts`
- `WarpSystem.ts`
- `EncounterSystem.ts`
- `NpcController.ts`

Minimum interfaces:

```ts
interface MapRuntime {
  canMoveTo(x: number, y: number): boolean;
  getWarpAt(x: number, y: number): WarpDef | null;
  getEncounterZoneAt(x: number, y: number): EncounterZone | null;
  getTriggersAt(x: number, y: number): TriggerDef[];
}
```

### `src/events/`
Responsibilities:
- flag reads/writes
- simple script execution
- NPC talk triggers
- trainer activation
- item/pickup style triggers
- conditional branches

Suggested files:
- `EventRunner.ts`
- `EventContext.ts`
- `EventFlags.ts`
- `ScriptInterpreter.ts`
- `commands/showText.ts`
- `commands/setFlag.ts`
- `commands/startBattle.ts`
- `commands/warp.ts`

Minimum script command set:
- `showText`
- `setFlag`
- `clearFlag`
- `ifFlag`
- `startTrainerBattle`
- `startWildBattle`
- `warp`
- `facePlayer`

### `src/battle/`
Responsibilities:
- battle setup
- turn order
- action resolution
- accuracy checks
- damage calculation
- status/effect hooks
- faint handling
- outcome reporting

Important rule:
The battle engine must run without Phaser.

Suggested files:
- `core/BattleEngine.ts`
- `core/BattleState.ts`
- `core/TurnOrder.ts`
- `core/Damage.ts`
- `core/Accuracy.ts`
- `ui/BattleScene.ts`
- `ui/BattleHud.ts`
- `adapters/PartyToBattle.ts`
- `adapters/BattleResults.ts`

Minimum supported battle actions:
- Attack
- optional placeholder for Pass / basic alternate action

### `src/ui/`
Responsibilities:
- dialogue box
- choice prompts
- menu stack
- battle HUD widgets
- title screen menu

Suggested files:
- `DialogueBox.ts`
- `ChoicePrompt.ts`
- `MenuStack.ts`
- `TitleMenu.ts`
- `PauseMenu.ts`

Required behavior:
- consistent confirm/cancel
- queued dialogue display
- no domain state hidden inside widgets

### `src/save/`
Responsibilities:
- save schema definition
- serialization/deserialization
- schema versioning
- save/load service
- migration path placeholder

Suggested files:
- `SaveSchema.ts`
- `SaveManager.ts`
- `SaveMigrations.ts`

Minimum save payload:

```ts
type SaveFileV1 = {
  version: 1;
  player: {
    name: string;
    mapId: string;
    x: number;
    y: number;
    facing: 'up' | 'down' | 'left' | 'right';
  };
  party: Array<{
    speciesId: string;
    level: number;
    hp: number;
    moves: string[];
  }>;
  flags: Record<string, boolean>;
  defeatedTrainers: string[];
};
```

### `src/data/`
Responsibilities:
- content definitions and validation

Required content files:
- `species.json`
- `moves.json`
- `trainers.json`
- `encounters.json`
- `dialogue.json`
- `maps.json`

Strong recommendation:
Add runtime validation or schema validation for all content loads.

---

## Suggested repository layout

```text
src/
  engine/
  world/
  events/
    commands/
  battle/
    core/
    ui/
    adapters/
  ui/
  save/
  data/
    content/
    schemas/
    loaders/
  shared/
    types/
    utils/
```

---

## Phase 1 implementation sequence

### Milestone 1 - repo scaffolding
Tasks:
- inspect existing repo structure
- standardize TypeScript config
- confirm lint/test/build scripts
- add directory skeleton
- add placeholder docs

Acceptance criteria:
- project installs cleanly
- lint runs
- tests run
- app boots to placeholder scene

### Milestone 2 - title screen and bootstrap
Tasks:
- implement boot scene
- implement title menu
- implement new game / continue selection
- wire save manager into title flow

Acceptance criteria:
- game launches to title screen
- Continue is disabled or handled when no save exists
- New Game enters overworld spawn
- Continue loads existing save

### Milestone 3 - overworld core
Tasks:
- load one outdoor Tiled map
- implement tile-grid movement
- implement collision
- implement camera follow
- implement warp tiles to interior map
- implement return warp

Acceptance criteria:
- player moves cleanly on grid
- cannot walk through blocking tiles/NPCs
- can enter and exit building

### Milestone 4 - dialogue and event system
Tasks:
- implement dialogue box
- implement interact button
- talk to NPC in facing direction
- add basic event flags
- add simple script interpreter

Acceptance criteria:
- NPC can display dialogue
- dialogue can branch on a flag
- trainer can change behavior after defeat

### Milestone 5 - encounter system
Tasks:
- define encounter zone layer/data
- track step count or step checks
- trigger random battle from grass/zone
- return to world on battle completion

Acceptance criteria:
- walking in encounter zone can start a wild battle
- walking outside encounter zone does not
- world scene restores correctly after battle

### Milestone 6 - battle vertical slice
Tasks:
- implement battle state model
- implement one-turn action selection
- implement simple damage calculation
- implement HP changes and fainting
- implement win/lose result handling
- implement trainer battle entry

Acceptance criteria:
- wild battle works end to end
- trainer battle works end to end
- battle logic covered by tests
- return path to field scene is stable

### Milestone 7 - save/load
Tasks:
- serialize player position, party, flags, defeated trainers
- add save trigger or pause option
- restore from title Continue flow

Acceptance criteria:
- save file round-trips
- defeated trainer stays defeated after reload
- player returns to correct map and position

### Milestone 8 - docs and cleanup
Tasks:
- update README
- document architecture
- document known limitations
- remove dead code and TODO clutter

Acceptance criteria:
- repo is understandable without oral context
- another engineer could continue from this point

---

## Minimum data contracts

```ts
interface SpeciesDef {
  id: string;
  name: string;
  baseHp: number;
  baseAttack: number;
  baseDefense: number;
  baseSpeed: number;
  learnset: string[];
}

interface MoveDef {
  id: string;
  name: string;
  power: number;
  accuracy: number;
  category: 'physical' | 'special' | 'status';
}

interface TrainerDef {
  id: string;
  name: string;
  party: Array<{
    speciesId: string;
    level: number;
    moves: string[];
  }>;
  rewardMoney: number;
  defeatedFlag: string;
}

interface EncounterEntry {
  speciesId: string;
  level: number;
  weight: number;
}

interface EncounterZone {
  id: string;
  mapId: string;
  entries: EncounterEntry[];
}
```

---

## Test plan

### Unit tests
Battle:
- faster unit acts first
- move accuracy can miss
- damage reduces HP but not below zero
- battle ends when all opposing units faint

Events:
- flags can be set/read
- trainer defeat sets defeated flag
- dialogue branch switches after flag is set

Save:
- serialize then deserialize preserves state
- version field is present
- defeated trainer persists

World:
- blocked tiles reject movement
- warp tiles return expected destination

### Manual smoke test
1. launch game
2. start new game
3. walk outdoors
4. enter building
5. talk to NPC
6. return outside
7. trigger wild battle
8. trigger trainer battle
9. save game
10. quit/reload/continue
