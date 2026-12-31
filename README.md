# base-deal-term-alliance-against

`AllianceAgainstTerm`: an alliance by which two players are in a war with a third (`against`) together, while the
agreement it's on runs. Both sign it, as they do any treaty, so a deal has it from each of them, against the same player,
or not at all. For an alliance that isn't against anybody, see
[base-deal-term-alliance](https://github.com/civ-clone/base-deal-term-alliance).

- `areAlliedAgainst(game, player, other, enemy)` says whether two are allied against somebody, `alliancesAgainst(game,
  player, enemy)` gives the agreements a player is in against them, and `enemyIn(agreement)` whom one is against. Both
  stay bound until the agreement ends, whoever's turns are up first.
- **Going to war is the rule set's,** as the deal is made, as is what it means to leave the war early: this package only
  says who is allied.
- It ends, broken by nobody, as whoever it is against is defeated.
- Two players may have several, each against somebody else, but a deal has one treaty at most, so each is a deal of its
  own. What else runs on that deal ends with it.
- It's a treaty that doesn't end a war, so a rule set says whether two at war may sign one (`TermAvailable`).
- Whether a game has the term is the rule set's too (`TermInRules`), as are when, and against whom (`TermAvailable`), and
  for how long (`AgreementLength`). Barbarians are players like any other here.
- `core-agreement` has to be in the game, as for any term that runs.
