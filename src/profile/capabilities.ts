import type { CommandKind } from "../input/command.js";
import type { GameAction } from "../input/game-action.js";
import type { VehicleAction } from "../input/vehicle-action.js";

/**
 * Capability flags keyed by dotted name: `OutputDataFrame` field paths and
 * `input.command.*` / `input.button.*` namespaces. Absent keys mean unsupported.
 */
export type Capabilities = Record<string, unknown>;

/** Create a new empty capabilities map (every key absent = unsupported). */
export const emptyCapabilities = (): Capabilities => ({});

/** Capability key for a command kind: `input.command.<kind>`. */
export const commandCapabilityKey = (kind: CommandKind): `input.command.${CommandKind}` =>
  `input.command.${kind}`;

/** Capability key for a `SetButton` action: `input.button.<action>`. */
export const buttonCapabilityKey = (
  action: VehicleAction | GameAction | (string & {}),
): `input.button.${string}` => `input.button.${action}`;
