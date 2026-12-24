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
   * For unnotched handles (`powerNotches = 0`), non-holding values are an integer 0 to 100 giving
   * the percentage applied (0 released, 100 full application). Negative values
   * `-1..-pHoldingBrakeNotches` represent power-handle holding-brake positions, before N and
   * power application. Holding-brake counts and negative values are reserved for HMI notch
   * selection and MUST NOT be repurposed.
   */
  powerNotch: number;
  /**
   * Brake handle position. For notched handles, 0 = release and positive integers (excluding
   * `999`) are service brake B1, B2, ... For unnotched handles (`brakeNotches = 0`),
   * non-holding values (other than `999` for EB) are an integer 0 to 100 giving the percentage
   * applied (0 released, 100 full application). Value `999` (`BRAKE_EB`) represents
   * EB/Emergency regardless of train type. Negative values `-1..-bHoldingBrakeNotches`
   * represent brake-handle holding-brake positions, after N and just before brake application.
   * Positive values (other than `999`) are service brake notches or percentages and are not
   * shifted by `bHoldingBrakeNotches`. Holding-brake counts and negative values are reserved
   * for HMI notch selection and MUST NOT be repurposed.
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
