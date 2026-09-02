import express from 'express';
import { getLeaderboard, getMyRank } from '../controllers/leaderboardController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', protect, getLeaderboard);
router.get('/me', protect, getMyRank);

export default router;
