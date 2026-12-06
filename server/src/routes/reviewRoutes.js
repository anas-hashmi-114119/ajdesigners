import express from 'express';
import {
  getReviews,
  createReview,
  getAllReviewsAdmin,
  toggleReviewApproval,
  deleteReview,
} from '../controllers/reviewController.js';
import { protectAdmin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
  .get(getReviews)
  .post(createReview);

// Admin moderation routes
router.get('/admin/all', protectAdmin, getAllReviewsAdmin);
router.patch('/:id/approve', protectAdmin, toggleReviewApproval);
router.delete('/:id', protectAdmin, deleteReview);

export default router;
