import type { EBDeadmanMethod } from "../enums/eb-deadman-method.js";
import type { Reverser } from "../enums/reverser.js";
import type { Wiper } from "../enums/wiper.js";
import type { GameAction } from "./game-action.js";
import type { VehicleAction } from "./vehicle-action.js";

/**
 * Emergency fallback sentinel for `SetNotch`: `EB` (`-999`) and any `value <= -999` select
 * Emergency regardless of `relative`. For absolute `SetNotch` commands, the vehicle EB threshold
 * is `-(ebNotch + bHoldingBrakeNotches)` and values at or below it select Emergency; use this
 * sentinel only when `ebNotch` is unknown or a guaranteed value is wanted.
 */
export const EB = -999;

/** Set the combined power/brake notch (single-handle vehicles). */
export interface SetNotchCommand {
  kind: "SetNotch";
  /**
   * Combined notch for a single-handle mascon. When `relative` is false (default) the value is
   * absolute: `0 = N`; positive values are power (`+1..+powerNotches` notched, `+1..+100`
   * percent when `powerNotches = 0`); negative values are the brake side of the single handle.
   * `bHoldingBrakeNotches` reserves `-1..-b` for holding-brake positions; service brake values
   * start at `-(b+1)` (`-(b+1)` = B1 or 1%, through `-(b+100)` = 100% when `brakeNotches = 0`).
   * For absolute commands, the vehicle EB threshold is `-(ebNotch + bHoldingBrakeNotches)`, and
   * values at or below it select Emergency. When `relative` is true the value is a signed delta
   * in the same units. `SetNotch` ignores power-handle holding positions
   * (`pHoldingBrakeNotches`); those remain exclusive to `SetPowerNotch`. Holding-brake counts
   * and negative values are reserved for HMI notch selection and MUST NOT be repurposed. The
   * fallback sentinel `EB` (`-999`) and any `value <= -999` still select Emergency regardless of
   * `relative`, for consumers that do not know `ebNotch` or want a guaranteed value.
   */
  value: number;
  /** True = `value` is a signed step delta. Default false = absolute position. */
  relative?: boolean;
}

/** Set the power notch (two-handle vehicles). */
export interface SetPowerNotchCommand {
  kind: "SetPowerNotch";
  /**
   * 0 = neutral (cut power). Positive integers are P1, P2, ... up to the vehicle's max.
   * When `powerNotches = 0`, nonnegative values are an integer 0 to 100 giving the requested
   * percentage applied. Negative values `-1..-pHoldingBrakeNotches` select power-handle
   * holding-brake positions (e.g. TRAIN CREW 抑速).
   */
  value: number;
}

/** Set the brake notch (two-handle vehicles). */
export interface SetBrakeNotchCommand {
  kind: "SetBrakeNotch";
  /**
   * 0 = release brakes. Positive values below `vehicle.capabilities.ebNotch` are service brake
   * notches (B1, B2, ... up to `brakeNotches`) or percentages; raw values `>= ebNotch` select
   * Emergency. Negative values `-1..-bHoldingBrakeNotches` select brake-handle holding-brake
   * positions. When `brakeNotches = 0`, nonnegative service values are an integer `0..100` giving
   * the requested percentage applied, and EB is `101`.
   */
  value: number;
}

/** Set the Service Application Pressure on a self-lapping brake handle (SAP/自弁). */
export interface SetBrakeSAPCommand {
  kind: "SetBrakeSAP";
  /**
   * Pressure in kPa using vehicle-capability values: `0` is the minimum,
   * `sapMaxServicePressure` defines the service range, and `sapEbPressure` is emergency.
   */
  kPa: number;
}

/** Set the reverser position. */
export interface SetReverserCommand {
  kind: "SetReverser";
  value: Reverser;
}

/** Press, release, or toggle a discrete cab button. */
export interface SetButtonCommand {
  kind: "SetButton";
  /** Which button, as a `VehicleAction`/`GameAction` string (or a custom capability-gated action). */
  action: VehicleAction | GameAction | (string & {});
  /** True = pressed/on. False = released/off. */
  state: boolean;
}

/** Set the wiper mode. */
export interface SetWiperCommand {
  kind: "SetWiper";
  state: Wiper;
}

/** Set the notch requested by an external ATO controller. */
export interface SetAtoNotchCommand {
  kind: "SetAtoNotch";
  /** Signed combined notch in the same encoding as `SetNotchCommand.value`. */
  value: number;
}

/** Hold or release a deadman/EB channel. */
export interface SetDeadmanCommand {
  kind: "SetDeadman";
  /** Which channel (hand/foot/EB). */
  method: EBDeadmanMethod;
  /** True while the channel is held. False when released. */
  holding: boolean;
}
