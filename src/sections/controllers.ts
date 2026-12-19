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
  /**
   * Power handle position. For notched handles, 0 = neutral and positive integers are P1, P2, ...
   * For unnotched handles (`powerNotches = 0`), it is an integer 0 to 100 giving the percentage
   * applied (0 released, 100 full application); negative values represent manual hold-brake
   * positions on trains that support them, defined by `holdingBrakeNotches`.
   */
  powerNotch: number;
  /**
   * Brake handle position. For notched handles, 0 = release and positive integers are B1, B2, ...
   * For unnotched handles (`brakeNotches = 0`), it is an integer 0 to 100 giving the percentage
   * applied (0 released, 100 full application). When `holdingBrakeNotches = 1`, `brakeNotch = 1`
   * is the hold brake and service brake notches start at `2`; when `holdingBrakeNotches > 1`,
   * `brakeNotch = 1` is the first service brake notch.
   */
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
