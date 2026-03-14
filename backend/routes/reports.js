const router = require('express').Router();
const ctrl = require('../controllers/reportController');
const { authenticate, authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.post('/', authenticate, authorize('doctor', 'admin'), upload.single('file'), ctrl.uploadReport);
router.get('/my', authenticate, authorize('patient'), ctrl.getPatientReports);
router.get('/all', authenticate, authorize('admin'), ctrl.getAllReports);
router.get('/:id/download', authenticate, ctrl.downloadReport);

module.exports = router;
