const express = require('express');
const router = express.Router();
const { registerUniversity,
    authenticateUniversity,
    fetchUniversityDetails } = require('../controllers/uniController');

router.post('/auth/signup', registerUniversity);
router.post('/auth/ulogin', authenticateUniversity);
router.get('/university/details', fetchUniversityDetails);

module.exports = router;