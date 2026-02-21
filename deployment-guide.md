
# Panduan Instalasi & Deployment KARI-B

## Persyaratan Sistem
- Node.js v18+
- MySQL v8.0+
- Domain & SSL (untuk validasi QR yang aman)

## Instalasi Lokal
1. **Database Setup**
   - Buat database baru bernama `karib_surabaya`.
   - Jalankan script `db-schema.sql`.

2. **Backend Setup**
   - Masuk ke folder root.
   - Install dependencies: `npm install express mysql2 bcryptjs jsonwebtoken multer cors`.
   - Buat file `.env`:
     ```
     DB_HOST=localhost
     DB_USER=root
     DB_PASSWORD=yourpassword
     DB_NAME=karib_surabaya
     JWT_SECRET=supersecretkey
     ```
   - Jalankan server: `node server.js`.

3. **Frontend Setup**
   - Install dependencies: `npm install`.
   - Jalankan dev server: `npm run dev`.

## Deployment ke VPS (Ubuntu/Nginx)
1. **Server Setup**
   - Install Nginx, Node.js, dan MySQL di VPS.
   - Gunakan `PM2` untuk menjaga server Node.js tetap berjalan.
   - `pm2 start server.js --name "karib-backend"`.

2. **Nginx Reverse Proxy**
   - Konfigurasi `/api` mengarah ke port 5000.
   - Root `/` mengarah ke build folder React (`dist/`).

3. **SSL (Certbot)**
   - Jalankan `sudo certbot --nginx` untuk mengamankan domain dengan HTTPS.
   - Ini penting agar fitur kamera untuk QR scanner dapat berfungsi di browser mobile.

## Fitur Unggulan Sistem SK
- **Format Otomatis:** Nomor urut di-reset setiap pergantian tahun.
- **Validasi QR:** QR Code berisi link unik ke API yang mengembalikan status keaslian dokumen.
- **Watermark PDF:** Backend dapat ditambahkan library `pdf-lib` untuk menyisipkan logo Karang Taruna sebagai watermark pada setiap upload SK.
