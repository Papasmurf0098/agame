import { describe, expect, it } from 'vitest';
import { resolveBasicAttack } from '../src/battle/core/BattleEngine';

describe('resolveBasicAttack', () => {
  it('reduces opponent hp and advances phase', () => {
    const next = resolveBasicAttack(
      {
        phase: 'actionExecution',
        player: { id: 'a', hp: 20, attack: 10, defense: 8, speed: 8 },
        opponent: { id: 'b', hp: 18, attack: 9, defense: 7, speed: 7 }
      },
      5
    );

    expect(next.phase).toBe('faintChecks');
    expect(next.opponent.hp).toBe(10);
  });
});
