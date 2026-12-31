import { describe, expect, it } from 'vitest';

import { shouldAutoStartMic, transcriptStandbyHint } from './handsFree';

describe('shouldAutoStartMic', () => {
  const ready = {
    autoListen: true,
    tourOpen: false,
    onPhone: false,
    alreadyAttempted: false,
    micActive: false,
  };

  it('starts the mic when hands-free is enabled and nothing blocks it', () => {
    expect(shouldAutoStartMic(ready)).toBe(true);
  });

  it('stays off when hands-free is disabled', () => {
    expect(shouldAutoStartMic({ ...ready, autoListen: false })).toBe(false);
  });

  it('waits until the onboarding tour is closed', () => {
    expect(shouldAutoStartMic({ ...ready, tourOpen: true })).toBe(false);
  });

  it('does not auto-start on mobile phone view', () => {
    expect(shouldAutoStartMic({ ...ready, onPhone: true })).toBe(false);
  });

  it('does not re-start after the user already stopped it this session', () => {
    expect(shouldAutoStartMic({ ...ready, alreadyAttempted: true })).toBe(false);
  });

  it('skips when the microphone is already active', () => {
    expect(shouldAutoStartMic({ ...ready, micActive: true })).toBe(false);
  });
});

describe('transcriptStandbyHint', () => {
  it('explains Hold Space and Hands-free when hands-free is off and holdToTalk is on', () => {
    const hint = transcriptStandbyHint(false, false, true);
    expect(hint).toContain('Hold Space');
    expect(hint).toContain('Hands-free');
  });

  it('omits Space hint when holdToTalk is disabled in settings', () => {
    const hint = transcriptStandbyHint(false, false, false);
    expect(hint).not.toContain('Space');
    expect(hint).toContain('Tap the core');
  });

  it('tells the user they can speak anytime when hands-free is on without wake word', () => {
    const hint = transcriptStandbyHint(true, false, true);
    expect(hint).toContain('Hands-free is on');
    expect(hint).toContain('hold Space');
  });

  it('reminds the user to say Ultron when wake word is also enabled', () => {
    const hint = transcriptStandbyHint(true, true, true);
    expect(hint).toContain('Ultron');
    expect(hint).toContain('hold Space');
    expect(transcriptStandbyHint(true, true, false)).not.toContain('Space');
  });
});
