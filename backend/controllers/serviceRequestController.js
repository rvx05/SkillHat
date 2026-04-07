const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

exports.createServiceRequest = async (req, res) => {
  try {
    const { title, description, category, latitude, longitude, address, scheduledDate } = req.body;
    
    const userId = req.user.userId;

    if (!title || !category || !latitude || !longitude) {
      return res.status(400).json({ error: 'Title, category, and location are required.' });
    }

    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (user.role !== 'CUSTOMER') {
      return res.status(403).json({ error: 'Only customers can create service requests.' });
    }

    const jobDate = scheduledDate ? new Date(scheduledDate) : new Date();

    const newRequest = await prisma.serviceRequest.create({
      data: {
        title,
        description: description || '',
        category,
        latitude: parseFloat(latitude),
        longitude: parseFloat(longitude),
        address: address || 'Pinned Location',
        scheduledDate: jobDate,
        status: 'PENDING',
        customerId: userId
      }
    });

    res.status(201).json({
      message: 'Service Request created successfully',
      data: newRequest
    });

  } catch (error) {
    console.error('Error creating service request:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

exports.getNearbyRequests = async (req, res) => {
  try {
    const { lat, lng, radius = 10 } = req.query;

    if (!lat || !lng) {
      return res.status(400).json({ error: 'Latitude and Longitude are required' });
    }

    const jobs = await prisma.$queryRaw`
      SELECT 
        id, title, description, category, latitude, longitude, "scheduledDate",
        ( 6371 * acos( cos( radians(${parseFloat(lat)}) ) * cos( radians( latitude ) ) 
        * cos( radians( longitude ) - radians(${parseFloat(lng)}) ) + sin( radians(${parseFloat(lat)}) ) 
        * sin( radians( latitude ) ) ) ) AS distance 
      FROM "ServiceRequest"
      WHERE status = 'PENDING'
      ORDER BY distance ASC
    `;
    
    const nearbyJobs = jobs.filter(job => job.distance <= parseFloat(radius));

    res.json(nearbyJobs);
  } catch (error) {
    console.error('Error fetching nearby jobs:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

exports.acceptRequest = async (req, res) => {
  const { id } = req.params;
  const workerId = req.user.userId;

  try {
    const user = await prisma.user.findUnique({ where: { id: workerId } });
    if (user.role !== 'WORKER') {
      return res.status(403).json({ error: 'Only workers can accept jobs.' });
    }

    const job = await prisma.$transaction(async (tx) => {
      const existingJob = await tx.serviceRequest.findUnique({
        where: { id: parseInt(id) }
      });

      if (!existingJob) {
        throw new Error('Job not found');
      }

      if (existingJob.status !== 'PENDING') {
        throw new Error('This job has already been taken by another worker.');
      }

      return await tx.serviceRequest.update({
        where: { id: parseInt(id) },
        data: {
          status: 'ASSIGNED',
          workerId: workerId
        }
      });
    });

    res.json({ message: 'Job Accepted!', job });

  } catch (error) {
    console.error('Error accepting job:', error);
    if (error.message === 'This job has already been taken by another worker.') {
      return res.status(409).json({ error: error.message }); // 409 Conflict
    }
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

exports.updateJobStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body; 
  const userId = req.user.userId;

  try {
    const job = await prisma.serviceRequest.findUnique({
      where: { id: parseInt(id) }
    });

    if (!job) return res.status(404).json({ error: 'Job not found' });

    if (job.workerId !== userId) {
      return res.status(403).json({ error: 'You are not assigned to this job.' });
    }

    const now = new Date();
    const scheduledDate = new Date(job.scheduledDate);

    if (status === 'COMPLETED') {
      if (now < scheduledDate) {
        return res.status(400).json({
          error: 'You can only mark this job completed after its scheduled date has passed.',
          scheduledDate: job.scheduledDate
        });
      }

      if (job.status !== 'ASSIGNED' && job.status !== 'IN_PROGRESS') {
        return res.status(400).json({
          error: `Cannot complete job from ${job.status}`
        });
      }

      const updatedJob = await prisma.serviceRequest.update({
        where: { id: parseInt(id) },
        data: { status }
      });

      return res.json({ message: `Job status updated to ${status}`, job: updatedJob });
    }

    const validTransitions = {
      'PENDING': ['ASSIGNED', 'CANCELLED'], 
      'ASSIGNED': ['IN_PROGRESS', 'CANCELLED'],
      'IN_PROGRESS': ['COMPLETED', 'CANCELLED'],
      'COMPLETED': [],
      'CANCELLED': [] 
    };

    if (!validTransitions[job.status].includes(status)) {
      return res.status(400).json({ 
        error: `Cannot move status from ${job.status} to ${status}` 
      });
    }

    const updatedJob = await prisma.serviceRequest.update({
      where: { id: parseInt(id) },
      data: { status }
    });

    res.json({ message: `Job status updated to ${status}`, job: updatedJob });

  } catch (error) {
    console.error('Error updating status:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

exports.getUpcomingJobs = async (req, res) => {
  const userId = req.user.userId;

  try {
    const user = await prisma.user.findUnique({ where: { id: userId } });
    
    let whereClause = {
      status: { in: ['ASSIGNED', 'IN_PROGRESS'] },
      scheduledDate: { gte: new Date() }
    };

    if (user.role === 'WORKER') {
      whereClause.workerId = userId;
    } else {
      whereClause.customerId = userId;
    }

    const jobs = await prisma.serviceRequest.findMany({
      where: whereClause,
      orderBy: {
        scheduledDate: 'asc'
      },
      include: {
        customer: { select: { fullName: true, phone: true } },
        worker: { select: { fullName: true, phone: true } }
      }
    });

    res.json(jobs); 
  } catch (error) {
    console.error('Error fetching upcoming jobs:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

exports.getMyJobs = async (req, res) => {
  const userId = req.user.userId;

  try {
    const user = await prisma.user.findUnique({ where: { id: userId } });

    const whereClause = user.role === 'WORKER'
      ? { workerId: userId }
      : { customerId: userId };

    const jobs = await prisma.serviceRequest.findMany({
      where: whereClause,
      orderBy: {
        createdAt: 'desc'
      },
      include: {
        customer: { select: { fullName: true, phone: true } },
        worker: { select: { fullName: true, phone: true } }
      }
    });

    res.json(jobs);
  } catch (error) {
    console.error('Error fetching my jobs:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

/**
 * GET /api/service-requests/history
 * Get user's job history (completed and cancelled jobs)
 */
exports.getJobHistory = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { status } = req.query; // Optional filter: 'COMPLETED', 'CANCELLED', or 'all'

    // Get user to determine role
    const user = await prisma.user.findUnique({
      where: { id: userId }
    });

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Build where clause based on role
    let whereClause = {};

    if (user.role === 'WORKER') {
      whereClause.workerId = userId;
    } else if (user.role === 'CUSTOMER') {
      whereClause.customerId = userId;
    }

    // Filter by status if provided
    if (status && status !== 'all') {
      if (status === 'COMPLETED' || status === 'CANCELLED') {
        whereClause.status = status;
      } else {
        return res.status(400).json({ 
          error: 'Invalid status filter. Use COMPLETED, CANCELLED, or all' 
        });
      }
    } else {
      // Default: show both completed and cancelled
      whereClause.status = {
        in: ['COMPLETED', 'CANCELLED']
      };
    }

    // Fetch job history
    const jobs = await prisma.serviceRequest.findMany({
      where: whereClause,
      include: {
        customer: {
          select: {
            id: true,
            fullName: true,
            email: true,
            phone: true,
            avatarUrl: true
          }
        },
        worker: {
          select: {
            id: true,
            fullName: true,
            email: true,
            phone: true,
            avatarUrl: true,
            averageRating: true,
            totalReviews: true
          }
        },
        reviews: {
          include: {
            reviewer: {
              select: { fullName: true }
            }
          }
        }
      },
      orderBy: {
        updatedAt: 'desc' // Newest first (when job was last updated/completed)
      }
    });

    res.json({
      total: jobs.length,
      jobs
    });

  } catch (error) {
    console.error('Error fetching job history:', error);
    res.status(500).json({ 
      error: 'Failed to fetch job history',
      details: error.message 
    });
  }
};
/**
 * PUT /api/service-requests/:id/cancel
 * Cancel a job request (only if PENDING or ASSIGNED)
 */
exports.cancelJob = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.userId;

    // Find the job
    const job = await prisma.serviceRequest.findUnique({
      where: { id: parseInt(id) },
      include: {
        customer: { select: { id: true, fullName: true } },
        worker: { select: { id: true, fullName: true } }
      }
    });

    if (!job) {
      return res.status(404).json({ error: 'Job not found' });
    }

    // Authorization: Only the customer who created the job can cancel it
    if (job.customerId !== userId) {
      return res.status(403).json({ 
        error: 'You are not authorized to cancel this job' 
      });
    }

    // Validation: Cannot cancel if job is already IN_PROGRESS or COMPLETED
    if (job.status === 'IN_PROGRESS') {
      return res.status(400).json({ 
        error: 'Cannot cancel job that is already in progress',
        currentStatus: job.status
      });
    }

    if (job.status === 'COMPLETED') {
      return res.status(400).json({ 
        error: 'Cannot cancel a completed job',
        currentStatus: job.status
      });
    }

    if (job.status === 'CANCELLED') {
      return res.status(400).json({ 
        error: 'Job is already cancelled',
        currentStatus: job.status
      });
    }

    // Update job status to CANCELLED
    const cancelledJob = await prisma.serviceRequest.update({
      where: { id: parseInt(id) },
      data: { status: 'CANCELLED' }
    });

    // Create notification for worker if job was already assigned
    if (job.workerId) {
      await prisma.notification.create({
        data: {
          userId: job.workerId,
          jobId: job.id,
          message: `Job "${job.title}" has been cancelled by the customer`
        }
      });
    }

    res.json({
      message: 'Job cancelled successfully',
      job: cancelledJob
    });

  } catch (error) {
    console.error('Error cancelling job:', error);
    res.status(500).json({ 
      error: 'Failed to cancel job',
      details: error.message 
    });
  }
};