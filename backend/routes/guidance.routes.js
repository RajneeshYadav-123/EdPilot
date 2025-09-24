const express = require('express');
const { generateTest, submitTest, findCollegesForRecommendation } = require('../controllers/guidance.controller');
const router = express.Router();

router.post('/generate-test', generateTest);
router.post('/submit-test', submitTest);


module.exports = router;
