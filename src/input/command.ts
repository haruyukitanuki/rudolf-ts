import type {
  SetAtoNotchCommand,
  SetBrakeNotchCommand,
  SetBrakeSAPCommand,
  SetButtonCommand,
  SetDeadmanCommand,
  SetNotchCommand,
  SetPowerNotchCommand,
  SetReverserCommand,
  SetWiperCommand,
} from "./commands.js";

/**
 * Discriminated union of command payloads. `kind` selects the concrete command type.
 */
export type Command =
  | SetNotchCommand
  | SetPowerNotchCommand
  | SetBrakeNotchCommand
  | SetBrakeSAPCommand
  | SetReverserCommand
  | SetButtonCommand
  | SetWiperCommand
  | SetAtoNotchCommand
  | SetDeadmanCommand;

/**
 * Type of command.
 */
export const CommandKind = {
  /** Set the combined power/brake notch (single-handle vehicles). */
  SetNotch: "SetNotch",
  /** Set the power notch (two-handle vehicles). */
  SetPowerNotch: "SetPowerNotch",
  /** Set the brake notch (two-handle vehicles). */
  SetBrakeNotch: "SetBrakeNotch",
  /** Set the Service Application Pressure on a self-lapping brake handle (SAP/自弁). */
  SetBrakeSAP: "SetBrakeSAP",
  /** Set the reverser position. */
  SetReverser: "SetReverser",
  /** Press, release, or toggle a discrete cab button. */
  SetButton: "SetButton",
  /** Set the wiper mode. */
  SetWiper: "SetWiper",
  /** Set the notch requested by an external ATO controller. */
  SetAtoNotch: "SetAtoNotch",
  /** Hold or release a deadman/EB channel. */
  SetDeadman: "SetDeadman",
} as const satisfies { readonly [K in Command["kind"]]: K };

/** Command `kind` discriminator value. */
export type CommandKind = (typeof CommandKind)[keyof typeof CommandKind];

/** All command kinds. */
export const COMMAND_KINDS: readonly CommandKind[] = Object.values(CommandKind);
