import type { CommandKind } from "../input/command.js";

/**
 * Capability flags keyed by dotted path matching `OutputDataFrame` field paths.
 * Values are usually booleans; some keys carry string-enum values (e.g. `physics.perCar`
 * is `'None' | 'FirstCarOnly' | 'All'` (`PerCarPhysicsType`), and `stations.next` /
 * `speedLimits.next` / `signals.next` are `NextItemArrayType`). All keys are OPTIONAL;
 * an absent key MUST be treated as unsupported. See the spec §4.3 for the canonical list.
 */
export type Capabilities = Record<string, unknown>;

/** Create a new empty capabilities map (every key absent = unsupported). */
export const emptyCapabilities = (): Capabilities => ({});

/** Capability key gating a prescribed command kind: `input.command.<kind>` (spec §4.4.2). */
export const commandCapabilityKey = (kind: CommandKind): string => `input.command.${kind}`;

/** Capability key gating a `SetButton` action: `input.button.<action>` (spec §4.4.2). */
export const buttonCapabilityKey = (action: string): string => `input.button.${action}`;
