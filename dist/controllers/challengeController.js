"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getChallengeStats = exports.searchChallenges = exports.getChallengesByDifficulty = exports.getChallengesByCategory = exports.getChallengeDifficulties = exports.getChallengeCategories = exports.getRandomChallenge = exports.getChallengeById = exports.getAllChallenges = void 0;
const types_1 = require("../types");
const responseHelpers_1 = require("../utils/responseHelpers");
const challenges = [
    {
        id: 'easy-1',
        text: 'Tell a joke',
        category: types_1.ChallengeCategory.CREATIVE,
        difficulty: types_1.ChallengeDifficulty.EASY,
        startingBid: 1,
        tags: ['joke', 'funny', 'creative']
    },
    {
        id: 'easy-2',
        text: 'Make a funny face',
        category: types_1.ChallengeCategory.CREATIVE,
        difficulty: types_1.ChallengeDifficulty.EASY,
        startingBid: 1,
        tags: ['funny', 'face', 'creative']
    },
    {
        id: 'easy-3',
        text: 'Sing the alphabet backwards',
        category: types_1.ChallengeCategory.CREATIVE,
        difficulty: types_1.ChallengeDifficulty.EASY,
        startingBid: 1,
        tags: ['singing', 'alphabet', 'creative']
    },
    {
        id: 'medium-1',
        text: 'Tell the most embarrassing story from your teenage years',
        category: types_1.ChallengeCategory.SOCIAL,
        difficulty: types_1.ChallengeDifficulty.MEDIUM,
        startingBid: 2,
        tags: ['story', 'embarrassing', 'teenage']
    },
    {
        id: 'medium-2',
        text: 'Do your best impression of someone in the room',
        category: types_1.ChallengeCategory.CREATIVE,
        difficulty: types_1.ChallengeDifficulty.MEDIUM,
        startingBid: 2,
        tags: ['impression', 'creative', 'funny']
    },
    {
        id: 'medium-3',
        text: 'Answer every question for the next 3 rounds with a question',
        category: types_1.ChallengeCategory.CREATIVE,
        difficulty: types_1.ChallengeDifficulty.MEDIUM,
        startingBid: 2,
        tags: ['creative', 'questions', 'challenge']
    },
    {
        id: 'medium-4',
        text: 'Let someone else choose your next 3 social media posts',
        category: types_1.ChallengeCategory.DARE,
        difficulty: types_1.ChallengeDifficulty.MEDIUM,
        startingBid: 2,
        tags: ['social media', 'dare', 'control']
    },
    {
        id: 'hard-1',
        text: 'Call someone you haven\'t talked to in 6 months',
        category: types_1.ChallengeCategory.SOCIAL,
        difficulty: types_1.ChallengeDifficulty.HARD,
        startingBid: 3,
        tags: ['phone', 'social', 'challenge']
    },
    {
        id: 'hard-2',
        text: 'Text your crush or ex (let the group choose the message)',
        category: types_1.ChallengeCategory.SOCIAL,
        difficulty: types_1.ChallengeDifficulty.HARD,
        startingBid: 3,
        tags: ['text', 'crush', 'ex', 'social']
    },
    {
        id: 'hard-3',
        text: 'Let someone else control your phone for 5 minutes',
        category: types_1.ChallengeCategory.DARE,
        difficulty: types_1.ChallengeDifficulty.HARD,
        startingBid: 3,
        tags: ['phone', 'control', 'dare']
    },
    {
        id: 'hard-4',
        text: 'Do 20 push-ups or sit-ups',
        category: types_1.ChallengeCategory.PHYSICAL,
        difficulty: types_1.ChallengeDifficulty.HARD,
        startingBid: 3,
        tags: ['exercise', 'physical', 'fitness']
    },
    {
        id: 'extreme-1',
        text: 'Let someone else post something on your social media',
        category: types_1.ChallengeCategory.DARE,
        difficulty: types_1.ChallengeDifficulty.EXTREME,
        startingBid: 5,
        tags: ['social media', 'dare', 'extreme']
    },
    {
        id: 'extreme-2',
        text: 'Call your boss or parent and tell them you\'re quitting',
        category: types_1.ChallengeCategory.SOCIAL,
        difficulty: types_1.ChallengeDifficulty.EXTREME,
        startingBid: 5,
        tags: ['phone', 'boss', 'parent', 'extreme']
    },
    {
        id: 'extreme-3',
        text: 'Let the group choose your profile picture for a week',
        category: types_1.ChallengeCategory.DARE,
        difficulty: types_1.ChallengeDifficulty.EXTREME,
        startingBid: 5,
        tags: ['profile picture', 'dare', 'extreme']
    },
    {
        id: 'extreme-4',
        text: 'Do a handstand or cartwheel (or attempt to)',
        category: types_1.ChallengeCategory.PHYSICAL,
        difficulty: types_1.ChallengeDifficulty.EXTREME,
        startingBid: 5,
        tags: ['physical', 'gymnastics', 'extreme']
    }
];
exports.getAllChallenges = (0, responseHelpers_1.asyncHandler)(async (req, res) => {
    const { category, difficulty, limit = 50, page = 1 } = req.query;
    let filteredChallenges = [...challenges];
    if (category && Object.values(types_1.ChallengeCategory).includes(category)) {
        filteredChallenges = filteredChallenges.filter(c => c.category === category);
    }
    if (difficulty && Object.values(types_1.ChallengeDifficulty).includes(difficulty)) {
        filteredChallenges = filteredChallenges.filter(c => c.difficulty === difficulty);
    }
    const startIndex = (Number(page) - 1) * Number(limit);
    const endIndex = startIndex + Number(limit);
    const paginatedChallenges = filteredChallenges.slice(startIndex, endIndex);
    const response = {
        challenges: paginatedChallenges,
        pagination: {
            page: Number(page),
            limit: Number(limit),
            total: filteredChallenges.length,
            totalPages: Math.ceil(filteredChallenges.length / Number(limit))
        }
    };
    (0, responseHelpers_1.sendSuccessResponse)(res, response);
});
exports.getChallengeById = (0, responseHelpers_1.asyncHandler)(async (req, res) => {
    const { challengeId } = req.params;
    const challenge = challenges.find(c => c.id === challengeId);
    if (!challenge) {
        return (0, responseHelpers_1.sendErrorResponse)(res, 'Challenge not found', 404);
    }
    (0, responseHelpers_1.sendSuccessResponse)(res, challenge);
});
exports.getRandomChallenge = (0, responseHelpers_1.asyncHandler)(async (req, res) => {
    const { category, difficulty } = req.query;
    let filteredChallenges = [...challenges];
    if (category && Object.values(types_1.ChallengeCategory).includes(category)) {
        filteredChallenges = filteredChallenges.filter(c => c.category === category);
    }
    if (difficulty && Object.values(types_1.ChallengeDifficulty).includes(difficulty)) {
        filteredChallenges = filteredChallenges.filter(c => c.difficulty === difficulty);
    }
    if (filteredChallenges.length === 0) {
        return (0, responseHelpers_1.sendErrorResponse)(res, 'No challenges found with the specified criteria', 404);
    }
    const randomChallenge = filteredChallenges[Math.floor(Math.random() * filteredChallenges.length)];
    (0, responseHelpers_1.sendSuccessResponse)(res, randomChallenge);
});
exports.getChallengeCategories = (0, responseHelpers_1.asyncHandler)(async (req, res) => {
    const categories = Object.values(types_1.ChallengeCategory).map(category => ({
        value: category,
        label: category.charAt(0).toUpperCase() + category.slice(1),
        count: challenges.filter(c => c.category === category).length
    }));
    (0, responseHelpers_1.sendSuccessResponse)(res, categories);
});
exports.getChallengeDifficulties = (0, responseHelpers_1.asyncHandler)(async (req, res) => {
    const difficulties = Object.values(types_1.ChallengeDifficulty).map(difficulty => ({
        value: difficulty,
        label: difficulty.charAt(0).toUpperCase() + difficulty.slice(1),
        count: challenges.filter(c => c.difficulty === difficulty).length
    }));
    (0, responseHelpers_1.sendSuccessResponse)(res, difficulties);
});
exports.getChallengesByCategory = (0, responseHelpers_1.asyncHandler)(async (req, res) => {
    const { category } = req.params;
    if (!Object.values(types_1.ChallengeCategory).includes(category)) {
        return (0, responseHelpers_1.sendErrorResponse)(res, 'Invalid category', 400);
    }
    const categoryChallenges = challenges.filter(c => c.category === category);
    (0, responseHelpers_1.sendSuccessResponse)(res, categoryChallenges);
});
exports.getChallengesByDifficulty = (0, responseHelpers_1.asyncHandler)(async (req, res) => {
    const { difficulty } = req.params;
    if (!Object.values(types_1.ChallengeDifficulty).includes(difficulty)) {
        return (0, responseHelpers_1.sendErrorResponse)(res, 'Invalid difficulty', 400);
    }
    const difficultyChallenges = challenges.filter(c => c.difficulty === difficulty);
    (0, responseHelpers_1.sendSuccessResponse)(res, difficultyChallenges);
});
exports.searchChallenges = (0, responseHelpers_1.asyncHandler)(async (req, res) => {
    const { q, limit = 20 } = req.query;
    if (!q || typeof q !== 'string') {
        return (0, responseHelpers_1.sendErrorResponse)(res, 'Search query is required', 400);
    }
    const searchTerm = q.toLowerCase();
    const searchResults = challenges.filter(challenge => challenge.text.toLowerCase().includes(searchTerm) ||
        challenge.tags.some(tag => tag.toLowerCase().includes(searchTerm)));
    const limitedResults = searchResults.slice(0, Number(limit));
    (0, responseHelpers_1.sendSuccessResponse)(res, {
        challenges: limitedResults,
        total: searchResults.length,
        query: q
    });
});
exports.getChallengeStats = (0, responseHelpers_1.asyncHandler)(async (req, res) => {
    const stats = {
        total: challenges.length,
        byCategory: Object.values(types_1.ChallengeCategory).map(category => ({
            category,
            count: challenges.filter(c => c.category === category).length
        })),
        byDifficulty: Object.values(types_1.ChallengeDifficulty).map(difficulty => ({
            difficulty,
            count: challenges.filter(c => c.difficulty === difficulty).length
        })),
        averageStartingBid: challenges.reduce((sum, c) => sum + c.startingBid, 0) / challenges.length,
        tags: Array.from(new Set(challenges.flatMap(c => c.tags))).sort()
    };
    (0, responseHelpers_1.sendSuccessResponse)(res, stats);
});
//# sourceMappingURL=challengeController.js.map