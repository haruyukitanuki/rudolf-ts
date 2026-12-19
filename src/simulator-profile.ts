import { SCHEMA_VERSION } from "./constants.js";
import type { RudolfDocumentBase } from "./envelope.js";
import type { Capabilities } from "./profile/capabilities.js";
import { emptyCapabilities } from "./profile/capabilities.js";
import type { ScenarioInfo } from "./profile/scenario-info.js";
import { emptyScenarioInfo } from "./profile/scenario-info.js";
import type { SimInfo } from "./profile/sim-info.js";
import { emptySimInfo } from "./profile/sim-info.js";
import type { VehicleInfo } from "./profile/vehicle-info.js";
import { emptyVehicleInfo } from "./profile/vehicle-info.js";
import type { Vocabularies } from "./profile/vocabularies.js";
import { defaultVocabularies } from "./profile/vocabularies.js";

/**
 * Describes which `OutputDataFrame` fields the simulator and vehicle can populate.
 * Sent at scenario load and re-sent when the profile changes with `sequence` incremented.
 * Cache by `scenarioId` and `sequence`.
 */
export interface SimulatorProfile extends RudolfDocumentBase {
  kind: "SimulatorProfile";
  /** Incremented when profile data is changed within a drive. */
  sequence: number;
  /** Simulator and adapter identity. */
  sim: SimInfo;
  /** Scenario metadata. */
  scenario: ScenarioInfo;
  /** Vehicle identity plus static per-car composition. */
  vehicle: VehicleInfo;
  /** Capability map declaring which `OutputDataFrame` fields are supported and list of supported `input.command.*` / `input.button.*` keys. */
  capabilities: Capabilities;
  /** Vocabulary overrides for this sim and vehicle. */
  vocabularies: Vocabularies;
}

export const emptySimulatorProfile = (): SimulatorProfile => ({
  schemaVersion: SCHEMA_VERSION,
  kind: "SimulatorProfile",
  scenarioId: "",
  sentAt: "",
  sequence: 0,
  sim: emptySimInfo(),
  scenario: emptyScenarioInfo(),
  vehicle: emptyVehicleInfo(),
  capabilities: emptyCapabilities(),
  vocabularies: defaultVocabularies(),
});
