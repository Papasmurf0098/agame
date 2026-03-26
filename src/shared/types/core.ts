export type Facing = 'up' | 'down' | 'left' | 'right';

export interface Position {
  readonly x: number;
  readonly y: number;
}

export interface RngService {
  next(): number;
  nextInt(maxExclusive: number): number;
}
