import type { LineDirection } from "../enums/line-direction.js";

/**
 * Train identity for this run.
 * All fields are null when the simulator does not expose the value.
 */
export interface Diagram {
  /** Usually the same as Diagram Number. */
  trainNumber: string | null;
  /** The last station on the Diagram. */
  boundFor: string | null;
  serviceType: string | null;
  /** Operation direction relative to the line. */
  direction: LineDirection | null;
  /** Sim-native only. Not derived. */
  runNumber: string | null;
}

export const emptyDiagram = (): Diagram => ({
  trainNumber: null,
  boundFor: null,
  serviceType: null,
  direction: null,
  runNumber: null,
});
