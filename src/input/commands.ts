import type { EBDeadmanMethod } from "../enums/eb-deadman-method.js";
import type { Reverser } from "../enums/reverser.js";
import type { Wiper } from "../enums/wiper.js";
import type { GameAction } from "./game-action.js";
import type { VehicleAction } from "./vehicle-action.js";

/** Emergency sentinel for `SetNotch`: any `value <= EB` means Emergency, regardless of `relative`. */
export const EB = -100;

/** Set the combined power/brake notch (single-handle vehicles). */
export interface SetNotchCommand {
  kind: "SetNotch";
  /**
   * Combined notch: 0 = N, +n = Pn, -1 = 抑速, -2 = B1, -3 = B2, ... when `relative` is false
   * (default). When true, this is a signed step delta. In either mode, `value <= EB` (-100)
   * is Emergency (非常).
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
   * Negative integers may have sim-specific uses (e.g., TRAIN CREW 抑速).
   */
  value: number;
}

/** Set the brake notch (two-handle vehicles). */
export interface SetBrakeNotchCommand {
  kind: "SetBrakeNotch";
  /**
   * 0 = release brakes. Positive integers are B1, B2, ... up to the vehicle's max.
   * Negative integers may have sim-specific uses.
   */
  value: number;
}

/** Set the Service Application Pressure on a self-lapping brake handle (SAP/自弁). */
export interface SetBrakeSAPCommand {
  kind: "SetBrakeSAP";
  /** Pressure in kPa. Valid values are 0-400 for service and 410 for emergency. */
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
