"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getGameStats = exports.endGame = exports.startNextRound = exports.assignDrinks = exports.acceptBid = exports.placeBid = exports.getAllGames = exports.getGame = exports.createGame = void 0;
const types_1 = require("../types");
const responseHelpers_1 = require("../utils/responseHelpers");
const games = new Map();
const challenges = [
    {
        id: '1',
        text: 'Tell the most embarrassing story from your teenage years',
        category: types_1.ChallengeCategory.SOCIAL,
        difficulty: types_1.ChallengeDifficulty.MEDIUM,
        startingBid: 2,
        tags: ['story', 'embarrassing', 'teenage']
    },
    {
        id: '2',
        text: 'Do your best impression of someone in the room',
        category: types_1.ChallengeCategory.CREATIVE,
        difficulty: types_1.ChallengeDifficulty.EASY,
        startingBid: 1,
        tags: ['impression', 'creative', 'funny']
    },
    {
        id: '3',
        text: 'Call someone you haven\'t talked to in 6 months',
        category: types_1.ChallengeCategory.SOCIAL,
        difficulty: types_1.ChallengeDifficulty.HARD,
        startingBid: 3,
        tags: ['phone', 'social', 'challenge']
    },
    {
        id: '4',
        text: 'Let someone else post something on your social media',
        category: types_1.ChallengeCategory.DARE,
        difficulty: types_1.ChallengeDifficulty.EXTREME,
        startingBid: 5,
        tags: ['social media', 'dare', 'extreme']
    },
    {
        id: '5',
        text: 'Answer every question for the next 3 rounds with a question',
        category: types_1.ChallengeCategory.CREATIVE,
        difficulty: types_1.ChallengeDifficulty.MEDIUM,
        startingBid: 2,
        tags: ['creative', 'questions', 'challenge']
    }
];
exports.createGame = (0, responseHelpers_1.asyncHandler)(async (req, res) => {
    const { playerNames, maxPlayers = 8 } = req.body;
    const validation = (0, responseHelpers_1.validateRequiredFields)(req.body, ['playerNames']);
    if (!validation.isValid) {
        return (0, responseHelpers_1.sendErrorResponse)(res, `Missing required fields: ${validation.missingFields.join(', ')}`, 400);
    }
    if (playerNames.length < 2) {
        return (0, responseHelpers_1.sendErrorResponse)(res, 'Game requires at least 2 players', 400);
    }
    if (playerNames.length > maxPlayers) {
        return (0, responseHelpers_1.sendErrorResponse)(res, `Too many players. Maximum allowed: ${maxPlayers}`, 400);
    }
    const players = playerNames.map((name, index) => ({
        id: (0, responseHelpers_1.generateId)(),
        name,
        drinksAssigned: 0,
        isCurrentHolder: index === 0
    }));
    const randomChallenge = challenges[Math.floor(Math.random() * challenges.length)];
    const game = {
        id: (0, responseHelpers_1.generateId)(),
        players,
        currentChallenge: randomChallenge,
        currentBid: randomChallenge.startingBid,
        gameState: types_1.GameState.CHALLENGE_DISPLAY,
        roundNumber: 1,
        createdAt: new Date(),
        updatedAt: new Date()
    };
    games.set(game.id, game);
    (0, responseHelpers_1.sendSuccessResponse)(res, game, 'Game created successfully', 201);
});
exports.getGame = (0, responseHelpers_1.asyncHandler)(async (req, res) => {
    const { gameId } = req.params;
    const game = games.get(gameId);
    if (!game) {
        return (0, responseHelpers_1.sendErrorResponse)(res, 'Game not found', 404);
    }
    (0, responseHelpers_1.sendSuccessResponse)(res, game);
});
exports.getAllGames = (0, responseHelpers_1.asyncHandler)(async (req, res) => {
    const gameList = Array.from(games.values());
    (0, responseHelpers_1.sendSuccessResponse)(res, gameList);
});
exports.placeBid = (0, responseHelpers_1.asyncHandler)(async (req, res) => {
    const { gameId, playerId, bidAmount } = req.body;
    const validation = (0, responseHelpers_1.validateRequiredFields)(req.body, ['gameId', 'playerId', 'bidAmount']);
    if (!validation.isValid) {
        return (0, responseHelpers_1.sendErrorResponse)(res, `Missing required fields: ${validation.missingFields.join(', ')}`, 400);
    }
    const game = games.get(gameId);
    if (!game) {
        return (0, responseHelpers_1.sendErrorResponse)(res, 'Game not found', 404);
    }
    if (game.gameState !== types_1.GameState.BIDDING) {
        return (0, responseHelpers_1.sendErrorResponse)(res, 'Game is not in bidding state', 400);
    }
    const player = game.players.find(p => p.id === playerId);
    if (!player) {
        return (0, responseHelpers_1.sendErrorResponse)(res, 'Player not found in game', 404);
    }
    if (bidAmount <= game.currentBid) {
        return (0, responseHelpers_1.sendErrorResponse)(res, 'Bid must be higher than current bid', 400);
    }
    game.currentBid = bidAmount;
    game.updatedAt = new Date();
    games.set(gameId, game);
    (0, responseHelpers_1.sendSuccessResponse)(res, game, 'Bid placed successfully');
});
exports.acceptBid = (0, responseHelpers_1.asyncHandler)(async (req, res) => {
    const { gameId, playerId } = req.body;
    const validation = (0, responseHelpers_1.validateRequiredFields)(req.body, ['gameId', 'playerId']);
    if (!validation.isValid) {
        return (0, responseHelpers_1.sendErrorResponse)(res, `Missing required fields: ${validation.missingFields.join(', ')}`, 400);
    }
    const game = games.get(gameId);
    if (!game) {
        return (0, responseHelpers_1.sendErrorResponse)(res, 'Game not found', 404);
    }
    if (game.gameState !== types_1.GameState.BIDDING) {
        return (0, responseHelpers_1.sendErrorResponse)(res, 'Game is not in bidding state', 400);
    }
    const player = game.players.find(p => p.id === playerId);
    if (!player) {
        return (0, responseHelpers_1.sendErrorResponse)(res, 'Player not found in game', 404);
    }
    game.gameState = types_1.GameState.BID_ACCEPTED;
    game.updatedAt = new Date();
    game.players.forEach(p => p.isCurrentHolder = p.id === playerId);
    games.set(gameId, game);
    (0, responseHelpers_1.sendSuccessResponse)(res, game, 'Bid accepted successfully');
});
exports.assignDrinks = (0, responseHelpers_1.asyncHandler)(async (req, res) => {
    const { gameId, assignments } = req.body;
    const validation = (0, responseHelpers_1.validateRequiredFields)(req.body, ['gameId', 'assignments']);
    if (!validation.isValid) {
        return (0, responseHelpers_1.sendErrorResponse)(res, `Missing required fields: ${validation.missingFields.join(', ')}`, 400);
    }
    const game = games.get(gameId);
    if (!game) {
        return (0, responseHelpers_1.sendErrorResponse)(res, 'Game not found', 404);
    }
    if (game.gameState !== types_1.GameState.BID_ACCEPTED) {
        return (0, responseHelpers_1.sendErrorResponse)(res, 'Game is not in drink assignment state', 400);
    }
    if (!Array.isArray(assignments) || assignments.length === 0) {
        return (0, responseHelpers_1.sendErrorResponse)(res, 'At least one drink assignment is required', 400);
    }
    assignments.forEach(assignment => {
        const targetPlayer = game.players.find(p => p.id === assignment.targetPlayerId);
        if (targetPlayer) {
            targetPlayer.drinksAssigned += assignment.drinkCount;
        }
    });
    game.gameState = types_1.GameState.ROUND_COMPLETE;
    game.updatedAt = new Date();
    games.set(gameId, game);
    (0, responseHelpers_1.sendSuccessResponse)(res, game, 'Drinks assigned successfully');
});
exports.startNextRound = (0, responseHelpers_1.asyncHandler)(async (req, res) => {
    const { gameId } = req.params;
    const game = games.get(gameId);
    if (!game) {
        return (0, responseHelpers_1.sendErrorResponse)(res, 'Game not found', 404);
    }
    if (game.gameState !== types_1.GameState.ROUND_COMPLETE) {
        return (0, responseHelpers_1.sendErrorResponse)(res, 'Cannot start next round yet', 400);
    }
    const randomChallenge = challenges[Math.floor(Math.random() * challenges.length)];
    const baseBid = randomChallenge.startingBid;
    const randomMultiplier = 0.8 + Math.random() * 0.6;
    const newStartingBid = Math.max(1, Math.floor(baseBid * randomMultiplier));
    game.currentChallenge = randomChallenge;
    game.currentBid = newStartingBid;
    game.gameState = types_1.GameState.CHALLENGE_DISPLAY;
    game.roundNumber += 1;
    game.updatedAt = new Date();
    game.players.forEach((p, index) => {
        p.isCurrentHolder = index === 0;
    });
    games.set(gameId, game);
    (0, responseHelpers_1.sendSuccessResponse)(res, game, 'Next round started successfully');
});
exports.endGame = (0, responseHelpers_1.asyncHandler)(async (req, res) => {
    const { gameId } = req.params;
    const game = games.get(gameId);
    if (!game) {
        return (0, responseHelpers_1.sendErrorResponse)(res, 'Game not found', 404);
    }
    game.gameState = types_1.GameState.GAME_OVER;
    game.updatedAt = new Date();
    games.set(gameId, game);
    (0, responseHelpers_1.sendSuccessResponse)(res, game, 'Game ended successfully');
});
exports.getGameStats = (0, responseHelpers_1.asyncHandler)(async (req, res) => {
    const { gameId } = req.params;
    const game = games.get(gameId);
    if (!game) {
        return (0, responseHelpers_1.sendErrorResponse)(res, 'Game not found', 404);
    }
    const stats = {
        totalPlayers: game.players.length,
        currentRound: game.roundNumber,
        gameState: game.gameState,
        currentBid: game.currentBid,
        totalDrinksAssigned: game.players.reduce((sum, p) => sum + p.drinksAssigned, 0),
        playerStats: game.players.map(p => ({
            name: p.name,
            drinksAssigned: p.drinksAssigned,
            isCurrentHolder: p.isCurrentHolder
        }))
    };
    (0, responseHelpers_1.sendSuccessResponse)(res, stats);
});
//# sourceMappingURL=gameController.js.map