import type { SideOpened } from "../enums/side-opened.js";

/** Door state for a single car. */
export interface CarDoorState {
  /** Matches `CarStaticInfo.carNo`. */
  carNo: number;
  /**
   * Which side(s) are open. `3` (`SideOpened.OpenSideUnknown`) means doors open with
   * side unknown. `null` means no per-car value is available.
   */
  sideOpened: SideOpened | null;
}

/** Door state. */
export interface Doors {
  /** Load-bearing "safe to proceed" indication. True when all doors are known closed. */
  allClosed: boolean;
  /** Per-car door state. Empty when the sim doesn't expose per-car detail. */
  perCar: CarDoorState[];
}

export const emptyDoors = (): Doors => ({
  allClosed: true,
  perCar: [],
});
