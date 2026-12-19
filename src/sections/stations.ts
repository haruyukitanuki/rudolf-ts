import type { InteractionType } from "../enums/interaction-type.js";
import type { SideOpened } from "../enums/side-opened.js";
import type { StopType } from "../enums/stop-type.js";

/** A single station entry within `Stations.list`. */
export interface Station {
  /** Position of this station within `Stations.list`. Useful for round-tripping. */
  index: number;
  /**
   * Station display name, without station codes or numbering (e.g. `"品川"`,
   * not `"KK01 品川"` or `"品川(JK20)"`).
   */
  name: string;
  /** Meters from scenario start. Always present. */
  fromStartDistance: number;
  /** Absolute kilometer-post. Null when the sim doesn't expose chainage. */
  absoluteDistance: number | null;
  /**
   * Which side the doors open. Never null: see `SideOpened` for the int convention,
   * which uses `SideOpened.OpenSideUnknown` when the side is unknown.
   */
  doorSide: SideOpened;
  stopType: StopType | null;
  /** ISO datetime. Null for first station and passing-only stops. */
  arrival: string | null;
  /** ISO datetime. Null for last station. */
  departure: string | null;
  stopPositionName: string | null;
  /** Operating route section name (運転線路). Null when not specified. */
  trackSectionName: string | null;
  /** Additional notes on a timetable. Null when not specified. */
  remarks: string | null;
  /** Reference entry speed limit on a timetable or HMI. Null when not specified. */
  entrySpeed: number | null;
  /** Reference exit speed limit on a timetable or HMI. Null when not specified. */
  exitSpeed: number | null;
  /** True when this station is a timing point (採時駅). Null when the sim doesn't model it. */
  isTimeTaken: boolean | null;
  /** Candidate stop-position markers as car-counts for this station's current direction/platform (e.g. `[3, 4, 6]`). Null when unknown. */
  stopPositions: number[] | null;
  /** List of scheduled synchronized movements with other trains at the station. */
  interactions: Interaction[] | null;
}

/** Ordered station list for the diagram. */
export interface Stations {
  /**
   * Stations in scheduled visit order or upcoming stations nearest first, depending on
   * `capabilities['stations.next']` (see `NextItemArrayType`). May be empty before the diagram loads.
   */
  list: Station[];
  /** Index into `list` for the station the train is currently at. Null when between stations. */
  currentIndex: number | null;
  /** Index into `list` for the next station ahead. Null at terminus. */
  nextIndex: number | null;
}

export const emptyStations = (): Stations => ({
  list: [],
  currentIndex: null,
  nextIndex: null,
});

/** A synchronized movement with another train. */
export interface Interaction {
  interactionType: InteractionType;
  /** Service number of the other train. */
  trainNumber: string | null;
  destination: string | null;
  track: string | null;
  /** Other train arrival as ISO local datetime. Null if passing or unspecified. */
  arrival: string | null;
  /** Other train passing or departure as ISO local datetime. Null if unspecified. */
  departure: string | null;
  stopType: StopType | null;
}
