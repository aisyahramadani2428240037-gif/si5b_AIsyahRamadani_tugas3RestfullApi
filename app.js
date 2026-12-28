require('dotenv').config();

const express = require('express');
const app = express();
const PORT = 3000;
const mongoose = require('mongoose');
const cors = require('cors');

const authRoutes = require('./routes/authRoutes');
const orangTuaRoutes = require('./routes/OrangTuaRoutes');
const toddlerRoutes = require('./routes/toddlerRoutes');

if (!process.env.JWT_SECRET) {
  console.error('JWT_SECRET belum diisi di .env');
  process.exit(1);
}

app.use(cors({
  origin: process.env.CORS_ORIGIN || '*'
}));

// Middleware untuk membaca JSON
app.use(express.json({
  strict: true
}));

// Memastikan req.body selalu berupa objek
app.use((req, res, next) => {
  req.body ??= {};
  next();
});

// Middleware penanganan format JSON yang salah
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      message: 'Format JSON tidak valid'
    });
  }
  next(err);
});

// Halaman utama
app.get('/', (req, res) => {
  res.send('Server Express.js berjalan!');
});

// Daftarkan routes
app.use('/auth', authRoutes);
app.use('/toddler', toddlerRoutes);
app.use('/orangtua', orangTuaRoutes);

// Koneksi MongoDB
mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('Terhubung ke MongoDB');
    app.listen(PORT, () => {
      console.log(`Server berjalan di http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Gagal terhubung:', err.message);
    process.exit(1);
  });
