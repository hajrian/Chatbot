Cara Menjalankan (Local)


Akses: `http://localhost:5173` (atau port yang ditampilkan Vite)


---


## Contoh Serverless Proxy (Vercel / Netlify / Express)


> File: `api/openrouter-proxy.js` (server-side)


```js
import fetch from 'node-fetch';


export default async function handler(req, res) {
if (req.method !== 'POST') return res.status(405).end();


const OPENROUTER_KEY = process.env.OPENROUTER_KEY;
if (!OPENROUTER_KEY) return res.status(500).json({ error: 'OPENROUTER_KEY not set' });


// Optional: verify Supabase JWT from Authorization header
const { model, messages } = req.body;


const payload = {
model: model || 'deepseed-1',
input: messages.map(m => ({ role: m.role, content: m.content }))
};


const r = await fetch('https://api.openrouter.ai/v1/chat/completions', {
method: 'POST',
headers: {
'Content-Type': 'application/json',
'Authorization': `Bearer ${OPENROUTER_KEY}`
},
body: JSON.stringify(payload)
});


const data = await r.json();
res.status(r.status).json(data);
}
```


> Catatan: sesuaikan payload & endpoint sesuai dokumentasi OpenRouter terbaru.


---


## Tips Keamanan & Biaya


- **Jangan** menaruh `OPENROUTER_KEY` atau service role key Supabase di kode client. Gunakan proxy server.
- Aktifkan RLS di Supabase agar data pengguna aman.
- Batasi rate atau gunakan kuota per user di proxy agar tidak boros biaya.


---


## Deployment


- **Frontend**: Deploy ke Vercel atau Netlify (build command: `npm run build`).
- **Proxy**: Deploy serverless function di Vercel/Netlify/AWS Lambda dengan env `OPENROUTER_KEY`.
- **Supabase**: hosting otomatis oleh Supabase — pastikan env di frontend menunjuk ke URL & anon key yang benar.


---


## Troubleshooting


- Jika API model gagal: cek `OPENROUTER_KEY`, endpoint, dan format payload.
- Jika auth gagal: pastikan `VITE_SUPABASE_ANON_KEY` benar dan RLS policy mengizinkan.
- Jika attachment error: cek permission bucket di Supabase Storage.


---


## Kontribusi


PR diterima! Silakan fork repo, buat branch fitur, dan submit PR. Sertakan deskripsi fitur dan screenshot / langkah uji.


---


## Lisensi


MIT License — lihat file `LICENSE` untuk detail.


---


## Kontak


Jika ada pertanyaan lebih lanjut atau mau saya siapkan repo lengkap + serverless proxy, kirim pesan ke: `your-email@example.com` (ganti dengan kontak Anda).




---


Terima kasih!
