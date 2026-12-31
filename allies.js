"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.areAlliedAgainst = exports.alliancesAgainst = exports.enemyIn = void 0;
const against_1 = require("@civ-clone/base-deal-term-against/against");
const AllianceAgainstTerm_1 = require("./AllianceAgainstTerm");
/** Whom an agreement is an alliance against, or `null` if it isn't one. */
const enemyIn = (agreement) => (0, against_1.againstIn)(agreement, AllianceAgainstTerm_1.default);
exports.enemyIn = enemyIn;
/** The agreements by which `player` is in a war with `enemy` beside somebody else, for now. */
const alliancesAgainst = (game, player, enemy) => (0, against_1.agreementsAgainst)(game, AllianceAgainstTerm_1.default, player, enemy);
exports.alliancesAgainst = alliancesAgainst;
/** Whether `player` and `other` are allied against `enemy`, for now. */
const areAlliedAgainst = (game, player, other, enemy) => (0, against_1.areAgainst)(game, AllianceAgainstTerm_1.default, player, other, enemy);
exports.areAlliedAgainst = areAlliedAgainst;
//# sourceMappingURL=allies.js.map