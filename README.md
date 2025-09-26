# Chatbot 🤖

Proyek **Chatbot** ini adalah aplikasi web chatbot interaktif dengan **React** sebagai frontend dan **Supabase** sebagai backend.  
Aplikasi ini juga terintegrasi dengan **DeepSeek API (via OpenRouter)** untuk pemrosesan percakapan berbasis AI.

---

## ✨ Fitur

- 🔑 **Autentikasi** pengguna menggunakan Supabase Auth (Login & Registrasi).
- 💬 **Chatbot interaktif** dengan API DeepSeek (OpenRouter).
- 📱 **UI responsif** menggunakan React + Tailwind CSS.
- 🗂️ **Riwayat percakapan** tersimpan di database Supabase.
- ⚡ Realtime update & notifikasi percakapan baru.
- 🚀 Deploy mudah ke **Vercel** atau **Netlify**.

---

## 📦 Teknologi yang Digunakan

- **React** (Frontend)  
- **Tailwind CSS** (UI Styling)  
- **Supabase** (Backend, Database, Auth)  
- **DeepSeek API via OpenRouter** (AI Chatbot Engine)  
- **Vite** (Build Tool)  

---

## ⚙️ Instalasi & Setup

1. **Clone repository**
   ```bash
   git clone https://github.com/hajrian/Chatbot.git
   cd Chatbot
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Buat file `.env` di root project**
   ```env
   VITE_SUPABASE_URL=your-supabase-url
   VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
   VITE_OPENROUTER_API_KEY=your-deepseek-api-key
   ```

4. **Jalankan project secara lokal**
   ```bash
   npm run dev
   ```

5. **Akses di browser**
   ```
   http://localhost:5173
   ```

---

## 🚀 Deploy

- **Vercel:**  
  Hubungkan repo ini ke Vercel dan tambahkan variabel environment.  
- **Netlify:**  
  Deploy dengan menambahkan environment variables yang sama.  

---

## 📚 Dokumentasi Tambahan

- [Supabase Docs](https://supabase.com/docs)  
- [OpenRouter DeepSeek API](https://openrouter.ai/docs)  
- [React Docs](https://react.dev)  

---

## 🤝 Kontribusi

Kontribusi sangat terbuka.  
Silakan fork repo ini, buat branch baru, lakukan perubahan, lalu ajukan **Pull Request**.

---

## 📜 Lisensi

Proyek ini menggunakan lisensi **MIT**.  
Silakan gunakan, modifikasi, dan kembangkan sesuai kebutuhan.
