/** Which deadman/EB channel a `SetDeadman` command targets. */
export const EBDeadmanMethod = {
  /** Hand-operated deadman. */
  Hand: "Hand",
  /** Foot-operated deadman. */
  Foot: "Foot",
  /** EB timer (usually on modern EMUs with single handle mascon). */
  EB: "EB",
} as const satisfies Record<string, string>;

export type EBDeadmanMethod = (typeof EBDeadmanMethod)[keyof typeof EBDeadmanMethod];
