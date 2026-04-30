# Project Pendaftaran Pelatihan Digital Marketing

Project ini dibangun menggunakan:
- Frontend: React.js (Vite) & Tailwind CSS
- Backend: Node.js (Express) & MongoDB

## Struktur Folder
- `client/` : Berisi kode frontend (React)
- `server/` : Berisi kode backend (Node.js/Express)

## Cara Menjalankan Project

### 1. Prasyarat
Pastikan Anda sudah menginstall:
- Node.js
- MongoDB (berjalan di background pada port default 27017, atau gunakan MongoDB Atlas)

### 2. Menjalankan Backend Server
Buka terminal baru, lalu jalankan:
```bash
cd server
npm start
```
*(Atau gunakan `node index.js` jika npm start belum disetting. Secara default berjalan di http://localhost:5000)*

### 3. Menjalankan Frontend Web
Buka terminal baru lainnya, lalu jalankan:
```bash
cd client
npm run dev
```
*(Buka URL yang muncul di terminal, biasanya http://localhost:5173)*

## Catatan Tambahan
Project ini sudah dilengkapi dengan desain UI modern yang responsif menggunakan Tailwind CSS dengan gradien dan animasi interaktif. Data pendaftaran akan otomatis tersimpan ke dalam database MongoDB.
