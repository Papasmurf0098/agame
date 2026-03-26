import { describe, expect, it } from 'vitest';
import { saveFileSchema } from '../src/save/SaveSchema';

describe('save schema', () => {
  it('validates phase 1 save payload', () => {
    const result = saveFileSchema.safeParse({
      version: 1,
      player: {
        name: 'Nia',
        mapId: 'starter-outdoor',
        x: 4,
        y: 6,
        facing: 'down'
      },
      party: [
        {
          speciesId: 'coqui-scout',
          level: 5,
          hp: 21,
          moves: ['echo-peep']
        }
      ],
      flags: {
        intro_complete: true
      },
      defeatedTrainers: []
    });

    expect(result.success).toBe(true);
  });
});
