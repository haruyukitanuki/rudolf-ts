import type { RudolfDocumentBase } from "./envelope.js";
import type { Command } from "./input/command.js";

/**
 * Driver input sent back to the simulator. Carries one `Command` payload (a
 * `SetXxxCommand` subtype) and a `sequenceNumber` for ordering and idempotency.
 */
export interface InputCommand extends RudolfDocumentBase {
  kind: "InputCommand";
  /** Monotonic per sending client. Used for ordering and idempotency. */
  sequenceNumber: number;
  /** Command payload. `kind` selects the command type. */
  command: Command;
}
