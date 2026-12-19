/**
 * Which side(s) of a car are open. `null` means no per-car value is available.
 * `3` means open with side unknown.
 */
export const SideOpened = {
  /** Left doors opened. */
  Left: -1,
  /** Closed. */
  Closed: 0,
  /** Right doors opened. */
  Right: 1,
  /** Doors on both sides opened. */
  Both: 2,
  /** Doors open but which side can't be distinguished. */
  OpenSideUnknown: 3,
} as const satisfies Record<string, number>;

export type SideOpened = (typeof SideOpened)[keyof typeof SideOpened];
