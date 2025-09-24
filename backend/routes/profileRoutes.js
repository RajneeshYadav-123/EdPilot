const express = require('express');

const router = express.Router();

const {getQual, postQual, updateQual} = require('../controllers/qualController')

router.post('/edit/:userId',postQual);
router.get('/view/:userId',getQual);
router.put('/update/:userId',updateQual);

module.exports = router;