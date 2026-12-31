"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.register = void 0;
const criteria_1 = require("@civ-clone/core-deal/criteria");
const Agreement_1 = require("@civ-clone/core-agreement/Agreement");
const AllianceAgainstTerm_1 = require("./AllianceAgainstTerm");
const DealValid_1 = require("@civ-clone/core-deal/Rules/DealValid");
const Defeated_1 = require("@civ-clone/core-player/Rules/Defeated");
const Effect_1 = require("@civ-clone/core-rule/Effect");
const TermChoices_1 = require("@civ-clone/core-deal/Rules/TermChoices");
const TermValid_1 = require("@civ-clone/core-deal/Rules/TermValid");
const allies_1 = require("./allies");
const defaultGame_1 = require("@civ-clone/core-game/defaultGame");
const agreeing_1 = require("@civ-clone/core-agreement/agreeing");
/** Alliances against a third player as a term in `game`. */
const register = (game) => {
    game.classes.register(AllianceAgainstTerm_1.default);
    const canSign = (from, to, against) => new Set([from, to, against]).size === 3 &&
        game.players.entries().includes(against) &&
        !(0, allies_1.areAlliedAgainst)(game, from, to, against);
    game.rules.register(new TermChoices_1.default('base-deal-term-alliance-against:choices', (0, criteria_1.choosing)(AllianceAgainstTerm_1.default), new Effect_1.default((from, to) => game.players
        .entries()
        .filter((against) => canSign(from, to, against))
        .map((against) => new AllianceAgainstTerm_1.default(from, to, against)))), new TermValid_1.default('base-deal-term-alliance-against:valid', (0, criteria_1.termIs)(AllianceAgainstTerm_1.default), new Effect_1.default((term) => canSign(term.from(), term.to(), term.against()))), 
    // Each signs the same alliance, not one of their own.
    new DealValid_1.default('base-deal-term-alliance-against:deal/valid/same-enemy', new Effect_1.default((deal) => new Set(deal
        .terms()
        .filter((term) => term instanceof AllianceAgainstTerm_1.default)
        .map((term) => term.against())).size < 2)), 
    // There is nobody left to fight.
    new Defeated_1.default('base-deal-term-alliance-against:player/defeated/end-alliances', new Effect_1.default((player) => game
        .extension(Agreement_1.agreements)
        .entries()
        .filter((agreement) => (0, allies_1.enemyIn)(agreement) === player)
        .forEach((agreement) => (0, agreeing_1.endAgreement)(game, agreement, {
        brokenBy: null,
        reason: 'enemy-defeated',
    })))));
};
exports.register = register;
// The plugin loader imports each package for this side effect.
(0, exports.register)(defaultGame_1.defaultGame);
exports.default = exports.register;
//# sourceMappingURL=registerRules.js.map