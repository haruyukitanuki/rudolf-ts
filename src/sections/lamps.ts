/**
 * Panel-lamp state as an integer array: up to 512 slots, 128 predefined or reserved.
 * `0` = off, `1` = on, `2+` = vehicle-specific. For a basic on/off HMI, treat any nonzero as
 * truthy, and resolve names via `DEFAULT_LAMP_VOCABULARY` or profile `vocabularies`.
 */
export interface Lamps {
  /** Lamp index → integer state. See interface docs for the value convention. */
  values: number[];
}

export const emptyLamps = (): Lamps => ({
  values: Array.from({ length: 512 }, () => 0),
});
