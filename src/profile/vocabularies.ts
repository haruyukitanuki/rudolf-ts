/**
 * Vocabulary overrides for this sim and vehicle. Use them to translate sim-specific
 * indices (panel lamps, signal aspects, beacon codes) into display labels without
 * hard-coding per-vehicle knowledge in the UI.
 */
export interface Vocabularies {
  /** Panel-lamp name → index. Null when no overrides apply. */
  lamps: Record<string, number> | null;
  /** Signal-phase aspect overrides keyed by phase index string. Null when none. */
  signalPhase: Record<string, string> | null;
  /**
   * Speed-cap overrides per signal phase, keyed by phase index string. Values are km/h,
   * `-1` for unlimited, or `null` for unknown. Missing keys fall back to
   * `DEFAULT_SIGNAL_PHASE_SPEED_VOCABULARY`.
   */
  signalPhaseSpeed: Record<string, number | null> | null;
  /** Sim-known beacon type code → human-readable meaning. Null when none. */
  transponders: Record<string, string> | null;
}

/** Default lamp-name → index mapping. Indexes 11..127 are reserved. */
export const DEFAULT_LAMP_VOCABULARY: Readonly<Record<string, number>> = {
  doorClose: 0,
  atsReady: 1,
  atsBrakeApply: 2,
  atsOpen: 3,
  regenerative: 4,
  ebTimer: 5,
  emergencyBrake: 6,
  overload: 7,
  ato: 8,
  snowBrake: 9,
  wheelSlip: 10,
};

/** Default signal-phase vocabulary: phase index as string → aspect code. */
export const DEFAULT_SIGNAL_PHASE_VOCABULARY: Readonly<Record<string, string>> = {
  "0": ":",
  "1": "R",
  "2": "YY",
  "3": "Y",
  "4": "YG",
  "5": "YGF",
  "6": "G",
  "7": "GG",
};

/** Default signal-phase speeds in km/h. `-1` = unlimited. */
export const DEFAULT_SIGNAL_PHASE_SPEED_VOCABULARY: Readonly<Record<string, number>> = {
  "0": -1,
  "1": 0,
  "2": 25,
  "3": 45,
  "4": 65,
  "5": 90,
  "6": -1,
  "7": -1,
};

/** Create a `Vocabularies` pre-filled with the default tables. Each dictionary is a fresh copy safe to mutate. */
export const defaultVocabularies = (): Vocabularies => ({
  lamps: { ...DEFAULT_LAMP_VOCABULARY },
  signalPhase: { ...DEFAULT_SIGNAL_PHASE_VOCABULARY },
  signalPhaseSpeed: { ...DEFAULT_SIGNAL_PHASE_SPEED_VOCABULARY },
  transponders: null,
});
