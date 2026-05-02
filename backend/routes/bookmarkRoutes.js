import express from 'express';
import { toggleBookmark, getUserBookmarks, checkBookmark } from '../controllers/bookmarkController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', protect, getUserBookmarks);
router.post('/:eventId', protect, toggleBookmark);
router.get('/check/:eventId', protect, checkBookmark);

export default router;
