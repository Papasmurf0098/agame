export class EventFlags {
  private readonly flags = new Map<string, boolean>();

  public setFlag(flagId: string, value: boolean): void {
    this.flags.set(flagId, value);
  }

  public clearFlag(flagId: string): void {
    this.flags.set(flagId, false);
  }

  public isSet(flagId: string): boolean {
    return this.flags.get(flagId) === true;
  }

  public toRecord(): Record<string, boolean> {
    return Object.fromEntries(this.flags.entries());
  }
}
