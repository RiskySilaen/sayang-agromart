// backend/routes/auth.js
const express = require('express');
const router = express.Router();
const prisma = require('../db');

// --- REGISTER ---
router.post('/register', async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;

    // Cek email kembar
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return res.status(400).json({ success: false, message: 'Email sudah terdaftar' });
    }

    // Buat user
    const user = await prisma.user.create({
      data: { name, email, phone, password },
    });
    
    res.json({ success: true, user });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Gagal mendaftar' });
  }
});

// --- LOGIN ---
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    const user = await prisma.user.findUnique({
      where: { email },
    });

    // Cek password manual (sederhana)
    if (user && user.password === password) {
      res.json({ success: true, user });
    } else {
      res.status(401).json({ success: false, message: 'Email atau password salah' });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: 'Terjadi kesalahan server' });
  }
});

module.exports = router;