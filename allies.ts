import {
  againstIn,
  agreementsAgainst,
  areAgainst,
} from '@civ-clone/base-deal-term-against/against';
import Agreement from '@civ-clone/core-agreement/Agreement';
import AllianceAgainstTerm from './AllianceAgainstTerm';
import Game from '@civ-clone/core-game/Game';
import Player from '@civ-clone/core-player/Player';

/** Whom an agreement is an alliance against, or `null` if it isn't one. */
export const enemyIn = (agreement: Agreement): Player | null =>
  againstIn(agreement, AllianceAgainstTerm);

/** The agreements by which `player` is in a war with `enemy` beside somebody else, for now. */
export const alliancesAgainst = (
  game: Pick<Game, 'extension'>,
  player: Player,
  enemy: Player
): Agreement[] => agreementsAgainst(game, AllianceAgainstTerm, player, enemy);

/** Whether `player` and `other` are allied against `enemy`, for now. */
export const areAlliedAgainst = (
  game: Pick<Game, 'extension'>,
  player: Player,
  other: Player,
  enemy: Player
): boolean => areAgainst(game, AllianceAgainstTerm, player, other, enemy);
