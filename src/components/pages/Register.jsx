import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { db } from "../../services/database";
// 1. IMPORT LOGO AGROMART
import logoAgromart from "../../assets/logo_agromart.png"; 

function Register({ showNotification, updateUser }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const result = await db.registerUser(
      formData.name,
      formData.email,
      formData.phone,
      formData.password
    );

    if (result.success) {
      showNotification(
        `Registrasi berhasil! Selamat datang, ${result.user.name}`
      );
      updateUser();
      setTimeout(() => {
        navigate("/");
      }, 1500);
    } else {
      showNotification(result.message, "error");
    }
  };

  return (
    <section className="container mx-auto p-6 flex items-center justify-center min-h-[80vh]">
      <div className="flex flex-col md:flex-row items-center gap-12">
        
        {/* BAGIAN KIRI: LOGO (SUDAH DIGANTI) */}
        <div className="w-48 h-48 md:w-64 md:h-64 rounded-full border-4 border-agro-green bg-white flex items-center justify-center overflow-hidden shadow-lg p-2">
           {/* Ganti ikon daun dengan Image Logo */}
           <img 
            src={logoAgromart} 
            alt="Logo Sayang Agromart" 
            className="w-full h-full object-contain"
          />
        </div>

        {/* BAGIAN KANAN: FORM REGISTER */}
        <div className="bg-gradient-to-b from-green-200 via-agro-card-green to-agro-green p-8 rounded-[2rem] shadow-2xl w-full max-w-sm text-center relative">
          <h2 className="font-serif text-2xl font-bold mb-6 text-black/80 tracking-widest">
            DAFTAR
          </h2>

          <form onSubmit={handleSubmit} className="space-y-3">
            <input
              type="text"
              id="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Nama lengkap"
              className="w-full px-4 py-3 rounded-xl border-none focus:outline-none focus:ring-2 focus:ring-green-700 text-sm"
              required
            />
            <input
              type="email"
              id="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email"
              className="w-full px-4 py-3 rounded-xl border-none focus:outline-none focus:ring-2 focus:ring-green-700 text-sm"
              required
            />
            <input
              type="tel"
              id="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Telepon"
              className="w-full px-4 py-3 rounded-xl border-none focus:outline-none focus:ring-2 focus:ring-green-700 text-sm"
              required
            />
            <input
              type="password"
              id="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Password"
              className="w-full px-4 py-3 rounded-xl border-none focus:outline-none focus:ring-2 focus:ring-green-700 text-sm"
              required
            />

            <button
              type="submit"
              className="bg-green-100/80 hover:bg-white text-black font-bold py-2 px-10 rounded-full mt-6 shadow-lg transition w-full"
            >
              Daftar
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Register;