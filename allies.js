"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.areAlliedAgainst = exports.alliancesAgainst = exports.enemyIn = void 0;
const Agreement_1 = require("@civ-clone/core-agreement/Agreement");
const AllianceAgainstTerm_1 = require("./AllianceAgainstTerm");
/** Whom an agreement is an alliance against, or `null` if it isn't one. */
const enemyIn = (agreement) => {
    var _a, _b;
    return (_b = (_a = agreement
        .running()
        .find((term) => term instanceof AllianceAgainstTerm_1.default)) === null || _a === void 0 ? void 0 : _a.against()) !== null && _b !== void 0 ? _b : null;
};
exports.enemyIn = enemyIn;
// Both are bound until the agreement ends: the turns of one of them are up before the other's.
/** The agreements by which `player` is in a war with `enemy` beside somebody else, for now. */
const alliancesAgainst = (game, player, enemy) => game
    .extension(Agreement_1.agreements)
    .getByPlayer(player)
    .filter((agreement) => (0, exports.enemyIn)(agreement) === enemy);
exports.alliancesAgainst = alliancesAgainst;
/** Whether `player` and `other` are allied against `enemy`, for now. */
const areAlliedAgainst = (game, player, other, enemy) => player !== other &&
    (0, exports.alliancesAgainst)(game, player, enemy).some((agreement) => agreement.players().includes(other));
exports.areAlliedAgainst = areAlliedAgainst;
//# sourceMappingURL=allies.js.map