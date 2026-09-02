import express from 'express';
import { getQuestions, createQuestion, updateQuestion, deleteQuestion, bulkCreateQuestions } from '../controllers/questionController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', protect, admin, getQuestions);
router.post('/', protect, admin, createQuestion);
router.post('/bulk', protect, admin, bulkCreateQuestions);
router.put('/:id', protect, admin, updateQuestion);
router.delete('/:id', protect, admin, deleteQuestion);

export default router;
