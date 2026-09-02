import Leaderboard from '../models/Leaderboard.js';

// @desc    Get leaderboard
// @route   GET /api/leaderboard
export const getLeaderboard = async (req, res) => {
  try {
    const leaderboard = await Leaderboard.find()
      .populate('user', 'fullName avatar badges')
      .sort({ totalScore: -1 })
      .limit(50);

    // Assign fresh ranks
    const ranked = leaderboard.map((entry, index) => ({
      ...entry.toObject(),
      rank: index + 1
    }));

    res.json({ success: true, data: ranked });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get current user's leaderboard position
// @route   GET /api/leaderboard/me
export const getMyRank = async (req, res) => {
  try {
    const entry = await Leaderboard.findOne({ user: req.user._id })
      .populate('user', 'fullName avatar');
    res.json({ success: true, data: entry });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
