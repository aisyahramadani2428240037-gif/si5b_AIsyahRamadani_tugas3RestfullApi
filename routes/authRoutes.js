const express = require('express');
const router = express.Router();

const c = require('../controllers/authController');
const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');

router.post('/register', c.register);
router.post('/login', c.login);
router.get('/me', authMiddleware, c.me);

// Menampilkan semua akun user (khusus Admin)
router.get(
  '/users',
  authMiddleware,
  roleMiddleware('admin'),
  c.getAllUsers
);

module.exports = router;
