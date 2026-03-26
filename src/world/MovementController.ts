import type { Facing, Position } from '../shared/types/core';
import type { MapRuntime } from './MapRuntime';

export interface MovementState {
  readonly position: Position;
  readonly facing: Facing;
}

export function tryMove(
  runtime: MapRuntime,
  state: MovementState,
  facing: Facing
): MovementState {
  const offsets: Record<Facing, Position> = {
    up: { x: 0, y: -1 },
    down: { x: 0, y: 1 },
    left: { x: -1, y: 0 },
    right: { x: 1, y: 0 }
  };

  const nextX = state.position.x + offsets[facing].x;
  const nextY = state.position.y + offsets[facing].y;

  if (!runtime.canMoveTo(nextX, nextY)) {
    return { ...state, facing };
  }

  return {
    facing,
    position: { x: nextX, y: nextY }
  };
}
