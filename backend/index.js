 
const express = require("express");
const cors = require("cors");
const app = express();
const PORT = process.env.PORT || 5000;

const authRoutes = require('./routes/auth');
const loginRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const serviceRequestRoutes = require('./routes/serviceRequestRoutes'); 
const notificationRoutes = require('./routes/notifications');
const reviewRoutes = require('./routes/reviewRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');
const startReminderService = require('./cron/reminderJob');

// Middleware
app.use(cors());
app.use(express.json()); // Allows us to parse JSON in requests

app.use('/api/auth', authRoutes);
app.use('/api/auth', loginRoutes);
app.use('/api/users', userRoutes);
app.use('/api/service-requests', serviceRequestRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/dashboard', dashboardRoutes);

// Start the Background Job
startReminderService();

// Basic Route
app.get("/", (req, res) => {
  res.json({ message: "SkillHat Backend is working" });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});