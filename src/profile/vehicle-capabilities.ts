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
  /** Number of service brake notches (e.g. B1..B7 = 7). `0` means an unnotched brake handle; `null` when unknown. */
  brakeNotches: number | null;
  /** Signed notch value representing EB in the SetNotch encoding (e.g. `-8`, not the `-999` sentinel). Null when unknown. */
  ebNotch: number | null;
  /**
   * Number of holding-brake (抑速) notches. `0` = none; `null` = unknown; `1` = a single
   * hold-brake position after N and before service brake notches start; values above `1`
   * refer to negative power-notch values.
   */
  holdingBrakeNotches: number | null;
  /** Air-compressor cut-in (start) pressure in kPa. Null when unknown. */
  cpStartPressure: number | null;
  /** Air-compressor cut-out (stop) pressure in kPa. Null when unknown. */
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
  brakeNotches: null,
  ebNotch: null,
  holdingBrakeNotches: null,
  cpStartPressure: null,
  cpStopPressure: null,
  sapEbPressure: null,
  sapMaxServicePressure: null,
  cpGaugeMinPressure: null,
  cpGaugeMaxPressure: null,
});
