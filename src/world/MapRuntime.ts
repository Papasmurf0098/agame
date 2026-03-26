export interface WarpDef {
  readonly fromX: number;
  readonly fromY: number;
  readonly toMapId: string;
  readonly toX: number;
  readonly toY: number;
}

export interface EncounterZone {
  readonly id: string;
  readonly mapId: string;
  readonly x: number;
  readonly y: number;
}

export interface TriggerDef {
  readonly id: string;
  readonly x: number;
  readonly y: number;
  readonly scriptId: string;
}

export interface MapRuntime {
  canMoveTo(x: number, y: number): boolean;
  getWarpAt(x: number, y: number): WarpDef | null;
  getEncounterZoneAt(x: number, y: number): EncounterZone | null;
  getTriggersAt(x: number, y: number): TriggerDef[];
}
