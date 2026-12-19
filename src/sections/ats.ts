import type { AtsRichStateType } from "../enums/ats-rich-state-type.js";

/** Describes a single machine-readable ATS event. */
export interface AtsRichState {
  /** Raw free-form string from the sim (e.g. `"P_APPROACH"`, `"EB"`). */
  code: string;
  /** Human-readable display label (e.g. `"P接近"`). */
  name: string;
  /** 0 = info, 1 = warning, 2 = critical. Values above 2 are sim/vehicle-specific custom severities. */
  severity: number;
  /** Machine-readable event category for the state. */
  type: AtsRichStateType;
}

/** ATS/ATC state. */
export interface Ats {
  /** Free-form class identifier when the sim natively exposes one. Null otherwise. */
  class: string | null;
  /** Current ATS speed limit in km/h. `-1` = free, `null` = blank display, any other number = the asserted cap. */
  speed: number | null;
  /** Free-form rich-state string (e.g. `"P接近"`, `"B動作"`, `"EB"`). Null when not asserted. */
  state: string | null;
  /** Structured rich-state alternative to `state`. Empty array when the `ats.richState` capability is absent/false. */
  richState: AtsRichState[];
}

export const emptyAts = (): Ats => ({
  class: null,
  speed: null,
  state: null,
  richState: [],
});
