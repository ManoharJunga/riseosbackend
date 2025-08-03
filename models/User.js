import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  bio: String,
  linkedInURL: String,
  skills: [String],
  walletAddress: String,
});

export default mongoose.model('User', userSchema);
