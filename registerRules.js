"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.register = void 0;
const AllianceAgainstTerm_1 = require("./AllianceAgainstTerm");
const againstRules_1 = require("@civ-clone/base-deal-term-against/againstRules");
const defaultGame_1 = require("@civ-clone/core-game/defaultGame");
/** Alliances against a third player as a term in `game`. */
const register = (game) => {
    game.classes.register(AllianceAgainstTerm_1.default);
    game.rules.register(...(0, againstRules_1.default)('base-deal-term-alliance-against', game, AllianceAgainstTerm_1.default));
};
exports.register = register;
// The plugin loader imports each package for this side effect.
(0, exports.register)(defaultGame_1.defaultGame);
exports.default = exports.register;
//# sourceMappingURL=registerRules.js.map