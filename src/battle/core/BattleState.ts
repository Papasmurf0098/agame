export interface CombatantState {
  readonly id: string;
  readonly hp: number;
  readonly attack: number;
  readonly defense: number;
  readonly speed: number;
}

export interface BattleState {
  readonly phase:
    | 'init'
    | 'intro'
    | 'playerChoice'
    | 'opponentChoice'
    | 'orderResolution'
    | 'actionExecution'
    | 'faintChecks'
    | 'endOfTurnEffects'
    | 'resultResolution';
  readonly player: CombatantState;
  readonly opponent: CombatantState;
}
