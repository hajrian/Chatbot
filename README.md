Chatbot 🤖

Proyek Chatbot ini adalah aplikasi web chatbot interaktif dengan React sebagai frontend dan Supabase sebagai backend.
Aplikasi ini juga terintegrasi dengan DeepSeek API (via OpenRouter) untuk pemrosesan percakapan berbasis AI.

✨ Fitur

🔑 Autentikasi pengguna menggunakan Supabase Auth (Login & Registrasi).

💬 Chatbot interaktif dengan API DeepSeek (OpenRouter).

📱 UI responsif menggunakan React + Tailwind CSS.

🗂️ Riwayat percakapan tersimpan di database Supabase.

⚡ Realtime update & notifikasi percakapan baru.

🚀 Deploy mudah ke Vercel atau Netlify.

📦 Teknologi yang Digunakan

React (Frontend)

Tailwind CSS (UI Styling)

Supabase (Backend, Database, Auth)

DeepSeek API via OpenRouter (AI Chatbot Engine)

Vite (Build Tool)

⚙️ Instalasi & Setup

Clone repository:

git clone https://github.com/hajrian/Chatbot.git
cd Chatbot


Install dependencies:

npm install


Buat file .env di root project:

VITE_SUPABASE_URL=your-supabase-url
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
VITE_OPENROUTER_API_KEY=your-deepseek-api-key


Jalankan project secara lokal:

npm run dev


Akses di browser:

http://localhost:5173

🚀 Deploy

Vercel:
Hubungkan repo ini ke Vercel dan tambahkan variabel environment.

Netlify:
Deploy dengan menambahkan environment variables yang sama.

📚 Dokumentasi Tambahan

Supabase Docs

OpenRouter DeepSeek API

React Docs

🤝 Kontribusi

Kontribusi sangat terbuka.
Silakan fork repo ini, buat branch baru, lakukan perubahan, lalu ajukan Pull Request.

📜 Lisensi

Proyek ini menggunakan lisensi MIT.
Silakan gunakan, modifikasi, dan kembangkan sesuai kebutuhan.
