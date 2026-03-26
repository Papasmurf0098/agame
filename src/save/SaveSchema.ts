import { z } from 'zod';

export const saveFileSchema = z.object({
  version: z.literal(1),
  player: z.object({
    name: z.string(),
    mapId: z.string(),
    x: z.number().int(),
    y: z.number().int(),
    facing: z.enum(['up', 'down', 'left', 'right'])
  }),
  party: z.array(
    z.object({
      speciesId: z.string(),
      level: z.number().int().positive(),
      hp: z.number().int().nonnegative(),
      moves: z.array(z.string())
    })
  ),
  flags: z.record(z.string(), z.boolean()),
  defeatedTrainers: z.array(z.string())
});

export type SaveFileV1 = z.infer<typeof saveFileSchema>;
