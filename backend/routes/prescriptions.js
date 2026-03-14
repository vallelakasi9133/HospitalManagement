const router = require('express').Router();
const ctrl = require('../controllers/prescriptionController');
const { authenticate, authorize } = require('../middleware/auth');

router.post('/', authenticate, authorize('doctor'), ctrl.createPrescription);
router.get('/my', authenticate, authorize('patient'), ctrl.getPatientPrescriptions);
router.get('/appointment/:appointmentId', authenticate, ctrl.getPrescriptionsByAppointment);

module.exports = router;
