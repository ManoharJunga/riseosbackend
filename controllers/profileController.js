import User from '../models/User.js';

export const updateProfile = async (req, res) => {
  const { userId } = req.user;
  const { bio, linkedInURL, skills, walletAddress } = req.body;
  try {
    const updated = await User.findByIdAndUpdate(
      userId,
      { bio, linkedInURL, skills, walletAddress },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: 'Profile update failed' });
  }
};

export const getProfile = async (req, res) => {
  const { userId } = req.user;
  try {
    const user = await User.findById(userId).select('-password');
    res.json(user);
  } catch {
    res.status(404).json({ error: 'User not found' });
  }
};
