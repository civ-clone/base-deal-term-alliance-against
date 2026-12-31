import { Agreement } from '@civ-clone/core-agreement/Agreement';
import Game from '@civ-clone/core-game/Game';
import Player from '@civ-clone/core-player/Player';
/** Whom an agreement is an alliance against, or `null` if it isn't one. */
export declare const enemyIn: (agreement: Agreement) => Player | null;
/** The agreements by which `player` is in a war with `enemy` beside somebody else, for now. */
export declare const alliancesAgainst: (
  game: Pick<Game, 'extension'>,
  player: Player,
  enemy: Player
) => Agreement[];
/** Whether `player` and `other` are allied against `enemy`, for now. */
export declare const areAlliedAgainst: (
  game: Pick<Game, 'extension'>,
  player: Player,
  other: Player,
  enemy: Player
) => boolean;
