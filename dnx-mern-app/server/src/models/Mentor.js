import mongoose from 'mongoose';

const mentorSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: String,
  bio: String,
  rating: { type: Number, default: 4.8 },
  reviews: { type: Number, default: 0 },
  tasksCompleted: { type: Number, default: 0 },
  categories: [{ type: String }],
  followers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }]
}, { timestamps: true });

export default mongoose.model('Mentor', mentorSchema);