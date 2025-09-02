import { Request, Response } from 'express';
import { 
  Game, 
  Player, 
  Challenge, 
  GameState, 
  BidAction,
  ChallengeCategory,
  ChallengeDifficulty,
  CreateGameRequest,
  PlaceBidRequest,
  AcceptBidRequest,
  AssignDrinksRequest
} from '../types';
import { 
  sendSuccessResponse, 
  sendErrorResponse, 
  asyncHandler,
  validateRequiredFields,
  generateId
} from '../utils/responseHelpers';

// In-memory storage (replace with database in production)
const games: Map<string, Game> = new Map();
const challenges: Challenge[] = [
  {
    id: '1',
    text: 'Tell the most embarrassing story from your teenage years',
    category: ChallengeCategory.SOCIAL,
    difficulty: ChallengeDifficulty.MEDIUM,
    startingBid: 2,
    tags: ['story', 'embarrassing', 'teenage']
  },
  {
    id: '2',
    text: 'Do your best impression of someone in the room',
    category: ChallengeCategory.CREATIVE,
    difficulty: ChallengeDifficulty.EASY,
    startingBid: 1,
    tags: ['impression', 'creative', 'funny']
  },
  {
    id: '3',
    text: 'Call someone you haven\'t talked to in 6 months',
    category: ChallengeCategory.SOCIAL,
    difficulty: ChallengeDifficulty.HARD,
    startingBid: 3,
    tags: ['phone', 'social', 'challenge']
  },
  {
    id: '4',
    text: 'Let someone else post something on your social media',
    category: ChallengeCategory.DARE,
    difficulty: ChallengeDifficulty.EXTREME,
    startingBid: 5,
    tags: ['social media', 'dare', 'extreme']
  },
  {
    id: '5',
    text: 'Answer every question for the next 3 rounds with a question',
    category: ChallengeCategory.CREATIVE,
    difficulty: ChallengeDifficulty.MEDIUM,
    startingBid: 2,
    tags: ['creative', 'questions', 'challenge']
  }
];

/**
 * Create a new game
 */
export const createGame = asyncHandler(async (req: Request, res: Response) => {
  const { playerNames, maxPlayers = 8 }: CreateGameRequest = req.body;
  
  // Validate required fields
  const validation = validateRequiredFields(req.body, ['playerNames']);
  if (!validation.isValid) {
    return sendErrorResponse(
      res, 
      `Missing required fields: ${validation.missingFields.join(', ')}`, 
      400
    );
  }

  // Validate player count
  if (playerNames.length < 2) {
    return sendErrorResponse(res, 'Game requires at least 2 players', 400);
  }

  if (playerNames.length > maxPlayers) {
    return sendErrorResponse(
      res, 
      `Too many players. Maximum allowed: ${maxPlayers}`, 
      400
    );
  }

  // Create players
  const players: Player[] = playerNames.map((name, index) => ({
    id: generateId(),
    name,
    drinksAssigned: 0,
    isCurrentHolder: index === 0 // First player starts as holder
  }));

  // Select random challenge
  const randomChallenge = challenges[Math.floor(Math.random() * challenges.length)];

  // Create game
  const game: Game = {
    id: generateId(),
    players,
    currentChallenge: randomChallenge,
    currentBid: randomChallenge.startingBid,
    gameState: GameState.CHALLENGE_DISPLAY,
    roundNumber: 1,
    createdAt: new Date(),
    updatedAt: new Date()
  };

  // Start auto-bidding after a short delay
  setTimeout(() => {
    startAutoBiddingInternal(game.id);
  }, 3000); // 3 second delay before auto-bidding starts

  games.set(game.id, game);

  sendSuccessResponse(res, game, 'Game created successfully', 201);
});

/**
 * Get game by ID
 */
export const getGame = asyncHandler(async (req: Request, res: Response) => {
  const { gameId } = req.params;
  
  const game = games.get(gameId);
  if (!game) {
    return sendErrorResponse(res, 'Game not found', 404);
  }

  sendSuccessResponse(res, game);
});

/**
 * Get all games
 */
export const getAllGames = asyncHandler(async (req: Request, res: Response) => {
  const gameList = Array.from(games.values());
  sendSuccessResponse(res, gameList);
});

/**
 * Start automatic bidding for a game (internal function)
 */
const startAutoBiddingInternal = (gameId: string) => {
  console.log(`🚀 Starting auto-bidding for game ${gameId}`);
  
  const game = games.get(gameId);
  if (!game || game.gameState !== GameState.CHALLENGE_DISPLAY) {
    console.log(`❌ Cannot start auto-bidding: game not found or wrong state`);
    return;
  }

  // Change to auto-bidding state
  game.gameState = GameState.AUTO_BIDDING;
  game.updatedAt = new Date();
  games.set(gameId, game);
  
  console.log(`✅ Game ${gameId} now in AUTO_BIDDING state`);

  // Start bid increments
  const bidInterval = setInterval(() => {
    const currentGame = games.get(gameId);
    if (!currentGame || currentGame.gameState !== GameState.AUTO_BIDDING) {
      console.log(`🛑 Stopping auto-bidding for game ${gameId}`);
      clearInterval(bidInterval);
      return;
    }

    // Increment bid with some randomness for excitement
    const increment = Math.floor(Math.random() * 3) + 1; // 1-3 drinks
    currentGame.currentBid += increment;
    currentGame.updatedAt = new Date();
    games.set(gameId, currentGame);

    console.log(`🎯 Game ${gameId}: Auto-bid increased to ${currentGame.currentBid} drinks (+${increment})`);
  }, 2000 + Math.random() * 3000); // Random interval between 2-5 seconds
};

/**
 * Place a bid (now deprecated - replaced by auto-bidding)
 */
export const placeBid = asyncHandler(async (req: Request, res: Response) => {
  const { gameId, playerId, bidAmount }: PlaceBidRequest = req.body;
  
  // Validate required fields
  const validation = validateRequiredFields(req.body, ['gameId', 'playerId', 'bidAmount']);
  if (!validation.isValid) {
    return sendErrorResponse(
      res, 
      `Missing required fields: ${validation.missingFields.join(', ')}`, 
      400
    );
  }

  const game = games.get(gameId);
  if (!game) {
    return sendErrorResponse(res, 'Game not found', 404);
  }

  // Check if game is in auto-bidding state
  if (game.gameState !== GameState.AUTO_BIDDING) {
    return sendErrorResponse(res, 'Game is not in auto-bidding state', 400);
  }

  // Validate player
  const player = game.players.find(p => p.id === playerId);
  if (!player) {
    return sendErrorResponse(res, 'Player not found in game', 404);
  }

  // Validate bid amount
  if (bidAmount <= game.currentBid) {
    return sendErrorResponse(res, 'Bid must be higher than current bid', 400);
  }

  // Update game state
  game.currentBid = bidAmount;
  game.updatedAt = new Date();

  // Update games map
  games.set(gameId, game);

  sendSuccessResponse(res, game, 'Bid placed successfully');
});

/**
 * Accept current bid (grab the phone!)
 */
export const acceptBid = asyncHandler(async (req: Request, res: Response) => {
  const { gameId, playerId }: AcceptBidRequest = req.body;
  
  // Validate required fields
  const validation = validateRequiredFields(req.body, ['gameId', 'playerId']);
  if (!validation.isValid) {
    return sendErrorResponse(
      res, 
      `Missing required fields: ${validation.missingFields.join(', ')}`, 
      400
    );
  }

  const game = games.get(gameId);
  if (!game) {
    return sendErrorResponse(res, 'Game not found', 404);
  }

  // Check if game is in auto-bidding state
  if (game.gameState !== GameState.AUTO_BIDDING) {
    return sendErrorResponse(res, 'Game is not in auto-bidding state', 400);
  }

  // Validate player
  const player = game.players.find(p => p.id === playerId);
  if (!player) {
    return sendErrorResponse(res, 'Player not found in game', 404);
  }

  // Update game state - phone was grabbed!
  game.gameState = GameState.BID_ACCEPTED;
  game.updatedAt = new Date();

  // Update current holder
  game.players.forEach(p => p.isCurrentHolder = p.id === playerId);

  // Update games map
  games.set(gameId, game);

  sendSuccessResponse(res, game, 'Phone grabbed! Bid accepted successfully');
});

/**
 * Assign drinks to players
 */
export const assignDrinks = asyncHandler(async (req: Request, res: Response) => {
  const { gameId, assignments }: AssignDrinksRequest = req.body;
  
  // Validate required fields
  const validation = validateRequiredFields(req.body, ['gameId', 'assignments']);
  if (!validation.isValid) {
    return sendErrorResponse(
      res, 
      `Missing required fields: ${validation.missingFields.join(', ')}`, 
      400
    );
  }

  const game = games.get(gameId);
  if (!game) {
    return sendErrorResponse(res, 'Game not found', 404);
  }

  // Check if game is in drink assignment state
  if (game.gameState !== GameState.BID_ACCEPTED) {
    return sendErrorResponse(res, 'Game is not in drink assignment state', 400);
  }

  // Validate assignments
  if (!Array.isArray(assignments) || assignments.length === 0) {
    return sendErrorResponse(res, 'At least one drink assignment is required', 400);
  }

  // Apply drink assignments
  assignments.forEach(assignment => {
    const targetPlayer = game.players.find(p => p.id === assignment.targetPlayerId);
    if (targetPlayer) {
      targetPlayer.drinksAssigned += assignment.drinkCount;
    }
  });

  // Update game state
  game.gameState = GameState.ROUND_COMPLETE;
  game.updatedAt = new Date();

  // Update games map
  games.set(gameId, game);

  sendSuccessResponse(res, game, 'Drinks assigned successfully');
});

/**
 * Start next round
 */
export const startNextRound = asyncHandler(async (req: Request, res: Response) => {
  const { gameId } = req.params;
  
  const game = games.get(gameId);
  if (!game) {
    return sendErrorResponse(res, 'Game not found', 404);
  }

  // Check if game can start next round
  if (game.gameState !== GameState.ROUND_COMPLETE) {
    return sendErrorResponse(res, 'Cannot start next round yet', 400);
  }

  // Select new random challenge
  const randomChallenge = challenges[Math.floor(Math.random() * challenges.length)];
  
  // Calculate new starting bid (with some randomness for excitement)
  const baseBid = randomChallenge.startingBid;
  const randomMultiplier = 0.8 + Math.random() * 0.6; // 0.8x to 1.4x
  const newStartingBid = Math.max(1, Math.floor(baseBid * randomMultiplier));

  // Update game for new round
  game.currentChallenge = randomChallenge;
  game.currentBid = newStartingBid;
  game.gameState = GameState.CHALLENGE_DISPLAY;
  game.roundNumber += 1;
  game.updatedAt = new Date();

  // Reset current holder to first player
  game.players.forEach((p, index) => {
    p.isCurrentHolder = index === 0;
  });

  // Update games map
  games.set(gameId, game);

  sendSuccessResponse(res, game, 'Next round started successfully');
});

/**
 * End game
 */
export const endGame = asyncHandler(async (req: Request, res: Response) => {
  const { gameId } = req.params;
  
  const game = games.get(gameId);
  if (!game) {
    return sendErrorResponse(res, 'Game not found', 404);
  }

  // Update game state
  game.gameState = GameState.GAME_OVER;
  game.updatedAt = new Date();

  // Update games map
  games.set(gameId, game);

  sendSuccessResponse(res, game, 'Game ended successfully');
});

/**
 * Get game statistics
 */
export const getGameStats = asyncHandler(async (req: Request, res: Response) => {
  const { gameId } = req.params;
  
  const game = games.get(gameId);
  if (!game) {
    return sendErrorResponse(res, 'Game not found', 404);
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

  sendSuccessResponse(res, stats);
});

/**
 * Start auto-bidding for a game
 */
export const startAutoBidding = asyncHandler(async (req: Request, res: Response) => {
  const { gameId } = req.params;
  
  const game = games.get(gameId);
  if (!game) {
    return sendErrorResponse(res, 'Game not found', 404);
  }

  // Check if game is in challenge display state
  if (game.gameState !== GameState.CHALLENGE_DISPLAY) {
    return sendErrorResponse(res, 'Game is not in challenge display state', 400);
  }

  // Start auto-bidding
  startAutoBiddingInternal(gameId);
  
  sendSuccessResponse(res, game, 'Auto-bidding started successfully');
});

/**
 * Debug endpoint to check game state
 */
export const debugGame = asyncHandler(async (req: Request, res: Response) => {
  const { gameId } = req.params;
  
  const game = games.get(gameId);
  if (!game) {
    return sendErrorResponse(res, 'Game not found', 404);
  }

  const debugInfo = {
    gameId: game.id,
    gameState: game.gameState,
    currentBid: game.currentBid,
    currentChallenge: game.currentChallenge?.text,
    players: game.players.map(p => ({
      name: p.name,
      isCurrentHolder: p.isCurrentHolder
    })),
    createdAt: game.createdAt,
    updatedAt: game.updatedAt,
    allGames: Array.from(games.keys())
  };

  sendSuccessResponse(res, debugInfo);
});
