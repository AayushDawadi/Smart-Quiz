import Result from '../models/Result.js';
import Quiz from '../models/Quiz.js';
import Recommendation from '../models/Recommendation.js';
import Category from '../models/Category.js';

export const generateRecommendations = async (userId) => {
  try {
    const results = await Result.find({ user: userId })
      .populate({ path: 'quiz', populate: { path: 'category', select: 'name _id' } })
      .sort({ createdAt: -1 });

    if (results.length === 0) {
      return await Recommendation.findOneAndUpdate(
        { user: userId },
        {
          user: userId,
          recommendationText: "Welcome to SmartQuiz! Start with any category at Beginner level to kickstart your learning journey.",
          insights: ["Start with Beginner quizzes", "Try all 5 categories", "Build your streak!"],
          suggestedDifficulty: 'beginner'
        },
        { upsert: true, new: true }
      );
    }

    // Analyze performance by category
    const categoryPerformance = {};
    results.forEach(r => {
      const catName = r.quiz?.category?.name;
      const catId = r.quiz?.category?._id;
      if (!catName) return;
      if (!categoryPerformance[catName]) {
        categoryPerformance[catName] = { scores: [], id: catId, difficulty: r.quiz.difficulty };
      }
      categoryPerformance[catName].scores.push(r.percentage);
    });

    const categoryStats = Object.entries(categoryPerformance).map(([name, data]) => ({
      name,
      id: data.id,
      averageScore: Math.round(data.scores.reduce((a, b) => a + b, 0) / data.scores.length),
      attempts: data.scores.length
    }));

    const weakCategories = categoryStats.filter(c => c.averageScore < 60).sort((a, b) => a.averageScore - b.averageScore);
    const strongCategories = categoryStats.filter(c => c.averageScore >= 75).sort((a, b) => b.averageScore - a.averageScore);

    // Determine suggested difficulty
    const overallAvg = Math.round(results.reduce((sum, r) => sum + r.percentage, 0) / results.length);
    let suggestedDifficulty = 'beginner';
    if (overallAvg >= 75) suggestedDifficulty = 'advanced';
    else if (overallAvg >= 55) suggestedDifficulty = 'intermediate';

    // Generate recommendation text
    let recommendationText = '';
    const insights = [];

    if (weakCategories.length > 0) {
      const weakNames = weakCategories.slice(0, 2).map(c => c.name).join(' and ');
      recommendationText += `You're struggling in ${weakNames} (avg. ${weakCategories[0].averageScore}%). `;
      insights.push(`Practice ${weakCategories[0].name} at Beginner level`);
    }

    if (strongCategories.length > 0) {
      const strongNames = strongCategories.slice(0, 2).map(c => c.name).join(' and ');
      recommendationText += `You excel in ${strongNames}! `;
      insights.push(`Challenge yourself with Advanced ${strongCategories[0].name}`);
    }

    if (overallAvg >= 80) {
      recommendationText += `Impressive overall performance (${overallAvg}% avg). Push to Advanced level!`;
      insights.push('You\'re ready for Advanced difficulty');
    } else if (overallAvg >= 60) {
      recommendationText += `Solid progress (${overallAvg}% avg). Intermediate quizzes will build your mastery.`;
      insights.push('Focus on Intermediate level quizzes');
    } else {
      recommendationText += `Keep practicing! Your dedication will pay off. Focus on understanding explanations after each quiz.`;
      insights.push('Review explanations after each quiz');
    }

    if (results.length < 5) {
      insights.push('Complete more quizzes to unlock detailed insights');
    }

    // Find suggested quizzes from weak categories
    const suggestedQuizIds = [];
    for (const weak of weakCategories.slice(0, 2)) {
      const quiz = await Quiz.findOne({ category: weak.id, difficulty: 'beginner', isActive: true });
      if (quiz) suggestedQuizIds.push(quiz._id);
    }

    await Recommendation.findOneAndUpdate(
      { user: userId },
      {
        user: userId,
        recommendationText,
        suggestedQuizzes: suggestedQuizIds,
        weakCategories: weakCategories.map(c => ({ category: c.id, averageScore: c.averageScore })),
        strongCategories: strongCategories.map(c => ({ category: c.id, averageScore: c.averageScore })),
        suggestedDifficulty,
        insights
      },
      { upsert: true, new: true }
    );
  } catch (error) {
    console.error('Recommendation generation error:', error.message);
  }
};
