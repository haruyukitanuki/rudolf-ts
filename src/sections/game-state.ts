import type { CrewRole } from "../enums/crew-role.js";
import type { DriveMode } from "../enums/drive-mode.js";
import { GameScreen } from "../enums/game-screen.js";

/** Meta-game context. */
export interface GameState {
  screen: GameScreen;
  /** Player's current role. Null when the sim doesn't model crew role. */
  crewRole: CrewRole | null;
  /** Whether the run is being scored/graded. Null when the sim has no drive-mode distinction. */
  driveMode: DriveMode | null;
  /** One-man operation. */
  isOneman: boolean;
}

export const emptyGameState = (): GameState => ({
  screen: GameScreen.NotRunning,
  crewRole: null,
  driveMode: null,
  isOneman: false,
});
