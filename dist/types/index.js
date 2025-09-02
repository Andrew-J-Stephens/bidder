"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BidAction = exports.GameState = exports.ChallengeDifficulty = exports.ChallengeCategory = void 0;
var ChallengeCategory;
(function (ChallengeCategory) {
    ChallengeCategory["DARE"] = "dare";
    ChallengeCategory["QUESTION"] = "question";
    ChallengeCategory["CREATIVE"] = "creative";
    ChallengeCategory["PHYSICAL"] = "physical";
    ChallengeCategory["SOCIAL"] = "social";
})(ChallengeCategory || (exports.ChallengeCategory = ChallengeCategory = {}));
var ChallengeDifficulty;
(function (ChallengeDifficulty) {
    ChallengeDifficulty["EASY"] = "easy";
    ChallengeDifficulty["MEDIUM"] = "medium";
    ChallengeDifficulty["HARD"] = "hard";
    ChallengeDifficulty["EXTREME"] = "extreme";
})(ChallengeDifficulty || (exports.ChallengeDifficulty = ChallengeDifficulty = {}));
var GameState;
(function (GameState) {
    GameState["WAITING"] = "waiting";
    GameState["CHALLENGE_DISPLAY"] = "challenge_display";
    GameState["BIDDING"] = "bidding";
    GameState["BID_ACCEPTED"] = "bid_accepted";
    GameState["DRINK_ASSIGNMENT"] = "drink_assignment";
    GameState["ROUND_COMPLETE"] = "round_complete";
    GameState["GAME_OVER"] = "game_over";
})(GameState || (exports.GameState = GameState = {}));
var BidAction;
(function (BidAction) {
    BidAction["BID"] = "bid";
    BidAction["ACCEPT"] = "accept";
    BidAction["PASS"] = "pass";
})(BidAction || (exports.BidAction = BidAction = {}));
//# sourceMappingURL=index.js.map