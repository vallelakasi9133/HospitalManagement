const router = require('express').Router();
const ctrl = require('../controllers/doctorController');
const { authenticate, authorize } = require('../middleware/auth');

router.get('/', ctrl.getAllDoctors);
router.get('/profile', authenticate, authorize('doctor'), ctrl.getDoctorProfile);
router.get('/:id', ctrl.getDoctorById);
router.post('/', authenticate, authorize('admin'), ctrl.createDoctor);
router.put('/:id', authenticate, authorize('admin'), ctrl.updateDoctor);
router.delete('/:id', authenticate, authorize('admin'), ctrl.deleteDoctor);

module.exports = router;
