/**
 * Signal aspect index, serialized as its underlying int. Proceed-ordered (more permissive = higher
 * number). `8+` is sim/vehicle-specific (see `SimulatorProfile.vocabularies.signalPhase`).
 */
export const SignalPhase = {
  /** Signal is non-functional or disabled. */
  Disabled: 0,
  /** Stop (停止). */
  R: 1,
  /** Restricted speed (警戒). */
  YY: 2,
  /** Caution (注意). */
  Y: 3,
  /** Reduced speed (減速). */
  YG: 4,
  /** Limited speed (抑速). */
  YGF: 5,
  /** Proceed (進行). */
  G: 6,
  /** High-speed Proceed (高速進行). */
  GG: 7,
} as const satisfies Record<string, number>;

export type SignalPhase = (typeof SignalPhase)[keyof typeof SignalPhase];
