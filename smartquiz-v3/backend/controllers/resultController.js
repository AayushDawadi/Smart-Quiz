import Result from '../models/Result.js';

// @desc    Get user's results
// @route   GET /api/results
export const getMyResults = async (req, res) => {
  try {
    const results = await Result.find({ user: req.user._id })
      .populate({ path: 'quiz', populate: { path: 'category', select: 'name icon color' } })
      .sort({ createdAt: -1 })
      .limit(20);
    res.json({ success: true, data: results });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single result
// @route   GET /api/results/:id
export const getResult = async (req, res) => {
  try {
    const result = await Result.findById(req.params.id)
      .populate({
        path: 'quiz',
        populate: [
          { path: 'category', select: 'name icon color' },
          { path: 'questions' }
        ]
      });

    if (!result) return res.status(404).json({ success: false, message: 'Result not found' });
    if (result.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get user analytics
// @route   GET /api/results/analytics
export const getAnalytics = async (req, res) => {
  try {
    const results = await Result.find({ user: req.user._id })
      .populate({ path: 'quiz', populate: { path: 'category', select: 'name' } })
      .sort({ createdAt: -1 });

    if (results.length === 0) {
      return res.json({ success: true, data: { totalQuizzes: 0, averageScore: 0, categories: [], scoreHistory: [] } });
    }

    const totalQuizzes = results.length;
    const averageScore = Math.round(results.reduce((sum, r) => sum + r.percentage, 0) / totalQuizzes);

    // Score history (last 10)
    const scoreHistory = results.slice(0, 10).reverse().map(r => ({
      date: r.createdAt,
      score: r.percentage,
      quiz: r.quiz?.title || 'Unknown'
    }));

    // Category performance
    const categoryMap = {};
    results.forEach(r => {
      const cat = r.quiz?.category?.name || 'Unknown';
      if (!categoryMap[cat]) categoryMap[cat] = { scores: [], name: cat };
      categoryMap[cat].scores.push(r.percentage);
    });

    const categories = Object.values(categoryMap).map(c => ({
      name: c.name,
      averageScore: Math.round(c.scores.reduce((a, b) => a + b, 0) / c.scores.length),
      attempts: c.scores.length
    }));

    res.json({ success: true, data: { totalQuizzes, averageScore, categories, scoreHistory } });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
