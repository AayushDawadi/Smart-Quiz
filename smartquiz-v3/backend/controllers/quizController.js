import Quiz from '../models/Quiz.js';
import Result from '../models/Result.js';
import Leaderboard from '../models/Leaderboard.js';
import User from '../models/User.js';
import { generateRecommendations } from '../services/recommendationService.js';

// @desc    Get all quizzes
// @route   GET /api/quizzes
export const getQuizzes = async (req, res) => {
  try {
    const { category, difficulty, search } = req.query;
    const filter = { isActive: true };

    if (category) filter.category = category;
    if (difficulty) filter.difficulty = difficulty;

    let quizzes = await Quiz.find(filter)
      .populate('category', 'name icon color')
      .populate('questions', 'difficulty')
      .sort({ createdAt: -1 });

    if (search) {
      quizzes = quizzes.filter(q =>
        q.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    res.json({ success: true, data: quizzes });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single quiz with questions
// @route   GET /api/quizzes/:id
export const getQuiz = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id)
      .populate('category', 'name icon color')
      .populate('questions');

    if (!quiz || !quiz.isActive) {
      return res.status(404).json({ success: false, message: 'Quiz not found' });
    }

    // Shuffle questions for fairness
    const shuffledQuestions = quiz.questions.sort(() => Math.random() - 0.5);

    res.json({ success: true, data: { ...quiz.toObject(), questions: shuffledQuestions } });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Submit quiz result
// @route   POST /api/quizzes/:id/submit
export const submitQuiz = async (req, res) => {
  try {
    const { answers, timeTaken } = req.body;
    const quiz = await Quiz.findById(req.params.id).populate('questions');

    if (!quiz) {
      return res.status(404).json({ success: false, message: 'Quiz not found' });
    }

    // Calculate score
    let correctAnswers = 0;
    const processedAnswers = quiz.questions.map((question, index) => {
      const selectedOption = answers[question._id];
      const isCorrect = selectedOption === question.correctAnswer;
      if (isCorrect) correctAnswers++;
      return {
        questionId: question._id,
        selectedOption: selectedOption !== undefined ? selectedOption : -1,
        isCorrect
      };
    });

    const totalQuestions = quiz.questions.length;
    const wrongAnswers = totalQuestions - correctAnswers;
    const percentage = Math.round((correctAnswers / totalQuestions) * 100);
    const score = correctAnswers * 10; // 10 points per correct answer
    const passed = percentage >= quiz.passingScore;

    // Save result
    const result = await Result.create({
      user: req.user._id,
      quiz: quiz._id,
      score,
      percentage,
      correctAnswers,
      wrongAnswers,
      timeTaken,
      answers: processedAnswers,
      passed
    });

    // Update quiz attempts
    await Quiz.findByIdAndUpdate(quiz._id, { $inc: { attempts: 1 } });

    // Update leaderboard
    const lb = await Leaderboard.findOne({ user: req.user._id });
    if (lb) {
      lb.totalScore += score;
      lb.totalQuizzes += 1;
      lb.averageScore = Math.round(lb.totalScore / lb.totalQuizzes);
      await lb.save();
    }

    // Award badges
    await awardBadges(req.user._id, percentage, passed);

    // Recalculate ranks
    await recalculateRanks();

    // Generate new recommendations
    await generateRecommendations(req.user._id);

    const populatedResult = await Result.findById(result._id)
      .populate({ path: 'quiz', populate: { path: 'category', select: 'name' } });

    res.json({
      success: true,
      message: passed ? 'Congratulations! You passed!' : 'Quiz submitted. Keep practicing!',
      data: populatedResult
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Helper: award badges
const awardBadges = async (userId, percentage, passed) => {
  const user = await User.findById(userId);
  const existingBadgeNames = user.badges.map(b => b.name);
  const newBadges = [];

  if (percentage === 100 && !existingBadgeNames.includes('Perfect Score')) {
    newBadges.push({ name: 'Perfect Score', icon: '🏆', description: 'Scored 100% on a quiz' });
  }
  if (passed && !existingBadgeNames.includes('Quiz Passer')) {
    newBadges.push({ name: 'Quiz Passer', icon: '✅', description: 'Passed your first quiz' });
  }

  const results = await Result.find({ user: userId });
  if (results.length >= 10 && !existingBadgeNames.includes('Dedicated Learner')) {
    newBadges.push({ name: 'Dedicated Learner', icon: '📚', description: 'Completed 10 quizzes' });
  }
  if (results.length >= 50 && !existingBadgeNames.includes('Quiz Master')) {
    newBadges.push({ name: 'Quiz Master', icon: '🎯', description: 'Completed 50 quizzes' });
  }

  if (newBadges.length > 0) {
    await User.findByIdAndUpdate(userId, { $push: { badges: { $each: newBadges } } });
  }
};

// Helper: recalculate ranks
const recalculateRanks = async () => {
  const entries = await Leaderboard.find().sort({ totalScore: -1 });
  const updates = entries.map((entry, index) =>
    Leaderboard.findByIdAndUpdate(entry._id, { rank: index + 1 })
  );
  await Promise.all(updates);
};

// @desc    Create quiz (admin)
// @route   POST /api/quizzes
export const createQuiz = async (req, res) => {
  try {
    const quiz = await Quiz.create(req.body);
    const populated = await Quiz.findById(quiz._id).populate('category', 'name');
    res.status(201).json({ success: true, data: populated });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update quiz (admin)
// @route   PUT /api/quizzes/:id
export const updateQuiz = async (req, res) => {
  try {
    const quiz = await Quiz.findByIdAndUpdate(req.params.id, req.body, { new: true })
      .populate('category', 'name');
    if (!quiz) return res.status(404).json({ success: false, message: 'Quiz not found' });
    res.json({ success: true, data: quiz });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete quiz (admin)
// @route   DELETE /api/quizzes/:id
export const deleteQuiz = async (req, res) => {
  try {
    await Quiz.findByIdAndUpdate(req.params.id, { isActive: false });
    res.json({ success: true, message: 'Quiz deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
