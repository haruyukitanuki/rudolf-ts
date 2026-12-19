import type { BogieFault } from "../enums/bogie-fault.js";
import type { BogiePosition } from "../enums/bogie-position.js";
import type { CarFault } from "../enums/car-fault.js";

/** Dynamic state of one bogie. Index-aligned with `CarStaticInfo.bogies`. */
export interface BogieDynamic {
  /** Matches the static entry at the same index. */
  position: BogiePosition;
  /** Brake cylinder (BC) pressure in kPa. Null when sim doesn't expose. */
  bcPressure: number | null;
  /** Amperes. Null on unpowered bogies or when sim doesn't expose per-bogie motor current. */
  amperage: number | null;
  /** Bogie-scoped faults. Empty = normal. Null = not modeled. */
  faults: BogieFault[] | null;
}

/** Dynamic state for a single car. */
export interface Car {
  /** Matches `CarStaticInfo.carNo`. */
  carNo: number;
  /** Percentage filled (May exceed 100%). */
  occupancyRate: number | null;
  /** Per-car live load in kg. Only available when the `physics.mass` capability is `All`. */
  loadMass: number | null;
  /** Brake pipe (BP) pressure in kPa. Null if the train doesn't use BP, or the sim doesn't expose. */
  bpPressure: number | null;
  /** Straight air pipe (SAP) pressure in kPa. Null if the train doesn't use SAP, or the sim doesn't expose. */
  sapPressure: number | null;
  /** Auxiliary reservoir pressure in kPa. Null if the car doesn't have an auxiliary reservoir, or the sim doesn't expose. */
  auxPressure: number | null;
  /** Body/roof/cab-scoped faults. Empty = normal. Null = not modeled. */
  faults: CarFault[] | null;
  /**
   * Per-bogie dynamic state, index-aligned with `CarStaticInfo.bogies`. Null when the sim
   * doesn't expose per-bogie data (`cars.bogies` capability absent or false).
   */
  bogies: BogieDynamic[] | null;
}

/** Per-car dynamic state. Static composition lives in `VehicleInfo.cars`. */
export interface Cars {
  /**
   * One entry per car in left-to-right display order. The first car is not always the lead car.
   * Empty when the sim doesn't expose per-car detail.
   */
  list: Car[];
}

export const emptyCars = (): Cars => ({
  list: [],
});
