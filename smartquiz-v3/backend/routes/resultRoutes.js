import express from 'express';
import { getMyResults, getResult, getAnalytics } from '../controllers/resultController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', protect, getMyResults);
router.get('/analytics', protect, getAnalytics);
router.get('/:id', protect, getResult);

export default router;
