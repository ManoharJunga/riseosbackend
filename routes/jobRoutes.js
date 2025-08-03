import express from 'express';
import { postJob, getJobs } from '../controllers/jobController.js';
import { requireAuth } from '../middleware/authMiddleware.js';
const router = express.Router();

router.post('/', requireAuth, postJob);
router.get('/', getJobs);
export default router;
