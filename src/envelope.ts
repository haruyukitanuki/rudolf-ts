/** Identifies the document type. */
export const RudolfDocumentKind = {
  /** Simulator and vehicle capability profile. */
  SimulatorProfile: "SimulatorProfile",
  /** Per-frame telemetry snapshot. */
  OutputDataFrame: "OutputDataFrame",
  /** Driver input sent to the simulator. */
  InputCommand: "InputCommand",
} as const satisfies Record<string, string>;

/** Identifies the document type. Use `kind` to narrow `RudolfDocumentBase`. */
export type RudolfDocumentKind = (typeof RudolfDocumentKind)[keyof typeof RudolfDocumentKind];

/** Shared envelope fields present on every document. */
export interface RudolfDocumentBase {
  schemaVersion: string;
  kind: RudolfDocumentKind;
  /** Opaque identifier tying all documents of one play-session together. */
  scenarioId: string;
  /** ISO 8601 timestamp with time zone when the document was created. */
  sentAt: string;
}
