export type AutoStartMicInput = {
  autoListen: boolean;
  tourOpen: boolean;
  onPhone: boolean;
  alreadyAttempted: boolean;
  micActive: boolean;
};

/**
 * Decide whether the HUD should automatically open the microphone on mount or
 * when returning from the onboarding tour. Uses `alreadyAttempted` so a manual
 * mute/stop by the user is respected for the rest of the session.
 */
export function shouldAutoStartMic({
  autoListen,
  tourOpen,
  onPhone,
  alreadyAttempted,
  micActive,
}: AutoStartMicInput): boolean {
  if (!autoListen) return false;
  if (tourOpen || onPhone || alreadyAttempted || micActive) return false;
  return true;
}

/**
 * Standby hint shown in the empty transcript area so users know how to talk
 * via direct "Ultron" wake word, Hold Space push-to-talk, or typing.
 */
export function transcriptStandbyHint(
  autoListen: boolean,
  wakeWord: boolean,
  holdToTalk = true,
): string {
  if (autoListen) {
    if (wakeWord) {
      return holdToTalk
        ? 'Say “Ultron” anytime and he will listen — or hold Space to speak, or type below.'
        : 'Say “Ultron” anytime and he will listen — or type below.';
    }
    return holdToTalk
      ? 'Hands-free is on — speak anytime, hold Space, or type below.'
      : 'Hands-free is on — speak anytime, or type below.';
  }
  return holdToTalk
    ? 'Hold Space to speak, tap the core, or enable Hands-free. You can also type below.'
    : 'Tap the core or enable Hands-free to speak. You can also type below.';
}
