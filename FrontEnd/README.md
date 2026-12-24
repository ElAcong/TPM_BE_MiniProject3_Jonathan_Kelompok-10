# BangunSupply — Sistem Manajemen Supply & Logistik Material Proyek

Prototype aplikasi web interaktif untuk **PT Kreativa Inovasi** (Mini Project 1 – Back End). Aplikasi ini dirancang untuk toko bangunan yang melayani *supply* material proyek konstruksi secara B2B, mengelola order kontraktor, penentuan pengiriman, serta tracker status distribusi secara *in-memory* sebelum dihubungkan ke REST API backend pada minggu berikutnya.

## Tema Aplikasi
**BangunSupply** berfokus pada manajemen **Supply & Logistik Material Toko Bangunan** ke lokasi proyek konstruksi. Setiap order supply mencatat:
- Nama Kontraktor / Proyek & Email PIC Proyek
- Material & Spesifikasi (misal: Semen, Besi Beton, Pasir, Triplek) serta Jumlah (Qty)
- Kategori Material & Pengiriman (Pick-up Bak, Truk Engkel, Truk Double, Dump Truck)
- Total Nilai Supply (Rp), Status Supply (`Menunggu PO`, `Siap Muat`, `Dalam Pengiriman`, `Terkirim`), dan Catatan Bongkar Muat.

## Fitur Utama
- **Form Input & Validasi**: Mendukung tipe input `text`, `email`, `number`, `select`, dan `textarea` lengkap dengan pesan validasi per kolom.
- **Manajemen Data In-Memory (CRUD)**: Tambah order supply baru, Edit order yang sudah ada, dan Hapus order dari array state sementara.
- **Pencarian & Filter Status**: Menyaring daftar supply berdasarkan kata kunci (nama kontraktor/proyek, material, kategori) dan status pengiriman.
- **Ringkasan Statistik**: Menghitung total order supply, unit yang sedang diproses/dikirim, unit terkirim, dan total nilai supply secara dinamis.
- **Manipulasi DOM Aman (Anti-XSS)**: Seluruh rendering data pengguna menggunakan `querySelector`, `createElement`, dan `textContent` tanpa `innerHTML`.
- **Simulasi Asynchronous (`async/await`)**: Simulasi jeda jaringan dengan `Promise` dan `setTimeout` saat memuat, menyimpan, mengubah, atau menghapus data, dilengkapi penanganan error menggunakan blok `try...catch` serta toggle **Simulasi Error Server** untuk pengujian.

## Struktur Folder
```text
TPM_BE_MiniProject1_Jonathan_Kelompok 10/
├── index.html
├── css/
│   └── style.css
├── src/
│   ├── data/
│   │   └── state.js
│   ├── utils/
│   │   ├── helpers.js
│   │   └── asyncSim.js
│   ├── ui/
│   │   └── render.js
│   └── app.js
├── .gitignore
├── package.json
└── README.md
```

## Cara Menjalankan Proyek
Karena aplikasi menggunakan **ES Modules** (`<script type="module">`), jalankan proyek melalui **Local Static Server** (jangan membuka `index.html` langsung via `file://`):

### Opsi 1: VS Code Live Server
1. Buka folder proyek di VS Code.
2. Klik kanan pada `index.html` lalu pilih **Open with Live Server**.

### Opsi 2: Menggunakan Node.js (`npx serve`)
```bash
npm start
```
Atau langsung:
```bash
npx serve .
```

### Opsi 3: Menggunakan Python
```bash
python3 -m http.server 5500
```"# TPM_BE_MiniProject1_Jonathan_10" 
"# TPM_BE_MiniProject1_Jonathan_10" 
