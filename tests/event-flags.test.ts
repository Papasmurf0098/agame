import { describe, expect, it } from 'vitest';
import { EventFlags } from '../src/events/EventFlags';
import { executeScript } from '../src/events/ScriptInterpreter';

describe('event flags and scripts', () => {
  it('branches based on flag state', () => {
    const flags = new EventFlags();
    const dialogue = executeScript(
      [
        { type: 'setFlag', flagId: 'trainer-defeated' },
        {
          type: 'ifFlag',
          flagId: 'trainer-defeated',
          whenTrue: [{ type: 'showText', dialogueId: 'already-won' }],
          whenFalse: [{ type: 'showText', dialogueId: 'first-time' }]
        }
      ],
      flags
    );

    expect(flags.isSet('trainer-defeated')).toBe(true);
    expect(dialogue).toEqual(['already-won']);
  });
});
