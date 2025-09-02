"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const challengeController_1 = require("../controllers/challengeController");
const router = (0, express_1.Router)();
router.get('/', challengeController_1.getAllChallenges);
router.get('/random', challengeController_1.getRandomChallenge);
router.get('/categories', challengeController_1.getChallengeCategories);
router.get('/difficulties', challengeController_1.getChallengeDifficulties);
router.get('/search', challengeController_1.searchChallenges);
router.get('/stats', challengeController_1.getChallengeStats);
router.get('/category/:category', challengeController_1.getChallengesByCategory);
router.get('/difficulty/:difficulty', challengeController_1.getChallengesByDifficulty);
router.get('/:challengeId', challengeController_1.getChallengeById);
exports.default = router;
//# sourceMappingURL=challengeRoutes.js.map