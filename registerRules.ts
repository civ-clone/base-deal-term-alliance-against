import { choosing, termIs } from '@civ-clone/core-deal/criteria';
import { agreements } from '@civ-clone/core-agreement/Agreement';
import AllianceAgainstTerm from './AllianceAgainstTerm';
import Deal from '@civ-clone/core-deal/Deal';
import DealValid from '@civ-clone/core-deal/Rules/DealValid';
import Defeated from '@civ-clone/core-player/Rules/Defeated';
import Effect from '@civ-clone/core-rule/Effect';
import Game from '@civ-clone/core-game/Game';
import Player from '@civ-clone/core-player/Player';
import Term from '@civ-clone/core-deal/Term';
import TermChoices from '@civ-clone/core-deal/Rules/TermChoices';
import TermValid from '@civ-clone/core-deal/Rules/TermValid';
import { areAlliedAgainst, enemyIn } from './allies';
import { defaultGame } from '@civ-clone/core-game/defaultGame';
import { endAgreement } from '@civ-clone/core-agreement/agreeing';

/** Alliances against a third player as a term in `game`. */
export const register = (game: Game): void => {
  game.classes.register(AllianceAgainstTerm);

  const canSign = (from: Player, to: Player, against: Player): boolean =>
    new Set([from, to, against]).size === 3 &&
    game.players.entries().includes(against) &&
    !areAlliedAgainst(game, from, to, against);

  game.rules.register(
    new TermChoices(
      'base-deal-term-alliance-against:choices',
      choosing(AllianceAgainstTerm),
      new Effect((from: Player, to: Player): Term[] =>
        game.players
          .entries()
          .filter((against) => canSign(from, to, against))
          .map((against) => new AllianceAgainstTerm(from, to, against))
      )
    ),
    new TermValid(
      'base-deal-term-alliance-against:valid',
      termIs(AllianceAgainstTerm),
      new Effect((term: Term): boolean =>
        canSign(term.from(), term.to(), (term as AllianceAgainstTerm).against())
      )
    ),
    // Each signs the same alliance, not one of their own.
    new DealValid(
      'base-deal-term-alliance-against:deal/valid/same-enemy',
      new Effect(
        (deal: Deal): boolean =>
          new Set(
            deal
              .terms()
              .filter(
                (term): term is AllianceAgainstTerm =>
                  term instanceof AllianceAgainstTerm
              )
              .map((term) => term.against())
          ).size < 2
      )
    ),
    // There is nobody left to fight.
    new Defeated(
      'base-deal-term-alliance-against:player/defeated/end-alliances',
      new Effect((player: Player): void =>
        game
          .extension(agreements)
          .entries()
          .filter((agreement) => enemyIn(agreement) === player)
          .forEach((agreement) =>
            endAgreement(game, agreement, {
              brokenBy: null,
              reason: 'enemy-defeated',
            })
          )
      )
    )
  );
};

// The plugin loader imports each package for this side effect.
register(defaultGame);

export default register;
