import express from 'express';
import { register, login, getMe, updateProfile } from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';
import { upload } from '../utils/cloudinary.js';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.get('/me', protect, getMe);
router.put('/me', protect, updateProfile);
router.put('/profile', protect, updateProfile);

const mockAvatarUpload = (req, res, next) => {
  const cloudName = (process.env.CLOUDINARY_CLOUD_NAME || '').trim();
  if (cloudName === 'temp_name' || cloudName === 'Event' || !cloudName) {
    if (req.file) {
      const baseUrl = process.env.BACKEND_URL || 'http://localhost:5000';
      return res.status(200).json({ url: `${baseUrl}/uploads/${req.file.filename}` });
    }
    const name = encodeURIComponent(req.user?.name || 'User');
    return res.status(200).json({
      url: `https://ui-avatars.com/api/?name=${name}&background=7c3aed&color=fff&size=512&bold=true`
    });
  }
  next();
};

router.post('/upload-avatar', protect, upload.single('image'), mockAvatarUpload, (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'No file uploaded' });
  }
  res.json({ url: req.file.path });
});

export default router;
