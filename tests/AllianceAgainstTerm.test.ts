import {
  AgreementEnding,
  DEFAULT_LENGTH,
  breakOff,
} from '@civ-clone/core-agreement/agreeing';
import { alliancesAgainst, areAlliedAgainst, enemyIn } from '../allies';
import AllianceAgainstTerm from '../AllianceAgainstTerm';
import Criterion from '@civ-clone/core-rule/Criterion';
import Deal from '@civ-clone/core-deal/Deal';
import Defeated from '@civ-clone/core-player/Rules/Defeated';
import Effect from '@civ-clone/core-rule/Effect';
import Game from '@civ-clone/core-game/Game';
import Player from '@civ-clone/core-player/Player';
import Term from '@civ-clone/core-deal/Term';
import TermInRules from '@civ-clone/core-deal/Rules/TermInRules';
import TermValid from '@civ-clone/core-deal/Rules/TermValid';
import TurnStart from '@civ-clone/core-player/Rules/TurnStart';
import AgreementEnded from '@civ-clone/core-agreement/Rules/AgreementEnded';
import { Agreement, agreements } from '@civ-clone/core-agreement/Agreement';
import { brokenAgreements } from '@civ-clone/core-agreement/BrokenAgreement';
import { carryOut } from '@civ-clone/core-deal/carryOut';
import { checkDeal } from '@civ-clone/core-deal/settle';
import { choicesOf } from '@civ-clone/core-deal/terms';
import { expect } from 'chai';
import register from '../registerRules';
import { register as registerAgreements } from '@civ-clone/core-agreement/registerRules';

class LoanTerm extends Term {
  runs(): boolean {
    return true;
  }
}

const setUp = () => {
  const game = new Game(),
    [one, two, three, four] = [0, 1, 2, 3].map(() => new Player(game.rules));

  game.players.register(one, two, three, four);
  registerAgreements(game);
  register(game);
  game.rules.register(new TermInRules(new Effect((): boolean => true)));

  return {
    game,
    one,
    two,
    three,
    four,
    alliance: (
      player: Player,
      other: Player,
      against: Player,
      theirs: Player = against
    ): Deal =>
      new Deal(
        player,
        other,
        new AllianceAgainstTerm(player, other, against),
        new AllianceAgainstTerm(other, player, theirs)
      ),
  };
};

describe('AllianceAgainstTerm', (): void => {
  it('allies the two against a third, and nobody else', async (): Promise<void> => {
    const { game, one, two, three, four, alliance } = setUp();

    expect(areAlliedAgainst(game, one, two, three)).equal(false);
    expect(checkDeal(alliance(one, two, three), game.rules)).equal(null);
    await carryOut(alliance(one, two, three), game.rules);

    expect(areAlliedAgainst(game, one, two, three)).equal(true);
    expect(areAlliedAgainst(game, two, one, three)).equal(true);
    expect(areAlliedAgainst(game, one, one, three)).equal(false);
    expect(areAlliedAgainst(game, one, two, four)).equal(false);
    expect(areAlliedAgainst(game, one, four, three)).equal(false);
    expect(alliancesAgainst(game, three, three)).length(0);
    expect(alliancesAgainst(game, one, three).map(enemyIn)).eql([three]);
  });

  it('is signed by both, against the same player', (): void => {
    const { game, one, two, three, four, alliance } = setUp(),
      why = (deal: Deal): string | undefined =>
        checkDeal(deal, game.rules)?.reason;

    expect(
      why(new Deal(one, two, new AllianceAgainstTerm(one, two, three)))
    ).equal('treaty');
    expect(why(alliance(one, two, three, four))).equal('together');
  });

  it('can be against anybody else in the game, once each', async (): Promise<void> => {
    const { game, one, two, three, four, alliance } = setUp(),
      against = (from: Player, to: Player): Player[] =>
        choicesOf(from, to, AllianceAgainstTerm, game.rules).map((term) =>
          (term as AllianceAgainstTerm).against()
        ),
      why = (enemy: Player): string | undefined =>
        checkDeal(alliance(one, two, enemy), game.rules)?.reason;

    expect(against(one, two)).eql([three, four]);
    expect(why(one)).equal('invalid');
    expect(why(new Player(game.rules))).equal('invalid');

    await carryOut(alliance(one, two, three), game.rules);
    expect(against(two, one)).eql([four]);
    expect(against(one, four)).eql([two, three]);
    expect(why(three)).equal('invalid');
    expect(why(four)).equal(undefined);
  });

  it('is the same term only against the same player', (): void => {
    const { one, two, three, four } = setUp(),
      term = new AllianceAgainstTerm(one, two, three);

    expect(term.isSameAs(new AllianceAgainstTerm(one, two, three))).equal(true);
    expect(term.isSameAs(new AllianceAgainstTerm(one, two, four))).equal(false);
    expect(term.isSameAs(new LoanTerm(one, two))).equal(false);
  });

  it('runs out for both at once', async (): Promise<void> => {
    const { game, one, two, three, alliance } = setUp();

    await carryOut(alliance(one, two, three), game.rules);

    for (let i = 0; i < DEFAULT_LENGTH; i++) {
      [one, two].forEach((player) => {
        expect(areAlliedAgainst(game, one, two, three)).equal(true);
        expect(areAlliedAgainst(game, two, one, three)).equal(true);
        game.rules.process(TurnStart, player);
      });
    }

    expect(areAlliedAgainst(game, one, two, three)).equal(false);
  });

  it('ends for both as either breaks it off', async (): Promise<void> => {
    const { game, one, two, three, alliance } = setUp();

    await carryOut(alliance(one, two, three), game.rules);
    breakOff(game, game.extension(agreements).entries()[0], two);

    expect(areAlliedAgainst(game, one, two, three)).equal(false);
  });

  it('ends, broken by nobody, as whoever it is against is defeated', async (): Promise<void> => {
    const { game, one, two, three, four, alliance } = setUp();

    await carryOut(alliance(one, two, three), game.rules);
    await carryOut(alliance(one, two, four), game.rules);
    await carryOut(new Deal(one, two, new LoanTerm(one, two)), game.rules);
    const reasons: string[] = [];

    game.rules.register(
      new AgreementEnded(
        new Effect((_: Agreement, { reason }: AgreementEnding): void => {
          reasons.push(reason);
        })
      )
    );
    game.rules.process(Defeated, three, null);
    expect(reasons).eql(['enemy-defeated']);

    expect(game.extension(agreements).entries().map(enemyIn)).eql([four, null]);
    expect(game.extension(brokenAgreements).entries()).length(0);
  });

  it('has no say in what else runs', async (): Promise<void> => {
    const { game, one, two, three, alliance } = setUp();

    expect(choicesOf(one, two, LoanTerm, game.rules)).length(0);
    game.rules.register(
      new TermValid(
        new Criterion((term: Term): boolean => term instanceof LoanTerm),
        new Effect((): boolean => true)
      )
    );
    await carryOut(alliance(one, two, three), game.rules);
    expect(
      checkDeal(new Deal(one, two, new LoanTerm(one, two)), game.rules)
    ).equal(null);
  });

  it('is known to a saved game', (): void => {
    expect(setUp().game.classes.get('AllianceAgainstTerm')).equal(
      AllianceAgainstTerm
    );
  });
});
