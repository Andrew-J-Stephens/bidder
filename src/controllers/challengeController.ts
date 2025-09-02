import { Request, Response } from 'express';
import { Challenge, ChallengeCategory, ChallengeDifficulty } from '../types';
import { 
  sendSuccessResponse, 
  sendErrorResponse, 
  asyncHandler,
  validateRequiredFields
} from '../utils/responseHelpers';

// In-memory challenges (replace with database in production)
const challenges: Challenge[] = [
  // Easy challenges
  {
    id: 'easy-1',
    text: 'Tell a joke',
    category: ChallengeCategory.CREATIVE,
    difficulty: ChallengeDifficulty.EASY,
    startingBid: 1,
    tags: ['joke', 'funny', 'creative']
  },
  {
    id: 'easy-2',
    text: 'Make a funny face',
    category: ChallengeCategory.CREATIVE,
    difficulty: ChallengeDifficulty.EASY,
    startingBid: 1,
    tags: ['funny', 'face', 'creative']
  },
  {
    id: 'easy-3',
    text: 'Sing the alphabet backwards',
    category: ChallengeCategory.CREATIVE,
    difficulty: ChallengeDifficulty.EASY,
    startingBid: 1,
    tags: ['singing', 'alphabet', 'creative']
  },

  // Medium challenges
  {
    id: 'medium-1',
    text: 'Tell the most embarrassing story from your teenage years',
    category: ChallengeCategory.SOCIAL,
    difficulty: ChallengeDifficulty.MEDIUM,
    startingBid: 2,
    tags: ['story', 'embarrassing', 'teenage']
  },
  {
    id: 'medium-2',
    text: 'Do your best impression of someone in the room',
    category: ChallengeCategory.CREATIVE,
    difficulty: ChallengeDifficulty.MEDIUM,
    startingBid: 2,
    tags: ['impression', 'creative', 'funny']
  },
  {
    id: 'medium-3',
    text: 'Answer every question for the next 3 rounds with a question',
    category: ChallengeCategory.CREATIVE,
    difficulty: ChallengeDifficulty.MEDIUM,
    startingBid: 2,
    tags: ['creative', 'questions', 'challenge']
  },
  {
    id: 'medium-4',
    text: 'Let someone else choose your next 3 social media posts',
    category: ChallengeCategory.DARE,
    difficulty: ChallengeDifficulty.MEDIUM,
    startingBid: 2,
    tags: ['social media', 'dare', 'control']
  },

  // Hard challenges
  {
    id: 'hard-1',
    text: 'Call someone you haven\'t talked to in 6 months',
    category: ChallengeCategory.SOCIAL,
    difficulty: ChallengeDifficulty.HARD,
    startingBid: 3,
    tags: ['phone', 'social', 'challenge']
  },
  {
    id: 'hard-2',
    text: 'Text your crush or ex (let the group choose the message)',
    category: ChallengeCategory.SOCIAL,
    difficulty: ChallengeDifficulty.HARD,
    startingBid: 3,
    tags: ['text', 'crush', 'ex', 'social']
  },
  {
    id: 'hard-3',
    text: 'Let someone else control your phone for 5 minutes',
    category: ChallengeCategory.DARE,
    difficulty: ChallengeDifficulty.HARD,
    startingBid: 3,
    tags: ['phone', 'control', 'dare']
  },
  {
    id: 'hard-4',
    text: 'Do 20 push-ups or sit-ups',
    category: ChallengeCategory.PHYSICAL,
    difficulty: ChallengeDifficulty.HARD,
    startingBid: 3,
    tags: ['exercise', 'physical', 'fitness']
  },

  // Extreme challenges
  {
    id: 'extreme-1',
    text: 'Let someone else post something on your social media',
    category: ChallengeCategory.DARE,
    difficulty: ChallengeDifficulty.EXTREME,
    startingBid: 5,
    tags: ['social media', 'dare', 'extreme']
  },
  {
    id: 'extreme-2',
    text: 'Call your boss or parent and tell them you\'re quitting',
    category: ChallengeCategory.SOCIAL,
    difficulty: ChallengeDifficulty.EXTREME,
    startingBid: 5,
    tags: ['phone', 'boss', 'parent', 'extreme']
  },
  {
    id: 'extreme-3',
    text: 'Let the group choose your profile picture for a week',
    category: ChallengeCategory.DARE,
    difficulty: ChallengeDifficulty.EXTREME,
    startingBid: 5,
    tags: ['profile picture', 'dare', 'extreme']
  },
  {
    id: 'extreme-4',
    text: 'Do a handstand or cartwheel (or attempt to)',
    category: ChallengeCategory.PHYSICAL,
    difficulty: ChallengeDifficulty.EXTREME,
    startingBid: 5,
    tags: ['physical', 'gymnastics', 'extreme']
  }
];

/**
 * Get all challenges
 */
export const getAllChallenges = asyncHandler(async (req: Request, res: Response) => {
  const { category, difficulty, limit = 50, page = 1 } = req.query;
  
  let filteredChallenges = [...challenges];

  // Filter by category
  if (category && Object.values(ChallengeCategory).includes(category as ChallengeCategory)) {
    filteredChallenges = filteredChallenges.filter(
      c => c.category === category
    );
  }

  // Filter by difficulty
  if (difficulty && Object.values(ChallengeDifficulty).includes(difficulty as ChallengeDifficulty)) {
    filteredChallenges = filteredChallenges.filter(
      c => c.difficulty === difficulty
    );
  }

  // Pagination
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

  sendSuccessResponse(res, response);
});

/**
 * Get challenge by ID
 */
export const getChallengeById = asyncHandler(async (req: Request, res: Response) => {
  const { challengeId } = req.params;
  
  const challenge = challenges.find(c => c.id === challengeId);
  if (!challenge) {
    return sendErrorResponse(res, 'Challenge not found', 404);
  }

  sendSuccessResponse(res, challenge);
});

/**
 * Get random challenge
 */
export const getRandomChallenge = asyncHandler(async (req: Request, res: Response) => {
  const { category, difficulty } = req.query;
  
  let filteredChallenges = [...challenges];

  // Filter by category
  if (category && Object.values(ChallengeCategory).includes(category as ChallengeCategory)) {
    filteredChallenges = filteredChallenges.filter(
      c => c.category === category
    );
  }

  // Filter by difficulty
  if (difficulty && Object.values(ChallengeDifficulty).includes(difficulty as ChallengeDifficulty)) {
    filteredChallenges = filteredChallenges.filter(
      c => c.difficulty === difficulty
    );
  }

  if (filteredChallenges.length === 0) {
    return sendErrorResponse(res, 'No challenges found with the specified criteria', 404);
  }

  const randomChallenge = filteredChallenges[Math.floor(Math.random() * filteredChallenges.length)];
  sendSuccessResponse(res, randomChallenge);
});

/**
 * Get challenge categories
 */
export const getChallengeCategories = asyncHandler(async (req: Request, res: Response) => {
  const categories = Object.values(ChallengeCategory).map(category => ({
    value: category,
    label: category.charAt(0).toUpperCase() + category.slice(1),
    count: challenges.filter(c => c.category === category).length
  }));

  sendSuccessResponse(res, categories);
});

/**
 * Get challenge difficulties
 */
export const getChallengeDifficulties = asyncHandler(async (req: Request, res: Response) => {
  const difficulties = Object.values(ChallengeDifficulty).map(difficulty => ({
    value: difficulty,
    label: difficulty.charAt(0).toUpperCase() + difficulty.slice(1),
    count: challenges.filter(c => c.difficulty === difficulty).length
  }));

  sendSuccessResponse(res, difficulties);
});

/**
 * Get challenges by category
 */
export const getChallengesByCategory = asyncHandler(async (req: Request, res: Response) => {
  const { category } = req.params;
  
  if (!Object.values(ChallengeCategory).includes(category as ChallengeCategory)) {
    return sendErrorResponse(res, 'Invalid category', 400);
  }

  const categoryChallenges = challenges.filter(c => c.category === category);
  sendSuccessResponse(res, categoryChallenges);
});

/**
 * Get challenges by difficulty
 */
export const getChallengesByDifficulty = asyncHandler(async (req: Request, res: Response) => {
  const { difficulty } = req.params;
  
  if (!Object.values(ChallengeDifficulty).includes(difficulty as ChallengeDifficulty)) {
    return sendErrorResponse(res, 'Invalid difficulty', 400);
  }

  const difficultyChallenges = challenges.filter(c => c.difficulty === difficulty);
  sendSuccessResponse(res, difficultyChallenges);
});

/**
 * Search challenges by text
 */
export const searchChallenges = asyncHandler(async (req: Request, res: Response) => {
  const { q, limit = 20 } = req.query;
  
  if (!q || typeof q !== 'string') {
    return sendErrorResponse(res, 'Search query is required', 400);
  }

  const searchTerm = q.toLowerCase();
  const searchResults = challenges.filter(challenge => 
    challenge.text.toLowerCase().includes(searchTerm) ||
    challenge.tags.some(tag => tag.toLowerCase().includes(searchTerm))
  );

  const limitedResults = searchResults.slice(0, Number(limit));
  
  sendSuccessResponse(res, {
    challenges: limitedResults,
    total: searchResults.length,
    query: q
  });
});

/**
 * Get challenge statistics
 */
export const getChallengeStats = asyncHandler(async (req: Request, res: Response) => {
  const stats = {
    total: challenges.length,
    byCategory: Object.values(ChallengeCategory).map(category => ({
      category,
      count: challenges.filter(c => c.category === category).length
    })),
    byDifficulty: Object.values(ChallengeDifficulty).map(difficulty => ({
      difficulty,
      count: challenges.filter(c => c.difficulty === difficulty).length
    })),
    averageStartingBid: challenges.reduce((sum, c) => sum + c.startingBid, 0) / challenges.length,
    tags: Array.from(new Set(challenges.flatMap(c => c.tags))).sort()
  };

  sendSuccessResponse(res, stats);
});
