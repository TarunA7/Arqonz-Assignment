import mongoose from 'mongoose';

const taskSchema = new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  description: String,
  status: { type: String, enum: ['todo', 'in_progress', 'done'], default: 'in_progress' },
  progress: { type: Number, default: 0 },
  dueDate: Date,
  category: String
}, { timestamps: true });

export default mongoose.model('Task', taskSchema);