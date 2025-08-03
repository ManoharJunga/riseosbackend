import express from 'express';
import { updateProfile, getProfile } from '../controllers/profileController.js';
import { requireAuth } from '../middleware/authMiddleware.js';
const router = express.Router();
router.get('/', requireAuth, getProfile);
router.put('/', requireAuth, updateProfile);
export default router;