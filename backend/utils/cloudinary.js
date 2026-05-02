import { v2 as cloudinary } from 'cloudinary';
import { CloudinaryStorage } from 'multer-storage-cloudinary';
import multer from 'multer';
import dotenv from 'dotenv';
dotenv.config();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key:    process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

import path from 'path';

const cloudName = (process.env.CLOUDINARY_CLOUD_NAME || '').trim();
const isMock = cloudName === 'temp_name' || cloudName === 'Event' || !cloudName;

let storage;
if (isMock) {
  storage = multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, path.join(process.cwd(), 'uploads'));
    },
    filename: function (req, file, cb) {
      const ext = path.extname(file.originalname);
      const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
      cb(null, file.fieldname + '-' + uniqueSuffix + ext);
    }
  });
} else {
  storage = new CloudinaryStorage({
    cloudinary,
    params: {
      folder: 'eventpulse',
      allowed_formats: ['jpg', 'jpeg', 'png', 'webp'],
      transformation: [{ width: 1200, height: 630, crop: 'limit', quality: 'auto' }],
    },
  });
}

export const upload = multer({ 
  storage, 
  limits: { fileSize: 20 * 1024 * 1024 } 
});


export default cloudinary;
