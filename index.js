const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// --- DAFTARKAN ROUTES DI SINI ---
const productRoutes = require('./routes/products');
const authRoutes = require('./routes/auth');
const contactRoutes = require('./routes/contact');
// const contactRoutes = require('./routes/contact'); // Nanti kita buat ini

// Gunakan routes
app.use('/api/products', productRoutes);
app.use('/api', authRoutes); // Jadi nanti panggilnya: /api/login atau /api/register
app.use('/api/contact', contactRoutes);
// -------------------------------

app.get('/', (req, res) => {
  res.send('Server Agromart Berjalan Lancar! 🚀');
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});