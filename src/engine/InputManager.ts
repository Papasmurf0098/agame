export interface InputSnapshot {
  readonly confirmPressed: boolean;
  readonly cancelPressed: boolean;
}

export class InputManager {
  public getSnapshot(): InputSnapshot {
    return {
      confirmPressed: false,
      cancelPressed: false
    };
  }
}
