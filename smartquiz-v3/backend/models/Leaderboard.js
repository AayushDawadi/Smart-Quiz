import mongoose from 'mongoose';

const leaderboardSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  totalScore: {
    type: Number,
    default: 0
  },
  totalQuizzes: {
    type: Number,
    default: 0
  },
  averageScore: {
    type: Number,
    default: 0
  },
  rank: {
    type: Number,
    default: 0
  },
  bestStreak: {
    type: Number,
    default: 0
  }
}, { timestamps: true });

export default mongoose.model('Leaderboard', leaderboardSchema);
