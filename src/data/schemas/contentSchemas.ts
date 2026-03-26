import { z } from 'zod';

export const speciesSchema = z.array(
  z.object({
    id: z.string(),
    name: z.string(),
    baseHp: z.number().int(),
    baseAttack: z.number().int(),
    baseDefense: z.number().int(),
    baseSpeed: z.number().int(),
    learnset: z.array(z.string())
  })
);

export const movesSchema = z.array(
  z.object({
    id: z.string(),
    name: z.string(),
    power: z.number().int(),
    accuracy: z.number().min(0).max(100),
    category: z.enum(['physical', 'special', 'status'])
  })
);
