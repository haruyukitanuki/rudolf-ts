import type { EBDeadmanMethod } from "../enums/eb-deadman-method.js";
import { Reverser } from "../enums/reverser.js";

/** ATO state. */
export interface AtoState {
  /** True when ATO is engaged and currently driving. */
  active: boolean;
  /** The notch ATO is currently commanding. Null when ATO is not asserting a value. */
  notch: number | null;
}

/** Train Automatic Stop Controller state. */
export interface TascState {
  active: boolean;
  /** The brake notch TASC is currently commanding. Null when not asserting. */
  notch: number | null;
  /** True during the final low-speed alignment phase against the platform stop marker. */
  inching: boolean;
}

/** Driver-input state. */
export interface Controllers {
  powerNotch: number;
  brakeNotch: number;
  reverser: Reverser;
  /** Auto Train Operation state. Null when the vehicle has no ATO. */
  ato: AtoState | null;
  /** Train Automatic Stop Controller state. Null when the vehicle has no TASC. */
  tasc: TascState | null;
  /** Which deadman/EB channel is currently engaged. Null when nothing is engaged or the sim doesn't model deadman. */
  deadman: EBDeadmanMethod | null;
}

export const emptyControllers = (): Controllers => ({
  powerNotch: 0,
  brakeNotch: 0,
  reverser: Reverser.Neutral,
  ato: null,
  tasc: null,
  deadman: null,
});
