const express = require('express');
const router = express.Router();
const doctorController = require('../controllers/doctorController');


const { protect } = require('../middleware/authMiddleware');
const { authorizeDoctor } = require('../middleware/roleMiddleware');


router.get('/', doctorController.getApprovedDoctors);
router.get('/:id', doctorController.getDoctorById);


router.get('/me/profile', protect, authorizeDoctor, doctorController.getMyProfile);
router.put('/me/profile', protect, authorizeDoctor, doctorController.upsertMyProfile);

router.get('/me/services', protect, authorizeDoctor, doctorController.getMyServices);
router.post('/me/services', protect, authorizeDoctor, doctorController.addService);
router.delete('/me/services/:id', protect, authorizeDoctor, doctorController.deleteService);

router.get('/me/availability', protect, authorizeDoctor, doctorController.getMyAvailability);
router.post('/me/availability', protect, authorizeDoctor, doctorController.addAvailability);

module.exports = router;