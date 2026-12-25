import type { MasconBrakeType } from "../enums/mascon-brake-type.js";
import type { MasconType } from "../enums/mascon-type.js";

/** Hardware description for the vehicle. */
export interface VehicleCapabilities {
  /** Master-controller handle layout. Null when unknown. */
  masconType: MasconType | null;
  /** Brake-handle behaviour. Null when unknown. */
  masconBrakeType: MasconBrakeType | null;
  /** Number of power notches (e.g. P1..P5 = 5). `0` means an unnotched power handle; `null` when unknown. */
  powerNotches: number | null;
  /**
   * Number of holding-brake (抑速) positions in the negative power-handle range
   * (`powerNotch = -1..-pHoldingBrakeNotches`), before N and power application. `0` means
   * none; `null` means unknown. Negative power positions coexist with `0..100` percentages
   * when `powerNotches = 0`. Reserved for HMI notch selection; MUST NOT be repurposed.
   */
  pHoldingBrakeNotches: number | null;
  /** Number of service brake notches, excluding `ebNotch` (e.g. B1..B7 = 7). `0` means an unnotched brake handle; `null` when unknown. */
  brakeNotches: number | null;
  /**
   * Number of holding-brake (抑速) positions in the negative brake-handle range, after N
   * and just before brake application. `0` means none; `null` means unknown. Usually `0`
   * or `1`, though any nonnegative count is valid. Reserved for HMI notch selection;
   * MUST NOT be repurposed.
   */
  bHoldingBrakeNotches: number | null;
  /**
   * Positive integer threshold for raw brake values representing EB (values `>= ebNotch`).
   * `brakeNotches` counts service brakes only and excludes `ebNotch` (e.g. B1..B7 means
   * `brakeNotches = 7` and `ebNotch = 8`). Unnotched handles use `0..100` percentages and
   * `ebNotch = 101`. `null` means unknown.
   */
  ebNotch: number | null;
  /** Air-compressor cut-in (start) pressure in kPa. `-1` when the train does not use an automatic compressor; `null` when unknown. */
  cpStartPressure: number | null;
  /** Air-compressor cut-out (stop) pressure in kPa. `-1` when the train does not use an automatic compressor; `null` when unknown. */
  cpStopPressure: number | null;
  /** SAP emergency brake pressure in kPa. Null when unknown. */
  sapEbPressure: number | null;
  /** Maximum SAP service brake pressure in kPa. Null when unknown. */
  sapMaxServicePressure: number | null;
  /** CP gauge display minimum pressure in kPa. Null when unknown. */
  cpGaugeMinPressure: number | null;
  /** CP gauge display maximum pressure in kPa. Null when unknown. */
  cpGaugeMaxPressure: number | null;
}

/** Create a `VehicleCapabilities` with every field null (unknown). */
export const emptyVehicleCapabilities = (): VehicleCapabilities => ({
  masconType: null,
  masconBrakeType: null,
  powerNotches: null,
  pHoldingBrakeNotches: null,
  brakeNotches: null,
  bHoldingBrakeNotches: null,
  ebNotch: null,
  cpStartPressure: null,
  cpStopPressure: null,
  sapEbPressure: null,
  sapMaxServicePressure: null,
  cpGaugeMinPressure: null,
  cpGaugeMaxPressure: null,
});
