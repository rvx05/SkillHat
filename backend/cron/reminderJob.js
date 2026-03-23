const cron = require('node-cron');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const createReminderNotifications = async () => {
  const now = new Date();
  const twentyFourHoursFromNow = new Date(now.getTime() + 24 * 60 * 60 * 1000);

  const jobs = await prisma.serviceRequest.findMany({
    where: {
      status: { in: ['ASSIGNED', 'IN_PROGRESS'] },
      reminderSent: false,
      scheduledDate: {
        lte: twentyFourHoursFromNow,
        gte: now,
      },
    },
    include: {
      customer: { select: { id: true, fullName: true } },
      worker: { select: { id: true, fullName: true } },
    },
  });

  if (jobs.length === 0) {
    console.log('No reminders to send.');
    return;
  }

  for (const job of jobs) {
    const scheduledText = new Date(job.scheduledDate).toLocaleString();

    await prisma.notification.create({
      data: {
        userId: job.customerId,
        message: `Reminder: Your service request "${job.title}" is scheduled for ${scheduledText}.`,
      },
    });

    if (job.workerId) {
      await prisma.notification.create({
        data: {
          userId: job.workerId,
          message: `Reminder: You have "${job.title}" scheduled for ${scheduledText}.`,
        },
      });
    }

    await prisma.serviceRequest.update({
      where: { id: job.id },
      data: { reminderSent: true },
    });
  }

  console.log(`Sent reminder notifications for ${jobs.length} job(s).`);
};

const startReminderService = () => {
  cron.schedule('* * * * *', async () => {
    console.log('--- ⏰ Checking for upcoming reminders ---');

    try {
      await createReminderNotifications();

    } catch (error) {
      console.error('Error in reminder cron job:', error);
    }
  });
};

module.exports = startReminderService;