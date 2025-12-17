// backend/routes/products.js
const express = require('express');
const router = express.Router();
const prisma = require('../db'); // Import koneksi database yang tadi kita buat

// 1. GET: Ambil Semua Produk
router.get('/', async (req, res) => {
  try {
    const products = await prisma.product.findMany({
      orderBy: { id: 'desc' }
    });
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: 'Gagal mengambil data produk' });
  }
});

// 2. POST: Tambah Produk Baru
router.post('/', async (req, res) => {
  try {
    const { name, price, category, stock, image } = req.body;
    
    // Validasi sederhana
    if (!name || !price || !category) {
      return res.status(400).json({ success: false, message: 'Data tidak lengkap' });
    }

    const newProduct = await prisma.product.create({
      data: {
        name,
        price: parseFloat(price),
        category,
        stock: parseInt(stock),
        rating: 4.5, // Default rating
        image: image || "",
      },
    });

    res.status(201).json({ success: true, product: newProduct });
  } catch (error) {
    console.error("Error tambah produk:", error);
    res.status(500).json({ success: false, message: 'Gagal menambah produk' });
  }
});

// 3. DELETE: Hapus Produk
router.delete('/', async (req, res) => {
  try {
    const { id } = req.body;
    
    if (!id) {
      return res.status(400).json({ success: false, message: 'ID produk diperlukan' });
    }

    await prisma.product.delete({
      where: { id: Number(id) },
    });

    res.json({ success: true, message: 'Produk berhasil dihapus' });
  } catch (error) {
    console.error("Error hapus produk:", error);
    res.status(500).json({ success: false, message: 'Gagal menghapus produk' });
  }
});

module.exports = router;