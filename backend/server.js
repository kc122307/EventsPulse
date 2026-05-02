import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import path from 'path';
import { fileURLToPath } from 'url';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import eventRoutes from './routes/eventRoutes.js';
import bookmarkRoutes from './routes/bookmarkRoutes.js';
import reviewRoutes from './routes/reviewRoutes.js';
import { errorHandler } from './middleware/errorMiddleware.js';
import { startTrendingRefreshScheduler } from './utils/trendingEvents.js';

dotenv.config();
connectDB();

const app = express();
const isProduction = process.env.NODE_ENV === 'production';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300,
  standardHeaders: true,
  legacyHeaders: false,
  skip: () => !isProduction,
});

app.use(helmet({ crossOriginResourcePolicy: false })); // allow images to be loaded
app.use(cors({ 
  origin: [
    'http://localhost:5173', 
    'http://localhost:8080', 
    process.env.CLIENT_URL
  ].filter(Boolean), 
  credentials: true 
}));
app.use(express.json({ limit: '10mb' }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use(apiLimiter);

app.use('/health', (req, res) => res.json({ status: 'ok' }));
app.use('/api/auth', authRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/bookmarks', bookmarkRoutes);
app.use('/api/reviews', reviewRoutes);

app.use(errorHandler);
startTrendingRefreshScheduler();

const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`EventPulse backend running on port ${PORT}`)
);
