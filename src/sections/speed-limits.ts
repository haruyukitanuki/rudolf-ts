import type { SpeedLimitType } from "../enums/speed-limit-type.js";

/** The next speed-limit change ahead of the train. */
export interface SpeedLimitNext {
  /** Next speed limit in km/h. `-1` means no posted limit (an unlimited section). */
  limit: number;
  /** Next speed limit section in meters. */
  distance: number;
  type: SpeedLimitType | null;
}

/** Currently enforced speed limit plus the upcoming change points. */
export interface SpeedLimits {
  /** Current speed limit in km/h. `-1` means no posted limit (an unlimited section). */
  current: number;
  /** Origin of the current limit (posted, signal-imposed, or restriction). Null when unknown. */
  currentType: SpeedLimitType | null;
  /**
   * Upcoming speed-limit changes ordered nearest-first, so `next[0]` is the closest change.
   * One entry per known change, matching the `speedLimits.next` capability. `null` when no
   * upcoming change is known.
   */
  next: SpeedLimitNext[] | null;
}

export const emptySpeedLimits = (): SpeedLimits => ({
  current: 0,
  currentType: null,
  next: null,
});
