import express from 'express';
import { getEligibilityQuestions, submitEligibilityTest, verifyEligibility } from '../controllers/eligibilityController.js';

const router = express.Router();

router.get('/questions', getEligibilityQuestions);
router.post('/submit', submitEligibilityTest);
router.post('/verify', verifyEligibility);

export default router;
