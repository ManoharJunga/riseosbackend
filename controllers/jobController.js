import Job from '../models/Job.js';

export const postJob = async (req, res) => {
  const { userId } = req.user;
  const { title, description, skills, budget } = req.body;
  try {
    const job = await Job.create({ postedBy: userId, title, description, skills, budget });
    res.status(201).json(job);
  } catch (err) {
    res.status(500).json({ error: 'Job post failed' });
  }
};

export const getJobs = async (req, res) => {
  const { skill, location, tag } = req.query;
  const filter = {};
  if (skill) filter.skills = { $in: [skill] };
  const jobs = await Job.find(filter).populate('postedBy', 'name');
  res.json(jobs);
};
