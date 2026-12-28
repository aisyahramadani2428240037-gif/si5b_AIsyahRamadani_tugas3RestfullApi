const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/userModel');
const { errorHttp } = require('../middlewares/errorHandler');

const SALT_ROUNDS = 10;
const PASSWORD_MIN = 8;
const PASSWORD_MAKS_BYTE = 72;

// REGISTER
exports.register = async (req, res) => {
  const { username, password } = req.body;

  if (typeof password !== 'string' || password.length < PASSWORD_MIN) {
    throw errorHttp(400, `password wajib diisi, minimal ${PASSWORD_MIN} karakter`);
  }

  if (Buffer.byteLength(password) > PASSWORD_MAKS_BYTE) {
    throw errorHttp(400, `password maksimal ${PASSWORD_MAKS_BYTE} byte`);
  }

  const hashed = await bcrypt.hash(password, SALT_ROUNDS);
  const user = await User.create({ username, password: hashed });

  res.status(201).json({
    id: user._id,
    username: user.username
  });
};

// LOGIN
exports.login = async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    throw errorHttp(400, 'Username dan password wajib diisi');
  }

  const user = await User.findOne({ username }).select('+password');

  // Pengecekan role dari database
  console.log('USERNAME:', user?.username);
  console.log('ROLE DARI DATABASE:', user?.role);

  if (!user) {
    throw errorHttp(401, 'Username atau password salah');
  }

  const cocok = await bcrypt.compare(password, user.password);

  if (!cocok) {
    throw errorHttp(401, 'Username atau password salah');
  }

  const token = jwt.sign(
    {
      id: user._id,
      username: user.username,
      role: user.role
    },
    process.env.JWT_SECRET,
    {
      expiresIn: '1d'
    }
  );

  res.status(200).json({
    message: 'Login berhasil',
    token: token,
    user: {
      id: user._id,
      username: user.username,
      role: user.role
    }
  });
};

// CEK DATA PENGGUNA
exports.me = async (req, res) => {
  res.status(200).json({
    message: 'Data pengguna berhasil diambil',
    user: {
      id: req.user.id,
      username: req.user.username,
      role: req.user.role
    }
  });
};

// MENAMPILKAN SEMUA AKUN USER (KHUSUS ADMIN)
exports.getAllUsers = async (req, res) => {
  const users = await User.find()
    .select('username role createdAt')
    .sort({ createdAt: -1 });

  res.status(200).json({
    message: 'Data akun pengguna berhasil diambil',
    jumlah: users.length,
    data: users
  });
};
