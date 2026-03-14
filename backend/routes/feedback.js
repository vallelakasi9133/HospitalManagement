const router = require('express').Router();
const ctrl = require('../controllers/feedbackController');
const { authenticate, authorize } = require('../middleware/auth');

router.post('/', authenticate, authorize('patient'), ctrl.submitFeedback);
router.get('/doctor/:doctorId', ctrl.getDoctorFeedback);
router.get('/stats', authenticate, authorize('admin'), ctrl.getAdminStats);

module.exports = router;
