const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

/**
 * GET /api/dashboard/summary
 * Get dashboard summary with role-based statistics
 */
exports.getDashboardSummary = async (req, res) => {
  try {
    const userId = req.user.userId;

    // Get user to determine role
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        fullName: true,
        email: true,
        role: true,
        averageRating: true,
        totalReviews: true,
        isVerified: true,
        verificationStatus: true
      }
    });

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    let summary = {
      user: {
        fullName: user.fullName,
        email: user.email,
        role: user.role
      }
    };

    // Role-based statistics
    if (user.role === 'CUSTOMER') {
      // Customer Dashboard Statistics
      const activeJobs = await prisma.serviceRequest.count({
        where: {
          customerId: userId,
          status: { in: ['PENDING', 'ASSIGNED', 'IN_PROGRESS'] }
        }
      });

      const upcomingJobs = await prisma.serviceRequest.count({
        where: {
          customerId: userId,
          status: { in: ['ASSIGNED', 'IN_PROGRESS'] },
          scheduledDate: { gte: new Date() }
        }
      });

      const completedJobs = await prisma.serviceRequest.count({
        where: {
          customerId: userId,
          status: 'COMPLETED'
        }
      });

      const cancelledJobs = await prisma.serviceRequest.count({
        where: {
          customerId: userId,
          status: 'CANCELLED'
        }
      });

      // Get recent active jobs
      const recentActiveJobs = await prisma.serviceRequest.findMany({
        where: {
          customerId: userId,
          status: { in: ['PENDING', 'ASSIGNED', 'IN_PROGRESS'] }
        },
        take: 3,
        orderBy: { createdAt: 'desc' },
        include: {
          worker: {
            select: {
              id: true,
              fullName: true,
              phone: true,
              averageRating: true,
              totalReviews: true
            }
          }
        }
      });

      // Get next scheduled job
      const nextScheduledJob = await prisma.serviceRequest.findFirst({
        where: {
          customerId: userId,
          status: { in: ['ASSIGNED', 'IN_PROGRESS'] },
          scheduledDate: { gte: new Date() }
        },
        orderBy: { scheduledDate: 'asc' },
        include: {
          worker: {
            select: {
              fullName: true,
              phone: true,
              averageRating: true
            }
          }
        }
      });

      summary.customer = {
        activeJobs,
        upcomingJobs,
        completedJobs,
        cancelledJobs,
        totalJobs: activeJobs + completedJobs + cancelledJobs,
        recentActiveJobs,
        nextScheduledJob
      };

    } else if (user.role === 'WORKER') {
      // Worker Dashboard Statistics
      const activeJobs = await prisma.serviceRequest.count({
        where: {
          workerId: userId,
          status: { in: ['ASSIGNED', 'IN_PROGRESS'] }
        }
      });

      const upcomingJobs = await prisma.serviceRequest.count({
        where: {
          workerId: userId,
          status: { in: ['ASSIGNED', 'IN_PROGRESS'] },
          scheduledDate: { gte: new Date() }
        }
      });

      const completedJobs = await prisma.serviceRequest.count({
        where: {
          workerId: userId,
          status: 'COMPLETED'
        }
      });

      // Get current job (IN_PROGRESS)
      const currentJob = await prisma.serviceRequest.findFirst({
        where: {
          workerId: userId,
          status: 'IN_PROGRESS'
        },
        include: {
          customer: {
            select: {
              fullName: true,
              phone: true,
              email: true
            }
          }
        }
      });

      // Get next scheduled job
      const nextScheduledJob = await prisma.serviceRequest.findFirst({
        where: {
          workerId: userId,
          status: 'ASSIGNED',
          scheduledDate: { gte: new Date() }
        },
        orderBy: { scheduledDate: 'asc' },
        include: {
          customer: {
            select: {
              fullName: true,
              phone: true
            }
          }
        }
      });

      // Get pending jobs nearby count (example: within default radius)
      const pendingJobsCount = await prisma.serviceRequest.count({
        where: {
          status: 'PENDING'
        }
      });

      // Worker rating info
      const ratingInfo = {
        averageRating: user.averageRating,
        totalReviews: user.totalReviews,
        verificationStatus: user.verificationStatus,
        isVerified: user.isVerified
      };

      // Get recent reviews
      const recentReviews = await prisma.review.findMany({
        where: {
          revieweeId: userId
        },
        take: 3,
        orderBy: { createdAt: 'desc' },
        include: {
          reviewer: {
            select: { fullName: true, avatarUrl: true }
          },
          job: {
            select: { title: true, category: true }
          }
        }
      });

      summary.worker = {
        activeJobs,
        upcomingJobs,
        completedJobs,
        totalJobsCompleted: completedJobs,
        currentJob,
        nextScheduledJob,
        pendingJobsAvailable: pendingJobsCount,
        rating: ratingInfo,
        recentReviews
      };
    }

    // Unread notifications count (common for both roles)
    const unreadNotifications = await prisma.notification.count({
      where: {
        userId: userId,
        isRead: false
      }
    });

    summary.unreadNotifications = unreadNotifications;

    res.json(summary);

  } catch (error) {
    console.error('Error fetching dashboard summary:', error);
    res.status(500).json({ 
      error: 'Failed to fetch dashboard summary',
      details: error.message 
    });
  }
};