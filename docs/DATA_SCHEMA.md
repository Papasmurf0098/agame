# Data Schema (Phase 1)

## Required Content Files
- `species.json`
- `moves.json`
- `trainers.json`
- `encounters.json`
- `dialogue.json`
- `maps.json`

## Save Payload (V1)
- `version`
- `player { name, mapId, x, y, facing }`
- `party[] { speciesId, level, hp, moves[] }`
- `flags`
- `defeatedTrainers[]`
