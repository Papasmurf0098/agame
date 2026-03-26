import { describe, expect, it } from 'vitest';
import type { MapRuntime } from '../src/world/MapRuntime';
import { tryMove } from '../src/world/MovementController';

const runtime: MapRuntime = {
  canMoveTo(x, y) {
    return !(x === 2 && y === 1);
  },
  getWarpAt() {
    return null;
  },
  getEncounterZoneAt() {
    return null;
  },
  getTriggersAt() {
    return [];
  }
};

describe('movement', () => {
  it('does not move into blocked tile', () => {
    const moved = tryMove(
      runtime,
      {
        position: { x: 1, y: 1 },
        facing: 'right'
      },
      'right'
    );

    expect(moved.position).toEqual({ x: 1, y: 1 });
    expect(moved.facing).toBe('right');
  });
});
