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
 * Discriminated-union command type. The wire-level `kind` string discriminator
 * picks the concrete subtype (`SetNotchCommand`, `SetButtonCommand`, ...).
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
 * Command `kind` discriminator values. Spec §6.1 defines this as a closed set of nine kinds;
 * producers MUST reject commands whose `kind` is outside it. Custom strings are only permitted
 * as `SetButton` actions, never as new command kinds.
 */
export const CommandKind = {
  SetNotch: "SetNotch",
  SetPowerNotch: "SetPowerNotch",
  SetBrakeNotch: "SetBrakeNotch",
  SetBrakeSAP: "SetBrakeSAP",
  SetReverser: "SetReverser",
  SetButton: "SetButton",
  SetWiper: "SetWiper",
  SetAtoNotch: "SetAtoNotch",
  SetDeadman: "SetDeadman",
} as const satisfies Record<Command["kind"], Command["kind"]>;

/** Command `kind` discriminator: one of the nine kinds prescribed in spec §6.1. */
export type CommandKind = (typeof CommandKind)[keyof typeof CommandKind];

/** Every prescribed command kind, in spec §6.1 order. */
export const COMMAND_KINDS: readonly CommandKind[] = Object.values(CommandKind);
