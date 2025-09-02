"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const gameController_1 = require("../controllers/gameController");
const router = (0, express_1.Router)();
router.post('/', gameController_1.createGame);
router.get('/', gameController_1.getAllGames);
router.get('/:gameId', gameController_1.getGame);
router.post('/bid', gameController_1.placeBid);
router.post('/accept', gameController_1.acceptBid);
router.post('/assign-drinks', gameController_1.assignDrinks);
router.post('/:gameId/next-round', gameController_1.startNextRound);
router.post('/:gameId/end', gameController_1.endGame);
router.get('/:gameId/stats', gameController_1.getGameStats);
exports.default = router;
//# sourceMappingURL=gameRoutes.js.map