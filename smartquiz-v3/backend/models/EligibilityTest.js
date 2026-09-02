import mongoose from 'mongoose';

const eligibilityTestSchema = new mongoose.Schema({
  sessionId: { type: String, required: true },
  questions: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Question' }],
  answers: [{ questionId: mongoose.Schema.Types.ObjectId, selectedOption: Number, isCorrect: Boolean }],
  score: { type: Number, default: 0 },
  passed: { type: Boolean, default: false },
  ipAddress: String,
  completedAt: Date,
}, { timestamps: true });

export default mongoose.model('EligibilityTest', eligibilityTestSchema);
