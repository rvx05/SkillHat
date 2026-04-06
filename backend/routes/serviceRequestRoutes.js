const express = require('express');
const router = express.Router();
const serviceRequestController = require('../controllers/serviceRequestController');
const authenticateToken = require('../middleware/authMiddleware'); // Ensure path is correct

router.use(authenticateToken);

router.post('/', serviceRequestController.createServiceRequest);

router.get('/nearby', serviceRequestController.getNearbyRequests);

router.put('/:id/accept', serviceRequestController.acceptRequest);

router.put('/:id/status', serviceRequestController.updateJobStatus);

router.get('/upcoming', serviceRequestController.getUpcomingJobs);

router.get('/my', serviceRequestController.getMyJobs);

router.get('/history', serviceRequestController.getJobHistory);

router.put('/:id/cancel', serviceRequestController.cancelJob);


module.exports = router;

