import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { requireOrganizer } from '../middleware/roleMiddleware.js';
import {
  getEvents, getTrendingEvents, getFeaturedEvents,
  getEventById, createEvent, updateEvent, deleteEvent,
  getOrganizerEvents, getOrganizerStats, searchSuggestions, trackEventShare
} from '../controllers/eventController.js';
import { upload } from '../utils/cloudinary.js';

const router = express.Router();

router.get('/', getEvents);
router.get('/trending', getTrendingEvents);
router.get('/featured', getFeaturedEvents);
router.get('/search/suggestions', searchSuggestions);
router.get('/organizer/me', protect, requireOrganizer, getOrganizerEvents);
router.get('/organizer/stats', protect, requireOrganizer, getOrganizerStats);
router.post('/:id/share', trackEventShare);
router.get('/:id', getEventById);
router.post('/', protect, requireOrganizer, createEvent);
router.put('/:id', protect, requireOrganizer, updateEvent);
router.delete('/:id', protect, requireOrganizer, deleteEvent);

// Development Mock Middleware for Image Uploads
const mockUpload = (req, res, next) => {
  const cloudName = (process.env.CLOUDINARY_CLOUD_NAME || '').trim();
  if (cloudName === 'temp_name' || cloudName === 'Event' || !cloudName) {
    if (req.file) {
      const baseUrl = process.env.BACKEND_URL || 'http://localhost:5000';
      return res.status(200).json({ url: `${baseUrl}/uploads/${req.file.filename}` });
    }
    console.warn('⚠️  [Dev Mode] Cloudinary credentials missing. Returning mock image URL.');
    return res.status(200).json({ 
      url: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2070&auto=format&fit=crop' 
    });
  }
  next();
};

router.post('/upload-image', protect, requireOrganizer, upload.single('image'), mockUpload, (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'No file uploaded' });
  }
  res.json({ url: req.file.path });
});

export default router;
