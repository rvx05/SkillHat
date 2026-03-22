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