import { Router } from 'express';
import {
  getAllChallenges,
  getChallengeById,
  getRandomChallenge,
  getChallengeCategories,
  getChallengeDifficulties,
  getChallengesByCategory,
  getChallengesByDifficulty,
  searchChallenges,
  getChallengeStats
} from '../controllers/challengeController';

const router = Router();

/**
 * @route   GET /api/challenges
 * @desc    Get all challenges with optional filtering and pagination
 * @access  Public
 */
router.get('/', getAllChallenges);

/**
 * @route   GET /api/challenges/random
 * @desc    Get a random challenge with optional filtering
 * @access  Public
 */
router.get('/random', getRandomChallenge);

/**
 * @route   GET /api/challenges/categories
 * @desc    Get all challenge categories with counts
 * @access  Public
 */
router.get('/categories', getChallengeCategories);

/**
 * @route   GET /api/challenges/difficulties
 * @desc    Get all challenge difficulties with counts
 * @access  Public
 */
router.get('/difficulties', getChallengeDifficulties);

/**
 * @route   GET /api/challenges/search
 * @desc    Search challenges by text or tags
 * @access  Public
 */
router.get('/search', searchChallenges);

/**
 * @route   GET /api/challenges/stats
 * @desc    Get challenge statistics
 * @access  Public
 */
router.get('/stats', getChallengeStats);

/**
 * @route   GET /api/challenges/category/:category
 * @desc    Get challenges by specific category
 * @access  Public
 */
router.get('/category/:category', getChallengesByCategory);

/**
 * @route   GET /api/challenges/difficulty/:difficulty
 * @desc    Get challenges by specific difficulty
 * @access  Public
 */
router.get('/difficulty/:difficulty', getChallengesByDifficulty);

/**
 * @route   GET /api/challenges/:challengeId
 * @desc    Get challenge by ID
 * @access  Public
 */
router.get('/:challengeId', getChallengeById);

export default router;
