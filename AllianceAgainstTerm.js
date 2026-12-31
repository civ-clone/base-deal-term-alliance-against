"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AllianceAgainstTerm = void 0;
const Term_1 = require("@civ-clone/core-deal/Term");
/**
 * An alliance against a third player: for as long as it runs, the two are in a war with them together. Both sign it, so a
 *  deal has it from each of them, against the same player, or not at all.
 */
class AllianceAgainstTerm extends Term_1.default {
    constructor(from, to, against) {
        super(from, to);
        this._against = against;
        this.addKey('against');
    }
    /** Whom the two are to fight. */
    against() {
        return this._against;
    }
    isSameAs(other) {
        return (super.isSameAs(other) &&
            other.against() === this._against);
    }
    isTreaty() {
        return true;
    }
    runs() {
        return true;
    }
}
exports.AllianceAgainstTerm = AllianceAgainstTerm;
exports.default = AllianceAgainstTerm;
//# sourceMappingURL=AllianceAgainstTerm.js.map