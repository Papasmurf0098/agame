import { calculateDamage } from './Damage';
import type { BattleState } from './BattleState';

export function resolveBasicAttack(state: BattleState, movePower: number): BattleState {
  const damage = calculateDamage(state.player, state.opponent, movePower);
  return {
    ...state,
    phase: 'faintChecks',
    opponent: {
      ...state.opponent,
      hp: Math.max(0, state.opponent.hp - damage)
    }
  };
}
