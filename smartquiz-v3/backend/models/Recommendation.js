import mongoose from 'mongoose';

const recommendationSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  recommendationText: {
    type: String,
    required: true
  },
  suggestedQuizzes: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Quiz'
  }],
  weakCategories: [{
    category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category' },
    averageScore: Number
  }],
  strongCategories: [{
    category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category' },
    averageScore: Number
  }],
  suggestedDifficulty: {
    type: String,
    enum: ['beginner', 'intermediate', 'advanced']
  },
  insights: [String]
}, { timestamps: true });

export default mongoose.model('Recommendation', recommendationSchema);
