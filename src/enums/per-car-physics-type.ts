/** Availability of per-car physics data in `Cars`. */
export const PerCarPhysicsType = {
  /** No per-car data is available. */
  None: "None",
  /** Only the first entry in each per-car array contains data. All other entries are undefined and `carNo` may not match the actual train. */
  FirstCarOnly: "FirstCarOnly",
  /** Data is present for all cars. */
  All: "All",
} as const satisfies Record<string, string>;

export type PerCarPhysicsType = (typeof PerCarPhysicsType)[keyof typeof PerCarPhysicsType];
