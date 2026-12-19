/** How the brake handle on the train. */
export const MasconBrakeType = {
  /** Discrete, self-lapping stepped brake notches (段階ブレーキ). */
  Notched: "Notched",
  /** Continuous brake with a lap position for holding pressure (直通ブレーキ, ラップ可能). Implies `Continuous` (it is non-notched). */
  LapCapable: "LapCapable",
  /** Continuous (non-notched) brake handle with no lap position. See `LapCapable` for the continuous-with-lap variant. */
  Continuous: "Continuous",
} as const satisfies Record<string, string>;

export type MasconBrakeType = (typeof MasconBrakeType)[keyof typeof MasconBrakeType];
