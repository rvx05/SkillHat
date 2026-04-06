const express = require('express');
const router = express.Router();
const dashboardController = require('../controllers/dashboardController');
const authenticateToken = require('../middleware/authMiddleware');

// Apply authentication to all routes
router.use(authenticateToken);

// Get dashboard summary
router.get('/summary', dashboardController.getDashboardSummary);

module.exports = router;