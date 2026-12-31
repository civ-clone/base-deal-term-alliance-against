import AllianceAgainstTerm from './AllianceAgainstTerm';
import Game from '@civ-clone/core-game/Game';
import againstRules from '@civ-clone/base-deal-term-against/againstRules';
import { defaultGame } from '@civ-clone/core-game/defaultGame';

/** Alliances against a third player as a term in `game`. */
export const register = (game: Game): void => {
  game.classes.register(AllianceAgainstTerm);
  game.rules.register(
    ...againstRules(
      'base-deal-term-alliance-against',
      game,
      AllianceAgainstTerm
    )
  );
};

// The plugin loader imports each package for this side effect.
register(defaultGame);

export default register;
