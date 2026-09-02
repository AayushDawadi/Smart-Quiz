import Question from '../models/Question.js';
import Category from '../models/Category.js';
import EligibilityTest from '../models/EligibilityTest.js';
import { v4 as uuidv4 } from 'uuid';

// @desc  Get 5 random beginner questions (one per category)
// @route GET /api/eligibility/questions
const TOTAL_QUESTIONS = 5;

export const getEligibilityQuestions = async (req, res) => {
  try {
    // Only consider categories that actually have an active beginner-level question —
    // rather than blindly grabbing the first 5 categories and requiring every one
    // of them to have a beginner question (which broke the test whenever any
    // category was missing beginner content).
    const eligibleCategoryIds = await Question.distinct('category', {
      difficulty: 'beginner',
      isActive: true,
    });

    if (eligibleCategoryIds.length === 0) {
      return res.status(400).json({ success: false, message: 'No eligibility questions are configured yet.' });
    }

    // Shuffle and pick up to TOTAL_QUESTIONS distinct categories for variety
    const shuffledCategoryIds = [...eligibleCategoryIds].sort(() => Math.random() - 0.5).slice(0, TOTAL_QUESTIONS);

    const questions = [];
    for (const catId of shuffledCategoryIds) {
      const result = await Question.aggregate([
        { $match: { category: catId, difficulty: 'beginner', isActive: true } },
        { $sample: { size: 1 } }
      ]);
      if (result.length > 0) questions.push(result[0]);
    }

    // If fewer than TOTAL_QUESTIONS categories had a beginner question, top up
    // with additional random beginner questions from any category (no duplicates)
    // instead of failing the whole test.
    if (questions.length < TOTAL_QUESTIONS) {
      const usedIds = questions.map(q => q._id);
      const extra = await Question.aggregate([
        { $match: { difficulty: 'beginner', isActive: true, _id: { $nin: usedIds } } },
        { $sample: { size: TOTAL_QUESTIONS - questions.length } }
      ]);
      questions.push(...extra);
    }

    if (questions.length === 0) {
      return res.status(400).json({ success: false, message: 'No eligibility questions are configured yet.' });
    }

    // Attach category display info (name/icon) for each selected question
    const categoryIds = [...new Set(questions.map(q => q.category.toString()))];
    const categoryDocs = await Category.find({ _id: { $in: categoryIds } });
    const categoryMap = {};
    categoryDocs.forEach(c => { categoryMap[c._id.toString()] = { _id: c._id, name: c.name, icon: c.icon }; });

    const finalQuestions = questions.map(q => ({
      ...q,
      category: categoryMap[q.category.toString()] || { name: 'General' },
    }));

    const sessionId = uuidv4();

    // Save test session
    await EligibilityTest.create({
      sessionId,
      questions: finalQuestions.map(q => q._id),
      ipAddress: req.ip,
    });

    // Return questions WITHOUT correctAnswer
    const safeQuestions = finalQuestions.map(q => ({
      _id: q._id,
      question: q.question,
      options: q.options,
      category: q.category,
      difficulty: q.difficulty,
    }));

    res.json({ success: true, sessionId, questions: safeQuestions });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc  Submit eligibility test answers
// @route POST /api/eligibility/submit
export const submitEligibilityTest = async (req, res) => {
  try {
    const { sessionId, answers } = req.body;

    const testSession = await EligibilityTest.findOne({ sessionId });
    if (!testSession) {
      return res.status(404).json({ success: false, message: 'Test session not found or expired.' });
    }

    if (testSession.completedAt) {
      return res.status(400).json({ success: false, message: 'This test session has already been submitted.' });
    }

    // Fetch real questions with correct answers
    const questions = await Question.find({ _id: { $in: testSession.questions } });
    const questionMap = {};
    questions.forEach(q => { questionMap[q._id.toString()] = q; });

    let score = 0;
    const processedAnswers = testSession.questions.map(qId => {
      const q = questionMap[qId.toString()];
      const selectedOption = answers[qId.toString()];
      const isCorrect = selectedOption !== undefined && selectedOption === q.correctAnswer;
      if (isCorrect) score++;
      return { questionId: qId, selectedOption: selectedOption ?? -1, isCorrect };
    });

    const passed = score >= 3;

    await EligibilityTest.findOneAndUpdate(
      { sessionId },
      { answers: processedAnswers, score, passed, completedAt: new Date() }
    );

    // Return result with correct answers for review
    const reviewData = testSession.questions.map(qId => {
      const q = questionMap[qId.toString()];
      const ans = processedAnswers.find(a => a.questionId.toString() === qId.toString());
      return {
        _id: q._id,
        question: q.question,
        options: q.options,
        correctAnswer: q.correctAnswer,
        explanation: q.explanation,
        selectedOption: ans?.selectedOption,
        isCorrect: ans?.isCorrect,
      };
    });

    res.json({
      success: true,
      score,
      total: 5,
      passed,
      sessionId,
      review: reviewData,
      message: passed
        ? `🎉 Congratulations! You scored ${score}/5. You may now log in.`
        : `You scored ${score}/5. You need at least 3 correct answers. Please try again.`,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc  Verify eligibility session (for protected login route)
// @route POST /api/eligibility/verify
export const verifyEligibility = async (req, res) => {
  try {
    const { sessionId } = req.body;
    if (!sessionId) return res.json({ success: false, eligible: false });

    const test = await EligibilityTest.findOne({ sessionId, passed: true, completedAt: { $exists: true } });
    res.json({ success: true, eligible: !!test });
  } catch (error) {
    res.status(500).json({ success: false, eligible: false });
  }
};
