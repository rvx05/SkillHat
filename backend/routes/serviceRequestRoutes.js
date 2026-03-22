const express = require('express');
const router = express.Router();
const serviceRequestController = require('../controllers/serviceRequestController');
const authenticateToken = require('../middleware/authMiddleware'); // Ensure path is correct

router.use(authenticateToken);

router.post('/', serviceRequestController.createServiceRequest);

module.exports = router;