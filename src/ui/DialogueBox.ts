export class DialogueBox {
  private queue: string[] = [];

  public enqueue(textId: string): void {
    this.queue.push(textId);
  }

  public flush(): string[] {
    const snapshot = [...this.queue];
    this.queue = [];
    return snapshot;
  }
}
