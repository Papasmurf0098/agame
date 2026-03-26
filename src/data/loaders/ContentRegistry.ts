import species from '../content/species.json';
import moves from '../content/moves.json';
import { movesSchema, speciesSchema } from '../schemas/contentSchemas';

export interface ContentRegistry {
  readonly species: ReturnType<typeof speciesSchema.parse>;
  readonly moves: ReturnType<typeof movesSchema.parse>;
}

export function loadContentRegistry(): ContentRegistry {
  return {
    species: speciesSchema.parse(species),
    moves: movesSchema.parse(moves)
  };
}
