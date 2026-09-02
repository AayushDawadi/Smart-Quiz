import User from '../models/User.js';
import Quiz from '../models/Quiz.js';
import Result from '../models/Result.js';
import Category from '../models/Category.js';
import Question from '../models/Question.js';
import Leaderboard from '../models/Leaderboard.js';

// @desc    Get admin dashboard stats
// @route   GET /api/admin/stats
export const getStats = async (req, res) => {
  try {
    const [totalUsers, totalQuizzes, totalResults, totalCategories, totalQuestions] = await Promise.all([
      User.countDocuments({ role: 'user' }),
      Quiz.countDocuments({ isActive: true }),
      Result.countDocuments(),
      Category.countDocuments({ isActive: true }),
      Question.countDocuments({ isActive: true })
    ]);

    const recentResults = await Result.find()
      .populate('user', 'fullName email')
      .populate({ path: 'quiz', select: 'title', populate: { path: 'category', select: 'name' } })
      .sort({ createdAt: -1 })
      .limit(10);

    const avgScoreAgg = await Result.aggregate([
      { $group: { _id: null, avgScore: { $avg: '$percentage' } } }
    ]);
    const averageScore = avgScoreAgg.length > 0 ? Math.round(avgScoreAgg[0].avgScore) : 0;

    // Monthly activity (last 6 months)
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    const monthlyActivity = await Result.aggregate([
      { $match: { createdAt: { $gte: sixMonthsAgo } } },
      {
        $group: {
          _id: { year: { $year: '$createdAt' }, month: { $month: '$createdAt' } },
          count: { $sum: 1 },
          avgScore: { $avg: '$percentage' }
        }
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } }
    ]);

    res.json({
      success: true,
      data: {
        totalUsers,
        totalQuizzes,
        totalResults,
        totalCategories,
        totalQuestions,
        averageScore,
        recentResults,
        monthlyActivity
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all users
// @route   GET /api/admin/users
export const getUsers = async (req, res) => {
  try {
    const users = await User.find({ role: 'user' }).sort({ createdAt: -1 });
    res.json({ success: true, data: users });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Toggle user status
// @route   PATCH /api/admin/users/:id/toggle
export const toggleUserStatus = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    user.isActive = !user.isActive;
    await user.save();
    res.json({ success: true, message: `User ${user.isActive ? 'activated' : 'deactivated'}`, data: user });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete user
// @route   DELETE /api/admin/users/:id
export const deleteUser = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    await Leaderboard.findOneAndDelete({ user: req.params.id });
    res.json({ success: true, message: 'User deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all results (admin)
// @route   GET /api/admin/results
export const getAllResults = async (req, res) => {
  try {
    const results = await Result.find()
      .populate('user', 'fullName email')
      .populate({ path: 'quiz', populate: { path: 'category', select: 'name' } })
      .sort({ createdAt: -1 })
      .limit(100);
    res.json({ success: true, data: results });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
