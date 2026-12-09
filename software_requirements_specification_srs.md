# Software Requirements Specification (SRS)
## Sistem Kapsul Digital Interaktif Multi-Tenant (`Kapsul.id`)

**Versi Dokumen:** 2.1 (Final Production Delta — Price Anchoring Placement, Time-Locked Anniversary & 3-Grid Printable Polaroid Strip)  
**Arsitektur:** Single-Repo Multi-Tenant Web Application (Next.js App Router + Supabase PostgreSQL & Storage)

---

## 0. Delta Context — Ringkasan Perubahan Spesifikasi (v2.0 → v2.1)

Bagian ini merangkum **perubahan spesifik** yang ditambahkan pada rilis final (`app/page.tsx`) sebagai acuan langsung saat implementasi kode:

| ID Delta | Modul Terdampak | Ringkasan Perubahan Fungsional | Detail Teknis & Data Model |
| :--- | :--- | :--- | :--- |
| **CHG-01** | Landing Page (`/`) | **Price Anchoring Micro-Note:** Memindahkan harga coret (`Rp 200.000` → `Rp 49.000`) keluar dari dalam tombol CTA Hero agar tombol tetap ringkas (`Buat Kapsul Cinta`), dan menempatkannya sebagai keterangan mikro di bawah tombol serta pada badge section pemilihan tema. | Tidak mengubah struktur database; murni penyesuaian tata letak konversi di komponen Hero & Theme Picker. |
| **CHG-02** | Form Order (`/orders` — Kartu #6 `special`) | **Konfigurasi Time-Lock & 3-Grid Photobooth Polaroid Strip:** Pembeli dapat mengatur waktu buka kapsul Anniversary, memilih 1 dari 4 template background bingkai Polaroid, mengunggah hingga 3 foto kenangan vertikal, mengisi caption bawah strip, dan menulis catatan rahasia di balik foto. | Field baru pada objek `cards.special` (JSONB):<br>• `unlockAt?: string` (ISO datetime)<br>• `polaroidTemplate?: 'rose-love' \| 'warm-amber' \| 'midnight-star' \| 'minimal-cream'`<br>• `polaroidPhotos?: string[]` (array 3 URL/Base64)<br>• `polaroidCaption?: string`<br>• `polaroidBackNote?: string` |
| **CHG-03** | Kapsul Penerima (`/[slug]` — Kartu #6 `special`) | **Time-Locked Countdown Gate:** Jika `unlockAt > now()`, kartu #6 terkunci otomatis dan menampilkan hitung mundur real-time (**Hari, Jam, Menit, Detik**) beserta tombol simulasi uji coba (`Simulasi Waktu Tiba`). | Interval timer 1 detik (`nowTick`) membandingkan `new Date(cards.special.unlockAt).getTime()` terhadap waktu saat ini. |
| **CHG-04** | Kapsul Penerima (`/[slug]` — Kartu #6 `special`) | **Interactive 3D Polaroid Strip Flip & Export PNG Siap Cetak:** Setelah terbuka, penerima melihat strip Polaroid 3 foto vertikal yang dapat diputar 3D (`rotateY(180deg)`) untuk membaca pesan rahasia di balik foto, serta dapat mengunduh file `.png` siap cetak. | Menggunakan CSS 3D `preserve-3d` & `backface-visibility: hidden` untuk flip, serta HTML5 `<canvas>` offscreen (`720px` width) untuk merender & mengunduh `polaroid-strip-[slug].png`. |

---

## 1. Pendahuluan

### 1.1. Tujuan Dokumen
Dokumen *Software Requirements Specification (SRS)* ini mendefinisikan spesifikasi kebutuhan fungsional, non-fungsional, arsitektur rute, dan antarmuka sistem untuk platform **Kapsul.id** sesuai dengan prototipe final siap produksi (`app/page.tsx`).

### 1.2. Ruang Lingkup Sistem
**Kapsul.id** adalah platform web pembuatan dan penyajian hadiah digital interaktif berbasis tautan unik (`kapsul.id/[slug]`). Sistem terdiri dari empat rute/subsistem utama dalam satu basis kode (*single codebase*):

1. **Marketing Landing Page (`/`):** Halaman depan persuasif bertema *Love* dengan dukungan *Light/Dark Mode*, animasi interaktif bertema cinta di setiap bagian, pratinjau amplop 3D langsung, *Interactive Mood Switcher*, serta katalog tema (*Warm Amber* & *Soft Rose*) yang mengarahkan calon pembeli ke `/orders`.
2. **Portal Pemesanan Pelanggan (`/orders`):** Formulir kustomisasi identitas kapsul, editor teks 6 kartu surat (termasuk konfigurasi *Time-Lock* & *3-Grid Polaroid Strip* pada Kartu #6), pembayaran QRIS Rp 49.000, dan unggah screenshot bukti transfer.
3. **Private Owner Dashboard (`/admin`):** Rute privat yang disembunyikan dari navigasi publik, dilindungi gerbang autentikasi (*Login Gate*), dilengkapi fitur pencarian cepat, filter status, dan paginasi untuk menangani ratusan pesanan, verifikasi mutasi pembayaran, publikasi `/[slug]`, serta generator pesan serah terima WhatsApp.
4. **Aplikasi Kapsul Penerima (`/[slug]`):** Halaman interaktif dilindungi PIN 4-digit yang menyajikan animasi pembukaan amplop 3D, 6 kartu surat sesuai suasana hati (*mood*), pemutar lagu, pengisi energi karakter, kupon traktiran WhatsApp, *Worry Shredder 3D*, serta **Time-Locked Countdown + 3-Grid Printable Polaroid Strip** pada Kartu #6.

---

## 2. Deskripsi Umum & Karakteristik Pengguna (Aktor)

| Aktor | Deskripsi & Hak Akses |
| :--- | :--- |
| **Pengunjung & Pembeli (Customer)** | Pengunjung publik yang menjelajahi Landing Page (`/`), mencoba pratinjau amplop 3D/demo, lalu mengisi formulir pemesanan di `/orders` dan mengunggah bukti bayar QRIS. Hanya memiliki izin `INSERT` pada tabel `orders` dengan status awal `pending` dan `payment_verified = false`. |
| **Operator / Owner** | Pemilik sistem yang mengakses rute privat `/admin` (tidak ditampilkan di navbar publik) dan melakukan autentikasi sebelum memverifikasi mutasi pembayaran, mem-publish tautan `/[slug]`, serta mengirim pesan serah terima ke pembeli. |
| **Penerima Kapsul (Recipient)** | Pengguna akhir yang membuka tautan `kapsul.id/[slug]` menggunakan PIN 4-digit untuk membaca surat dan berinteraksi dengan seluruh fitur di dalamnya. Hanya memiliki izin `SELECT` pada baris `orders` yang berstatus `published`. |

---

## 3. Kebutuhan Fungsional (Functional Requirements)

### 3.1. Modul 1 — Marketing Landing Page (`/`) & Preferensi Tampilan
* **FR-01 (Navigasi Publik Bersih & Pengalihan ke `/orders`):** Bilah navigasi utama hanya menampilkan tautan publik (**Beranda**, **Demo Kapsul**, tombol ganti tema **Light/Dark**, dan tombol CTA **Buat Kapsul** menuju `/orders`). Tautan menuju `/admin` disembunyikan dari navigasi utama dan hanya diakses secara privat.
* **FR-02 (Dukungan Light Mode & Dark Mode):** Sistem menyediakan tombol sakelar tema (*Sun/Moon*) yang otomatis mendeteksi preferensi sistem operasi (`prefers-color-scheme`) dan mengubah seluruh permukaan halaman (`/`, `/orders`, dan `/admin`) secara konsisten.
* **FR-03 (Price Anchoring Micro-Note — `[CHG-01]`):** Tombol CTA Hero tetap ringkas (`Buat Kapsul Cinta`), disertai catatan mikro di bawah tombol (`Sekali bayar ~~Rp 200.000~~ Rp 49.000 • Tautan aktif selamanya`) dan badge promo pada section pemilihan tema.
* **FR-04 (Pratinjau Amplop 3D & Interactive Mood Switcher):** Pengunjung dapat langsung menguji animasi pembukaan amplop 3D dari kartu *Hero* serta mengeksplorasi tiga interaksi utama kapsul (*Amplop 3D Satu per Satu*, *Kupon Traktiran ke WA*, dan *Penghancur Overthinking*) melalui tab interaktif.
* **FR-05 (Pemilihan Tema Langsung ke Pemesanan):** Mengklik kartu pilihan tema pada Landing Page (**Warm Amber** untuk pasangan atau **Soft Rose** untuk sahabat) akan mengarahkan pengguna langsung ke `/orders` dengan tema yang sudah terpilih otomatis.

### 3.2. Modul 2 — Formulir Pemesanan & Pembayaran Pelanggan (`/orders`)
* **FR-06 (Konfigurasi Tema, URL Kustom & Keamanan):** Pembeli memilih tema (`pasangan` atau `sahabat`), menentukan *custom URL* (`kapsul.id/[slug]` dengan sanitasi otomatis *kebab-case*), nama panggilan penerima, nama pengirim, PIN rahasia 4 digit (`^\d{4}$`), nomor WhatsApp tujuan kupon (`628...`), dan lagu latar.
* **FR-07 (Editor Wording 6 Kartu & Konfigurasi Kartu #6 Special — `[CHG-02]`):** Sistem menyediakan antarmuka tab untuk mengubah judul dan isi pesan pada 6 kategori kartu (`kangen`, `capek`, `lapar`, `malam`, `debat`, `special`). Khusus pada tab **6. Hari Spesial**, pembeli dapat mengatur:
  * Tanggal & jam kapsul terbuka (`unlockAt`).
  * Pilihan template bingkai Polaroid (`Rose Love Film`, `Warm Amber Vintage`, `Midnight Starlight`, atau `Minimalist Cream`).
  * Unggah hingga 3 foto kenangan untuk grid 3 vertikal (`polaroidPhotos`).
  * Caption bawah strip (`polaroidCaption`) dan pesan rahasia di balik Polaroid (`polaroidBackNote`).
* **FR-08 (Pembayaran QRIS & Unggah Bukti Transfer):** Sistem menampilkan kode QRIS nominal Rp 49.000, kolom nama pengirim rekening/e-wallet, dan unggah screenshot bukti transfer (`PNG`/`JPG`) ke Supabase Storage bucket `payment-receipts`.
* **FR-09 (Konfirmasi Pesanan & Salin Format WA Admin):** Setelah pengiriman berhasil (`payment_verified = false`, `status = 'pending'`), sistem menampilkan ringkasan kode pesanan (`ORD-xxx`), tautan pesanan, PIN, serta tombol salin pesan konfirmasi ke WhatsApp Admin.

### 3.3. Modul 3 — Private Owner Dashboard (`/admin`)
* **FR-10 (Private Route & Login Gate):** Rute `/admin` wajib menampilkan layar kunci autentikasi (*Email Owner* & *Password / Master Key*) sebelum menampilkan data pesanan, dan menyediakan tombol **Kunci Dashboard** untuk mengunci sesi kembali.
* **FR-11 (Ringkasan Metrik Real-Time):** Dasbor menampilkan 3 indikator utama: jumlah pelanggan yang sudah transfer (*Sudah Transfer*), akumulasi dana masuk (*Total Dana Masuk*), dan jumlah tautan kapsul yang sudah aktif (*URL Kapsul Aktif*).
* **FR-12 (Daftar Order Skalabel — Search, Filter & Pagination):** Daftar pesanan menggunakan kontainer bergulir (*max-height* terkunci) dengan baris ringkas, pencarian real-time (berdasarkan `/slug`, nama penerima/pengirim, atau kode `ORD`), tab filter status (**Semua**, **Cek Bukti**, **Live**), serta kontrol paginasi halaman (`←` / `→`).
* **FR-13 (Inspeksi Bukti Transfer, Publikasi `/[slug]` & Serah Terima WA):** Operator dapat memperbesar gambar bukti transfer (*lightbox zoom*), menekan tombol **Verifikasi Mutasi**, memeriksa seluruh isi 6 kartu kustom (termasuk penanda *Time-Locked* pada kartu #6), mengaktifkan rute `/[slug]` (`status = 'published'`), serta menyalin pesan serah terima WhatsApp.

### 3.4. Modul 4 — Aplikasi Kapsul Penerima (`/[slug]`)
* **FR-14 (Passcode Gate 4-Digit):** Halaman kapsul menampilkan layar kunci dengan karakter pendamping dan *keypad* virtual 4-digit sebelum membuka isi kapsul.
* **FR-15 (Animasi Pembukaan Amplop 3D Interaktif):** Saat salah satu dari 6 kartu dipilih, muncul amplop tertutup dengan segel hati yang membuka tutup atasnya secara 3D (`rotateX(180deg)`), meluncurkan kertas surat keluar dari celah amplop, dan meluncur mendekati layar dalam perspektif 3D sebelum membuka modal isi surat.
* **FR-16 (Interaksi Spesifik per Kartu & Kartu #6 Time-Locked Polaroid Strip — `[CHG-03]`, `[CHG-04]`):**
  * *Kartu #1 Kangen:* Pemutar lagu spesial dan tombol kirim pelukan virtual (partikel hati melayang).
  * *Kartu #2 Capek (Recharge Energi):* Tombol ketuk kepala karakter (`+30%` per ketukan) hingga `100%` untuk membuka pose spesial *Love Doll*.
  * *Kartu #3 Lapar / Bad Mood:* Input makanan/jajanan kustom dan tombol klaim kupon yang membuka *deep link* WhatsApp (`https://wa.me/{wa_number}?text=...`) ke nomor pengirim.
  * *Kartu #4 Tengah Malam (Worry Shredder 3D):* Area teks *ephemeral* (tidak disimpan ke database) yang dihancurkan menjadi ledakan **`DESTROYED!!`** dan bertransisi 3D menjadi kartu afirmasi **`"I am here for u ❤️"`**.
  * *Kartu #6 Hari Spesial (Time-Locked + 3-Grid Printable Polaroid Flip):*
    * Jika waktu saat ini belum mencapai `unlockAt`, menampilkan indikator **Time-Locked**, penghitung mundur real-time (**Hari, Jam, Menit, Detik**), dan tombol simulasi **`Simulasi Waktu Tiba (Buka Sekarang)`**.
    * Setelah terbuka, menampilkan **3-Grid Vertical Photobooth Polaroid Strip** dengan bingkai bertema pilihan pembeli yang dapat di-tap untuk berputar 3D `180°` dan menampilkan catatan rahasia di balik foto, serta tombol **`Download Polaroid (Siap Cetak PNG)`** untuk mengunduh file gambar siap cetak.

---

## 4. Kebutuhan Non-Fungsional (Non-Functional Requirements)

| Kategori | Kode | Spesifikasi & Target Kinerja |
| :--- | :--- | :--- |
| **Performa & Aset** | NFR-01 | Menggunakan ikon vektor SVG *inline* yang ringan dan kompatibel dengan React 18+ serta rendering HTML5 Canvas client-side tanpa beban server tambahan untuk ekspor Polaroid PNG. |
| **Keamanan & Privasi** | NFR-02 | Kebijakan *Row Level Security (RLS)* wajib aktif di Supabase. Data *Worry Shredder* bersifat sementara di memori RAM sesi browser dan dihapus otomatis setelah animasi selesai. |
| **Skalabilitas UI Admin** | NFR-03 | Antarmuka daftar pesanan di `/admin` tetap stabil dan ringkas pada skala ratusan pesanan melalui kombinasi pencarian, filter status, dan paginasi. |
| **Kompatibilitas & Tema** | NFR-04 | Responsif penuh pada layar mobile (`360px`) hingga desktop (`1440px`), mendukung *Light Mode* dan *Dark Mode* dengan kontras teks optimal. |

---

## 5. Kriteria Penerimaan (*Acceptance Criteria*) Rilis Final

1. **AC-01:** Pengunjung di Landing Page (`/`) melihat tombol CTA Hero yang ringkas (`Buat Kapsul Cinta`) dengan catatan mikro harga coret (`~~Rp 200.000~~ Rp 49.000`) tepat di bawahnya, dapat beralih antara *Light Mode* dan *Dark Mode*, dan diarahkan ke `/orders`.
2. **AC-02:** Pembeli di `/orders` dapat mengatur tanggal kunci Anniversary, memilih template background Polaroid, mengunggah 3 foto untuk grid vertikal, mengisi caption & catatan balik foto pada Tab `6. Hari Spesial`, serta mengunggah bukti transfer QRIS.
3. **AC-03:** Rute `/admin` tersembunyi dari navigasi publik, meminta autentikasi sebelum membuka dasbor, dan mendukung pencarian, filter, paginasi, zoom bukti transfer, verifikasi mutasi, serta publikasi `/[slug]`.
4. **AC-04:** Penerima di `/[slug]` melihat hitung mundur *Time-Locked* pada Kartu #6 sebelum tanggal Anniversary tiba, dan setelah terbuka dapat memutar 3D strip Polaroid 3 foto vertikal (`180°`) serta mengunduh file `.png` siap cetak.