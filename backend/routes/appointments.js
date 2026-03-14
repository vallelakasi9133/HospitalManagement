const router = require('express').Router();
const ctrl = require('../controllers/appointmentController');
const { authenticate, authorize } = require('../middleware/auth');

router.post('/', authenticate, authorize('patient'), ctrl.bookAppointment);
router.get('/my', authenticate, authorize('patient'), ctrl.getPatientAppointments);
router.get('/doctor', authenticate, authorize('doctor'), ctrl.getDoctorAppointments);
router.get('/all', authenticate, authorize('admin'), ctrl.getAllAppointments);
router.put('/:id/status', authenticate, authorize('doctor', 'admin'), ctrl.updateAppointmentStatus);
router.put('/:id/cancel', authenticate, ctrl.cancelAppointment);

module.exports = router;
