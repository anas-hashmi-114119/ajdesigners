import Review from '../models/Review.js';

export const getReviews = async (req, res, next) => {
  try {
    const { category } = req.query;
    const filter = { isApproved: true };
    if (category && category !== 'all') {
      filter.category = category;
    }

    const dbReviews = await Review.find(filter).sort({ createdAt: -1 }).lean();

    res.status(200).json({
      success: true,
      count: dbReviews.length,
      data: dbReviews,
    });
  } catch (error) {
    next(error);
  }
};

export const createReview = async (req, res, next) => {
  try {
    const {
      clientName,
      role,
      company,
      rating,
      category,
      metric,
      metricLabel,
      headline,
      content,
      avatar,
    } = req.body;

    if (!clientName || !role || !company || !headline || !content) {
      return res.status(400).json({
        success: false,
        message: 'Please provide client name, role, company, headline, and review content.',
      });
    }

    const newReview = await Review.create({
      clientName,
      role,
      company,
      avatar: avatar && avatar.trim().length > 0 ? avatar.trim() : '',
      rating: Number(rating) || 5,
      category: category || 'ugc-video',
      metric: metric ? metric.trim() : '',
      metricLabel: metricLabel ? metricLabel.trim() : '',
      headline,
      content,
      turnaround: '',
      isApproved: false, // Requires manual moderation before public display
    });

    res.status(201).json({
      success: true,
      message: 'Thank you! Your feedback has been submitted for manual verification.',
      data: {
        id: newReview._id,
        isApproved: newReview.isApproved,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getAllReviewsAdmin = async (_req, res, next) => {
  try {
    const reviews = await Review.find({}).sort({ createdAt: -1 }).lean();
    res.status(200).json({
      success: true,
      count: reviews.length,
      data: reviews,
    });
  } catch (error) {
    next(error);
  }
};

export const toggleReviewApproval = async (req, res, next) => {
  try {
    const review = await Review.findById(req.params.id);
    if (!review) {
      return res.status(404).json({ success: false, message: 'Review not found.' });
    }
    review.isApproved = !review.isApproved;
    await review.save();
    res.status(200).json({ success: true, data: review });
  } catch (error) {
    next(error);
  }
};

export const deleteReview = async (req, res, next) => {
  try {
    const review = await Review.findByIdAndDelete(req.params.id);
    if (!review) {
      return res.status(404).json({ success: false, message: 'Review not found.' });
    }
    res.status(200).json({ success: true, message: 'Review deleted.' });
  } catch (error) {
    next(error);
  }
};
