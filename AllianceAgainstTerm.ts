import Player from '@civ-clone/core-player/Player';
import Term from '@civ-clone/core-deal/Term';

/**
 * An alliance against a third player: for as long as it runs, the two are in a war with them together. Both sign it, so a
 *  deal has it from each of them, against the same player, or not at all.
 */
export class AllianceAgainstTerm extends Term {
  private _against: Player;

  constructor(from: Player, to: Player, against: Player) {
    super(from, to);

    this._against = against;

    this.addKey('against');
  }

  /** Whom the two are to fight. */
  against(): Player {
    return this._against;
  }

  isSameAs(other: Term): boolean {
    return (
      super.isSameAs(other) &&
      (other as AllianceAgainstTerm).against() === this._against
    );
  }

  isTreaty(): boolean {
    return true;
  }

  runs(): boolean {
    return true;
  }
}

export default AllianceAgainstTerm;
