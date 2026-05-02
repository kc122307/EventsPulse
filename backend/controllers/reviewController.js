import Review from '../models/Review.js';

export const getReviews = async (req, res) => {
  const reviews = await Review.find({ eventId: req.params.eventId })
    .populate('userId', 'name avatar')
    .sort({ createdAt: -1 });
  res.json(reviews);
};

export const createReview = async (req, res) => {
  const { rating, comment } = req.body;
  const eventId = req.params.eventId;
  const userId = req.user._id;

  const existingReview = await Review.findOne({ eventId, userId });
  if (existingReview) {
    return res.status(400).json({ message: 'You have already reviewed this event' });
  }

  const review = await Review.create({
    eventId,
    userId,
    rating,
    comment
  });

  res.status(201).json(review);
};

export const deleteReview = async (req, res) => {
  const review = await Review.findById(req.params.id);
  if (review) {
    if (review.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }
    await Review.deleteOne({ _id: review._id });
    res.json({ message: 'Review removed' });
  } else {
    res.status(404).json({ message: 'Review not found' });
  }
};
