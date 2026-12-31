import { Agreement, agreements } from '@civ-clone/core-agreement/Agreement';
import AllianceAgainstTerm from './AllianceAgainstTerm';
import Game from '@civ-clone/core-game/Game';
import Player from '@civ-clone/core-player/Player';

/** Whom an agreement is an alliance against, or `null` if it isn't one. */
export const enemyIn = (agreement: Agreement): Player | null =>
  agreement
    .running()
    .find(
      (term): term is AllianceAgainstTerm => term instanceof AllianceAgainstTerm
    )
    ?.against() ?? null;

// Both are bound until the agreement ends: the turns of one of them are up before the other's.
/** The agreements by which `player` is in a war with `enemy` beside somebody else, for now. */
export const alliancesAgainst = (
  game: Pick<Game, 'extension'>,
  player: Player,
  enemy: Player
): Agreement[] =>
  game
    .extension(agreements)
    .getByPlayer(player)
    .filter((agreement) => enemyIn(agreement) === enemy);

/** Whether `player` and `other` are allied against `enemy`, for now. */
export const areAlliedAgainst = (
  game: Pick<Game, 'extension'>,
  player: Player,
  other: Player,
  enemy: Player
): boolean =>
  player !== other &&
  alliancesAgainst(game, player, enemy).some((agreement) =>
    agreement.players().includes(other)
  );
