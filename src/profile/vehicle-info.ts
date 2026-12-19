import type { BogiePosition } from "../enums/bogie-position.js";
import type { Direction } from "../enums/direction.js";
import type { PantographDirection } from "../enums/pantograph-direction.js";
import type { PantographType } from "../enums/pantograph-type.js";
import type { VehicleCapabilities } from "./vehicle-capabilities.js";
import { emptyVehicleCapabilities } from "./vehicle-capabilities.js";

/** Static composition for a single car. */
export interface CarStaticInfo {
  /** Matches `Car.carNo`. */
  carNo: number;
  /** Per-car model code (e.g. `"KuHaE233"`, `"MoHa225-51xx"`). */
  model: string;
  hasDriverCab: boolean | null;
  hasConductorCab: boolean | null;
  hasMotor: boolean | null;
  hasPantograph: boolean | null;
  /** Which way this car's driver cab faces. Null when the car has no driver cab. */
  cabDirection: Direction | null;
  /** Style of pantograph. Null when `hasPantograph` is false or unknown. */
  pantographType: PantographType | null;
  /** Which end(s) the pantograph(s) lean toward. Null when `hasPantograph` is false or unknown. */
  pantographDirection: PantographDirection | null;
  /** Car length in meters. -1 if unknown. */
  length: number;
  /** Car unladen mass in kg. `-1` if unknown. Freight may be included here only if it cannot be separated from car mass. */
  unladenMass: number;
  /**
   * Bogies under this car, left-to-right display order. Empty when composition is not provided.
   * A Jacobs bogie is shared with the adjacent car and listed only by the car on its left.
   */
  bogies: BogieStatic[];
}

/** Static composition of a single axle within a bogie. */
export interface AxleStatic {
  /** True when this axle is powered (powered by a traction motor). Per-axle granularity covers 0.5M and 0.75M layouts where only some axles of a bogie are powered. */
  isPowered: boolean;
}

/** Static composition of one bogie, including non-bogie fixed-axle groups, which draw identically. */
export interface BogieStatic {
  position: BogiePosition;
  /** Axles in this bogie, left-to-right. Item count is equal to the number of axles (2 typical, 3 for Co arrangement). */
  axles: AxleStatic[];
}

/** Vehicle identity plus static per-car composition. */
export interface VehicleInfo {
  /** Human display name for the model (e.g. `"225系0番台"`). Multiple models are joined with `+`. */
  name: string;
  /** Vehicle model identifier in `series-subseries` form (e.g. `"225-0"`). Multiple models are joined with `+`. */
  model: string;
  /** Full operating company name in TitleCase (e.g. `"EastJapanRailwayCompany"`). */
  operator: string;
  /** One entry per car, displayed left to right. The first car is not always the lead car. */
  cars: CarStaticInfo[];
  /** Car no. for the lead car. This should usually be the car number of either the first or last item in `cars`. */
  leadCar: number;
  /** Total length of the train in meters. `-1` if unknown. */
  totalLength: number;
  /**
   * Total unladen mass of the train in kg. `-1` if unknown.
   * Freight may be included here only if it cannot be separated from car mass.
   */
  totalUnladenMass: number;
  /** Static control-hardware description. Inner fields are null when the sim has no value for them. */
  capabilities: VehicleCapabilities;
}

/** Create a `VehicleInfo` with blank identity, no cars, and unknown dimensions. */
export const emptyVehicleInfo = (): VehicleInfo => ({
  name: "",
  model: "",
  operator: "",
  cars: [],
  leadCar: 0,
  totalLength: -1,
  totalUnladenMass: -1,
  capabilities: emptyVehicleCapabilities(),
});
