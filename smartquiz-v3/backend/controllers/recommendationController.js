import Recommendation from '../models/Recommendation.js';
import { generateRecommendations } from '../services/recommendationService.js';

// @desc    Get my recommendations
// @route   GET /api/recommendations
export const getMyRecommendations = async (req, res) => {
  try {
    let rec = await Recommendation.findOne({ user: req.user._id })
      .populate('suggestedQuizzes', 'title difficulty')
      .populate('weakCategories.category', 'name icon')
      .populate('strongCategories.category', 'name icon');

    if (!rec) {
      await generateRecommendations(req.user._id);
      rec = await Recommendation.findOne({ user: req.user._id })
        .populate('suggestedQuizzes', 'title difficulty')
        .populate('weakCategories.category', 'name icon')
        .populate('strongCategories.category', 'name icon');
    }

    res.json({ success: true, data: rec });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Refresh recommendations
// @route   POST /api/recommendations/refresh
export const refreshRecommendations = async (req, res) => {
  try {
    await generateRecommendations(req.user._id);
    const rec = await Recommendation.findOne({ user: req.user._id })
      .populate('suggestedQuizzes', 'title difficulty')
      .populate('weakCategories.category', 'name icon')
      .populate('strongCategories.category', 'name icon');
    res.json({ success: true, data: rec });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
