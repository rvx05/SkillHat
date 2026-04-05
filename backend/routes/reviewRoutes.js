const express = require('express');
const router = express.Router();
const reviewController = require('../controllers/reviewController');
const authenticateToken = require('../middleware/authMiddleware');

// Protected Routes (Require Authentication)
router.post('/', authenticateToken, reviewController.createReview);
router.get('/worker/:workerId', reviewController.getWorkerReviews); // Public
router.get('/job/:jobId', authenticateToken, reviewController.getJobReview);

module.exports = router;