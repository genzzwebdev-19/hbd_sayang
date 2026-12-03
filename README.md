# Our Little Universe — Website Kado Anniversary / LDR

Website kado interaktif statis yang siap di-hosting di **GitHub Pages** tanpa perlu backend atau proses build.

## Struktur File
- `index.html` — Halaman utama website kado (Viewfinder, Title Screen, Chapter Intro, Moment Foto/Video, Polaroid Land Camera 1000, & Final Letter).
- `config.js` — **File konfigurasi utama** untuk mengganti nama, judul, caption, isi surat, daftar foto/video, dan lagu latar.
- `qr.html` — Generator **QR Code berbentuk hati** untuk link GitHub Pages Anda.
- `assets/` — Folder tempat menyimpan foto (`.jpg`/`.png`/`.svg`), video (`.mp4`), dan lagu (`music.mp3`).

## Cara Kustomisasi
1. Taruh foto, video, dan lagu Anda di folder `assets/`.
2. Buka `config.js`, lalu ubah `recipientName`, `heroSubtitle`, `moments`, `polaroidPrints`, `finalLetter`, dan `music.src`.
3. Buka `index.html` di browser untuk mencoba seluruh alur.

## Cara Hosting di GitHub Pages & Membuat QR Code
1. Push seluruh isi folder ini ke repository GitHub Anda.
2. Buka **Settings → Pages** di repository GitHub, pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
3. Setelah link GitHub Pages aktif (misalnya `https://username.github.io/nama-repo/`), buka `https://username.github.io/nama-repo/qr.html`.
4. Masukkan link GitHub Pages Anda, lalu klik **Download PNG** untuk mengunduh QR Code hati siap kirim ke WhatsApp.
