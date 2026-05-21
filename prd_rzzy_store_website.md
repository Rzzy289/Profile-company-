# Product Requirements Document (PRD)
## Template Website Company Profile - Rzzy Store

---

### 1. Ringkasan Proyek
* **Nama Proyek:** Template Website Company Profile "Rzzy Store"
* **Deskripsi:** Pembuatan template website statis (HTML, CSS, JS) yang menarik, ringan, dan responsif untuk Rzzy Store—sebuah toko virtual yang menjual *in-game items* Roblox, khususnya untuk game *Grow a Garden*, *Blox Fruit*, dan *Plants vs Brainroot*.
* **Platform Hosting Target:** Layanan hosting gratis tanpa backend (seperti GitHub Pages, Netlify, atau Vercel).

---

### 2. Tujuan Bisnis & Proyek
* **Meningkatkan Kredibilitas:** Menampilkan Rzzy Store sebagai penyedia item Roblox yang terpercaya, aman, dan profesional.
* **Katalog Terpusat:** Memudahkan pelanggan melihat daftar item, varian, dan harga terbaru dari ketiga game utama secara teratur.
* **Kemudahan Akses & Deployment:** Menghasilkan template berbasis *client-side* sehingga pemilik toko dapat mengunggah dan memperbarui website secara gratis tanpa biaya langganan bulanan server/database.

---

### 3. Target Audiens
* **Profil:** Pemain aktif Roblox (anak-anak, remaja, hingga dewasa muda).
* **Perilaku:** Menyukai antarmuka visual bertema *gaming* (dark mode, neon), menginginkan transaksi yang cepat dan praktis, serta terbiasa menggunakan Discord atau WhatsApp sebagai media komunikasi utama.

---

### 4. Arsitektur Informasi & Struktur Halaman (Sitemap)
Website dirancang menggunakan model *One-Page Scroll* agar navigasi terasa mulus di perangkat mobile.

| Bagian (Section) | Deskripsi Konten |
| :--- | :--- |
| **Hero Section** | Sambutan utama bertema gaming, logo Rzzy Store, teks *Call to Action* (CTA) yang mencolok, dan latar belakang visual Roblox. |
| **Tentang Kami** | Penjelasan singkat mengenai Rzzy Store, jam operasional, jaminan keamanan transaksi (*anti-scam*), dan alasan memilih Rzzy Store. |
| **Katalog Produk** | Grid interaktif yang terbagi menjadi 3 tab kategori utama:<br>1. **Grow a Garden** (Seeds, tools, items map)<br>2. **Blox Fruit** (Fruits, gamepass, pedang/items)<br>3. **Plants vs Brainroot** (Special units, koin, dll) |
| **Cara Pemesanan** | Infografis / langkah sederhana: Pilih Item $\rightarrow$ Klik Beli $\rightarrow$ Terhubung ke WA/Discord $\rightarrow$ Pembayaran $\rightarrow$ Pengiriman via *In-Game Trade/Gift*. |
| **Testimoni & Bukti** | Galeri gambar / screenshot transaksi sukses sebelumnya untuk meningkatkan rasa percaya pembeli. |
| **Footer & Sosial Media** | Tautan resmi ke Server Discord, Instagram, TikTok, dan kontak WhatsApp Admin Rzzy Store. |

---

### 5. Fitur Fungsional (Frontend)
1. **Interactive Category Filter (Tab Switching):** Pengunjung dapat beralih kategori produk (*Grow a Garden*, *Blox Fruit*, *Plants vs Brainroot*) secara instan tanpa perlu memuat ulang halaman (*reload*).
2. **Direct WhatsApp Integration (CTA Button):** Tombol "Beli Sekarang" pada setiap kartu produk akan mengarahkan pengguna ke WhatsApp admin dengan teks pesan otomatis. 
   * *Contoh format:* `"Halo Rzzy Store, saya ingin membeli [Nama Item] untuk game [Nama Game]. Apakah stok ready?"`
3. **Responsive Menu (Hamburger Navigation):** Menu navigasi yang ramah pengguna saat website diakses menggunakan *smartphone*.
4. **Copy-to-Clipboard (Opsional):** Tombol cepat untuk menyalin *Username Roblox* Admin atau tautan *Discord Server*.

---

### 6. Persyaratan Teknis & Tech Stack
Untuk memastikan kompatibilitas 100% dengan hosting gratis, arsitektur website wajib bersifat statis (*zero backend server*):
* **HTML5:** Struktur semantik halaman web.
* **CSS3 / Framework CSS:** Menggunakan **Tailwind CSS** atau **Bootstrap 5** (via CDN atau kompilasi lokal) untuk mempercepat proses *styling* yang responsif.
* **JavaScript (Vanilla / Alpine.js):** Logika ringan untuk filter tab produk, toggle menu mobile, dan animasi *smooth scroll*.
* **Aset Gambar:** Optimalisasi aset media menggunakan format **WebP** agar ukuran file kecil dan *loading* halaman di bawah 2 detik.
* **Hosting:** Kompatibel dengan GitHub Pages, Netlify, atau Vercel.

---

### 7. Panduan Desain (UI/UX)
* **Skema Warna (Gaming/Cyber Aesthetic):**
  * Warna Utama (Background): Gelap (*Dark Mode*) menggunakan warna hitam keabuan (`#121212`) atau navy gelap (`#0d1117`).
  * Warna Aksen (Tombol & Sorotan): Ungu Neon (`#bc00dd`), Biru Cyan (`#00f0ff`), atau Hijau Terang untuk memberikan impresi futuristik khas game.
* **Tipografi:** Menggunakan Google Fonts yang modern dan mudah dibaca oleh kalangan gamer seperti **Poppins**, **Montserrat**, atau **Fredoka One** untuk judul/heading.
* **Desain Kartu (Cards):** Setiap item memiliki gambar produk yang jelas, harga, status *Ready/Out of Stock*, dan tombol aksi beli yang kontras.

---

### 8. Rencana Implementasi & Pengujian
1. **Fase Persiapan:** Pengumpulan aset gambar item *Blox Fruit*, *Grow a Garden*, dan *Plants vs Brainroot*.
2. **Fase Coding:** Pembuatan struktur HTML, integrasi framework CSS, penulisan script filter produk, dan pembuatan link WhatsApp generator.
3. **Fase Validasi Mobile:** Pengujian tampilan di berbagai ukuran layar smartphone melalui *Chrome Developer Tools*.
4. **Fase Deployment:** Mengunggah file proyek (`index.html`, folder `css`, `js`, `images`) ke repositori GitHub, kemudian mengaktifkan fitur **GitHub Pages** atau menghubungkannya ke **Netlify** untuk mendapatkan domain `.github.io` atau `.netlify.app` secara gratis.
