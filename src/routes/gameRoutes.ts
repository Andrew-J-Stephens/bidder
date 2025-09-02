import { Router } from 'express';
import {
  createGame,
  getGame,
  getAllGames,
  placeBid,
  acceptBid,
  assignDrinks,
  startNextRound,
  endGame,
  getGameStats,
  debugGame,
  startAutoBidding
} from '../controllers/gameController';

const router = Router();

/**
 * @route   POST /api/game
 * @desc    Create a new game
 * @access  Public
 */
router.post('/', createGame);

/**
 * @route   GET /api/game
 * @desc    Get all games
 * @access  Public
 */
router.get('/', getAllGames);

/**
 * @route   GET /api/game/:gameId
 * @desc    Get game by ID
 * @access  Public
 */
router.get('/:gameId', getGame);

/**
 * @route   POST /api/game/bid
 * @desc    Place a bid
 * @access  Public
 */
router.post('/bid', placeBid);

/**
 * @route   POST /api/game/accept
 * @desc    Accept current bid
 * @access  Public
 */
router.post('/accept', acceptBid);

/**
 * @route   POST /api/game/assign-drinks
 * @desc    Assign drinks to players
 * @access  Public
 */
router.post('/assign-drinks', assignDrinks);

/**
 * @route   POST /api/game/:gameId/next-round
 * @desc    Start next round
 * @access  Public
 */
router.post('/:gameId/next-round', startNextRound);

/**
 * @route   POST /api/game/:gameId/end
 * @desc    End game
 * @access  Public
 */
router.post('/:gameId/end', endGame);

/**
 * @route   GET /api/game/:gameId/stats
 * @desc    Get game statistics
 * @access  Public
 */
router.get('/:gameId/stats', getGameStats);

/**
 * @route   POST /api/game/:gameId/start-auto-bidding
 * @desc    Start auto-bidding for a game
 * @access  Public
 */
router.post('/:gameId/start-auto-bidding', startAutoBidding);

/**
 * @route   GET /api/game/:gameId/debug
 * @desc    Debug game state
 * @access  Public
 */
router.get('/:gameId/debug', debugGame);

export default router;
