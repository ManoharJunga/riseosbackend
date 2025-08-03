import mongoose from 'mongoose';

const jobSchema = new mongoose.Schema({
  postedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  title: String,
  description: String,
  skills: [String],
  budget: String,
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model('Job', jobSchema);
