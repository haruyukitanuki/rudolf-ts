/** Train-aggregate physical state. Per-car values live in `Cars`. */
export interface Physics {
  /** Speed in km/h. Train-level and always present. */
  speed: number;
  /** Meters traveled from scenario start. Always present. */
  fromStartDistance: number;
  /** Absolute kilometer-post. Null when the sim doesn't expose chainage. */
  absoluteDistance: number | null;
  /** Curve radius in meters. Null when the sim doesn't expose it. Negative for left turns, positive for right, 0 for straights. */
  curveRadius: number | null;
  /** Gradient in per mille. Null when the sim doesn't expose it. */
  gradient: number | null;
  /** Main reservoir (MR) pressure in kPa. Train-level and always present. */
  mrPressure: number;
  /** Equalizing reservoir (ER) pressure in kPa. Train-level. Null when the train doesn't have ER, or the sim doesn't expose. */
  erPressure: number | null;
  /** Total load in kg. Only available if `physics.mass` capability is `All` or `TotalOnly`. */
  totalLoadMass: number | null;
}

export const emptyPhysics = (): Physics => ({
  speed: 0,
  fromStartDistance: 0,
  absoluteDistance: null,
  curveRadius: null,
  gradient: null,
  mrPressure: 0,
  erPressure: null,
  totalLoadMass: null,
});
