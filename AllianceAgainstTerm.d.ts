import Player from '@civ-clone/core-player/Player';
import Term from '@civ-clone/core-deal/Term';
/**
 * An alliance against a third player: for as long as it runs, the two are in a war with them together. Both sign it, so a
 *  deal has it from each of them, against the same player, or not at all.
 */
export declare class AllianceAgainstTerm extends Term {
    private _against;
    constructor(from: Player, to: Player, against: Player);
    /** Whom the two are to fight. */
    against(): Player;
    isSameAs(other: Term): boolean;
    isTreaty(): boolean;
    runs(): boolean;
}
export default AllianceAgainstTerm;
