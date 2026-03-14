const router = require('express').Router();
const ctrl = require('../controllers/patientController');
const { authenticate, authorize } = require('../middleware/auth');

router.get('/', authenticate, authorize('admin', 'doctor'), ctrl.getAllPatients);
router.get('/me', authenticate, authorize('patient'), ctrl.getMyProfile);
router.put('/me', authenticate, authorize('patient'), ctrl.updatePatientProfile);
router.get('/:id', authenticate, authorize('admin', 'doctor'), ctrl.getPatientById);

module.exports = router;
