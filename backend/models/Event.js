import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema({
  title:        { type: String, required: true, trim: true },
  description:  { type: String, required: true },
  category: {
    type: String,
    enum: ['Music', 'Tech', 'Sports', 'Food', 'Art', 'Business', 'Education', 'Health', 'Networking', 'Other'],
    required: true
  },
  date:         { type: Date, required: true },
  time:         { type: String, required: true },
  locationName: { type: String, required: false, default: '' },
  latitude:     { type: Number, required: true },
  longitude:    { type: Number, required: true },
  city:         { type: String, required: false, default: 'Global', index: true },
  image:        { type: String, required: true },
  organizerId:  { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  externalLink: { type: String, default: '' },
  isOnline:     { type: Boolean, default: false },
  tags:         [String],
  views:        { type: Number, default: 0 },
  shareCount:   { type: Number, default: 0 },
  isFeatured:   { type: Boolean, default: false },
  capacity:     { type: Number, default: 0 },
  price:        { type: Number, default: 0 },
}, { timestamps: true });

// Compound geo index for distance queries
eventSchema.index({ latitude: 1, longitude: 1 });
// Text index for search autocomplete
eventSchema.index({ title: 'text', description: 'text', city: 'text', tags: 'text' });

export default mongoose.model('Event', eventSchema);
