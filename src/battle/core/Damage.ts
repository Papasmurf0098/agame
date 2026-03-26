import type { CombatantState } from './BattleState';

export function calculateDamage(attacker: CombatantState, defender: CombatantState, power: number): number {
  const raw = attacker.attack + power - defender.defense;
  return Math.max(1, Math.floor(raw));
}
