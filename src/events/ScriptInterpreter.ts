import { EventFlags } from './EventFlags';

export type EventCommand =
  | { readonly type: 'showText'; readonly dialogueId: string }
  | { readonly type: 'setFlag'; readonly flagId: string }
  | { readonly type: 'clearFlag'; readonly flagId: string }
  | {
      readonly type: 'ifFlag';
      readonly flagId: string;
      readonly whenTrue: readonly EventCommand[];
      readonly whenFalse: readonly EventCommand[];
    };

export function executeScript(commands: readonly EventCommand[], flags: EventFlags): string[] {
  const dialogueQueue: string[] = [];

  const run = (command: EventCommand): void => {
    switch (command.type) {
      case 'showText':
        dialogueQueue.push(command.dialogueId);
        return;
      case 'setFlag':
        flags.setFlag(command.flagId, true);
        return;
      case 'clearFlag':
        flags.clearFlag(command.flagId);
        return;
      case 'ifFlag': {
        const branch = flags.isSet(command.flagId) ? command.whenTrue : command.whenFalse;
        branch.forEach(run);
      }
    }
  };

  commands.forEach(run);
  return dialogueQueue;
}
