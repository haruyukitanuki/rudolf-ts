/** Sim clock and frame counter for an `OutputDataFrame`. */
export interface Time {
  /** ISO local datetime in the simulator (no time zone). */
  sim: string;
  /** Seconds since scenario start. Monotonic. */
  elapsed: number;
  /** Frame counter. Increments on each frame. */
  tick: number;
}

export const emptyTime = (): Time => ({
  sim: "0000-01-01T00:00:00",
  elapsed: 0,
  tick: 0,
});
