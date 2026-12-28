
const express = require('express');
const router = express.Router();

const c = require('../controllers/toddlerController');
const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');

// GET semua data balita (Admin dan User)
router.get('/', authMiddleware, c.getAll);

// GET detail balita (Admin dan User)
router.get('/:id', authMiddleware, c.getById);

// POST tambah balita (Admin dan User)
router.post('/', authMiddleware, c.create);

// PATCH ubah balita (Admin saja)
router.patch('/:id', authMiddleware, roleMiddleware('admin'), c.update);

// DELETE hapus balita (Admin saja)
router.delete('/:id', authMiddleware, roleMiddleware('admin'), c.remove);

module.exports = router;
