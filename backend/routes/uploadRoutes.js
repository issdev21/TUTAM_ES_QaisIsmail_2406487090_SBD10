const express = require('express');
const router = express.Router();
const upload = require('../middleware/uploadMiddleware');
const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, upload.single('receipt'), (req, res) => {
  res.send(`/${req.file.path}`);
});

module.exports = router;