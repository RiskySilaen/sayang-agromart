// backend/routes/contact.js
const express = require('express');
const router = express.Router();
const prisma = require('../db');

router.post('/', async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;
    
    // Validasi
    if (!name || !email || !message) {
      return res.status(400).json({ success: false, message: 'Data tidak lengkap' });
    }

    // Simpan ke database
    const newContact = await prisma.contact.create({
      data: {
        name,
        email,
        phone: phone || "",
        message,
      },
    });
    
    res.json({ success: true, data: newContact });
  } catch (error) {
    console.error("Contact Error:", error);
    res.status(500).json({ success: false, message: 'Gagal mengirim pesan' });
  }
});

module.exports = router;