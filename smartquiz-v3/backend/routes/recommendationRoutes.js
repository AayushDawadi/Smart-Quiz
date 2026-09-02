import express from 'express';
import { getMyRecommendations, refreshRecommendations } from '../controllers/recommendationController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', protect, getMyRecommendations);
router.post('/refresh', protect, refreshRecommendations);

export default router;
