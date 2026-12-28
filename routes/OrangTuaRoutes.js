const express = require('express');
const router = express.Router();

const orangTuaController = require('../controllers/OrangTuaController');
const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');

// Admin dan User boleh melihat data orang tua
router.get(
  '/',
  authMiddleware,
  orangTuaController.getAll
);

// Hanya Admin yang boleh menambah data orang tua
router.post(
  '/',
  authMiddleware,
  roleMiddleware('admin'),
  orangTuaController.create
);

// Hanya Admin yang boleh mengubah data orang tua
router.patch(
  '/:id',
  authMiddleware,
  roleMiddleware('admin'),
  orangTuaController.update
);

// Hanya Admin yang boleh menghapus data orang tua
router.delete(
  '/:id',
  authMiddleware,
  roleMiddleware('admin'),
  orangTuaController.remove
);

module.exports = router;
