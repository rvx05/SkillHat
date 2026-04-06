const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

/**
 * POST /api/reviews
 * Submit a review for a completed job
 */
exports.createReview = async (req, res) => {
  try {
    const { jobId, rating, comment } = req.body;
    const reviewerId = req.user.userId;

    // Validation: Check required fields
    if (!jobId || !rating) {
      return res.status(400).json({ 
        error: 'Missing required fields: jobId and rating are required' 
      });
    }

    // Validation: Rating must be between 1-5
    if (rating < 1 || rating > 5) {
      return res.status(400).json({ 
        error: 'Rating must be between 1 and 5' 
      });
    }

    // Check if job exists
    const job = await prisma.serviceRequest.findUnique({
      where: { id: parseInt(jobId) },
      include: {
        customer: true,
        worker: true
      }
    });

    if (!job) {
      return res.status(404).json({ error: 'Job not found' });
    }

    // Validation: Job must be COMPLETED
    if (job.status !== 'COMPLETED') {
      return res.status(400).json({ 
        error: 'Cannot review job that is not completed',
        currentStatus: job.status
      });
    }

    // Validation: Only customer can review the worker
    if (job.customerId !== reviewerId) {
      return res.status(403).json({ 
        error: 'Only the customer who created this job can submit a review' 
      });
    }

    // Validation: Job must have an assigned worker
    if (!job.workerId) {
      return res.status(400).json({ 
        error: 'Cannot review job with no assigned worker' 
      });
    }

    // Check for duplicate review
    const existingReview = await prisma.review.findUnique({
      where: {
        jobId_reviewerId: {
          jobId: parseInt(jobId),
          reviewerId: reviewerId
        }
      }
    });

    if (existingReview) {
      return res.status(409).json({ 
        error: 'You have already reviewed this job' 
      });
    }

    // Create the review
    const review = await prisma.review.create({
      data: {
        rating: parseInt(rating),
        comment: comment || null,
        jobId: parseInt(jobId),
        reviewerId: reviewerId,
        revieweeId: job.workerId
      },
      include: {
        reviewer: {
          select: { fullName: true, email: true }
        },
        reviewee: {
          select: { fullName: true, email: true }
        },
        job: {
          select: { title: true, status: true }
        }
      }
    });
    const worker = await prisma.user.findUnique({
  where: { id: job.workerId },
  select: { averageRating: true, totalReviews: true }
});

const newTotalReviews = worker.totalReviews + 1;
const newAverageRating = 
  ((worker.averageRating * worker.totalReviews) + parseInt(rating)) / newTotalReviews;

await prisma.user.update({
  where: { id: job.workerId },
  data: {
    averageRating: newAverageRating,
    totalReviews: newTotalReviews
  }
});
    res.status(201).json({
      message: 'Review submitted successfully',
      review
    });

  } catch (error) {
    console.error('Error creating review:', error);
    res.status(500).json({ 
      error: 'Failed to submit review',
      details: error.message 
    });
  }
};

/**
 * GET /api/reviews/worker/:workerId
 * Get all reviews for a specific worker
 */
exports.getWorkerReviews = async (req, res) => {
  try {
    const { workerId } = req.params;

    const reviews = await prisma.review.findMany({
      where: { 
        revieweeId: parseInt(workerId) 
      },
      include: {
        reviewer: {
          select: { fullName: true, avatarUrl: true }
        },
        job: {
          select: { title: true, category: true }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    });

    // Calculate average rating
    const totalRating = reviews.reduce((sum, review) => sum + review.rating, 0);
    const averageRating = reviews.length > 0 ? (totalRating / reviews.length).toFixed(1) : 0;

    res.json({
      averageRating: parseFloat(averageRating),
      totalReviews: reviews.length,
      reviews
    });

  } catch (error) {
    console.error('Error fetching worker reviews:', error);
    res.status(500).json({ 
      error: 'Failed to fetch reviews',
      details: error.message 
    });
  }
};

/**
 * GET /api/reviews/job/:jobId
 * Get review for a specific job (if exists)
 */
exports.getJobReview = async (req, res) => {
  try {
    const { jobId } = req.params;

    const review = await prisma.review.findFirst({
      where: { 
        jobId: parseInt(jobId) 
      },
      include: {
        reviewer: {
          select: { fullName: true, avatarUrl: true }
        },
        reviewee: {
          select: { fullName: true }
        }
      }
    });

    if (!review) {
      return res.status(404).json({ error: 'No review found for this job' });
    }

    res.json(review);

  } catch (error) {
    console.error('Error fetching job review:', error);
    res.status(500).json({ 
      error: 'Failed to fetch review',
      details: error.message 
    });
  }
};