/** Identity of the simulator + adapter producing this `SimulatorProfile`. */
export interface SimInfo {
  name: string;
  /** Simulator software version (if possible, in semver). Null when the sim has no version. */
  version: string | null;
  /** Adapter package name. */
  adapterName: string;
  /** Adapter version string in semver. */
  adapterVersion: string;
}

/** Create a `SimInfo` with blank identity fields. */
export const emptySimInfo = (): SimInfo => ({
  name: "",
  version: null,
  adapterName: "",
  adapterVersion: "",
});
