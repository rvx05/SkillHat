const cron = require('node-cron');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const startReminderService = () => {
  cron.schedule('* * * * *', async () => {
    console.log('--- ⏰ Checking for upcoming reminders ---');

    try {
      const twentyFourHoursFromNow = new Date(Date.now() + 24 * 60 * 60 * 1000);

      const jobs = await prisma.serviceRequest.findMany({
        where: {
          status: 'ASSIGNED',
          reminderSent: false,
          scheduledDate: {
            lte: twentyFourHoursFromNow,
            gte: new Date() 
          }
        },
        include: {
          customer: { select: { email: true, fullName: true } },
          worker: { select: { email: true, fullName: true } }
        }
      });

      if (jobs.length === 0) {
        console.log('No reminders to send.');
        return;
      }

    for (const job of jobs) {
      await prisma.notification.create({
        data: {
          userId: job.customerId,
          message: `REMINDER: Your service '${job.title}' is scheduled for ${job.scheduledDate.toLocaleTimeString()}`
        }
      });
    
      await prisma.notification.create({
        data: {
          userId: job.workerId,
          message: `REMINDER: You have a job '${job.title}' at ${job.address} soon!`
        }
      });
    
      await prisma.serviceRequest.update({
        where: { id: job.id },
        data: { reminderSent: true }
      });
    }

    } catch (error) {
      console.error('Error in reminder cron job:', error);
    }
  });
};

module.exports = startReminderService;