import type { RngService } from '../shared/types/core';
import type { EncounterZone } from './MapRuntime';

export function shouldTriggerEncounter(
  zone: EncounterZone | null,
  rng: RngService,
  chance = 0.12
): boolean {
  if (!zone) {
    return false;
  }

  return rng.next() < chance;
}
