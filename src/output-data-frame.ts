import { SCHEMA_VERSION } from "./constants.js";
import type { RudolfDocumentBase } from "./envelope.js";
import type { Ats } from "./sections/ats.js";
import { emptyAts } from "./sections/ats.js";
import type { Cars } from "./sections/cars.js";
import { emptyCars } from "./sections/cars.js";
import type { Controllers } from "./sections/controllers.js";
import { emptyControllers } from "./sections/controllers.js";
import type { Diagram } from "./sections/diagram.js";
import { emptyDiagram } from "./sections/diagram.js";
import type { Doors } from "./sections/doors.js";
import { emptyDoors } from "./sections/doors.js";
import type { GameState } from "./sections/game-state.js";
import { emptyGameState } from "./sections/game-state.js";
import type { Lamps } from "./sections/lamps.js";
import { emptyLamps } from "./sections/lamps.js";
import type { Physics } from "./sections/physics.js";
import { emptyPhysics } from "./sections/physics.js";
import type { Signals } from "./sections/signals.js";
import { emptySignals } from "./sections/signals.js";
import type { SpeedLimits } from "./sections/speed-limits.js";
import { emptySpeedLimits } from "./sections/speed-limits.js";
import type { Stations } from "./sections/stations.js";
import { emptyStations } from "./sections/stations.js";
import type { Switches } from "./sections/switches.js";
import { emptySwitches } from "./sections/switches.js";
import type { Time } from "./sections/time.js";
import { emptyTime } from "./sections/time.js";

/**
 * Per-frame snapshot of dynamic train and cab state emitted by a simulator, typically at 10 Hz.
 * Pair with a `SimulatorProfile` sharing the same `scenarioId` for capability flags and vocabulary overrides.
 */
export interface OutputDataFrame extends RudolfDocumentBase {
  kind: "OutputDataFrame";
  /** Sim clock + frame counter. */
  time: Time;
  /** Train identity for this run. */
  diagram: Diagram;
  /** Ordered station list for the diagram. */
  stations: Stations;
  /** Train-aggregate physics. */
  physics: Physics;
  /** Driver-input state. */
  controllers: Controllers;
  /** Door state. */
  doors: Doors;
  /** Panel-lamp state. */
  lamps: Lamps;
  /** ATS/ATC state. */
  ats: Ats;
  /** Upcoming signals. */
  signals: Signals;
  /** Speed limit state. */
  speedLimits: SpeedLimits;
  /** Per-car dynamic state. */
  cars: Cars;
  /** Cab switch state. */
  switches: Switches;
  /** Meta game-state context. */
  gameState: GameState;
  /** Sim/vendor-specific blocks keyed `"<namespace>:<concern>"`. */
  extensions: Record<string, unknown> | null;
}

export const emptyOutputDataFrame = (): OutputDataFrame => ({
  schemaVersion: SCHEMA_VERSION,
  kind: "OutputDataFrame",
  scenarioId: "",
  sentAt: "",
  time: emptyTime(),
  diagram: emptyDiagram(),
  stations: emptyStations(),
  physics: emptyPhysics(),
  controllers: emptyControllers(),
  doors: emptyDoors(),
  lamps: emptyLamps(),
  ats: emptyAts(),
  signals: emptySignals(),
  speedLimits: emptySpeedLimits(),
  cars: emptyCars(),
  switches: emptySwitches(),
  gameState: emptyGameState(),
  extensions: null,
});
