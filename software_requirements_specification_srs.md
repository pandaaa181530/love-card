# Software Requirements Specification (SRS)

## Sistem Kapsul Digital Interaktif Multi-Tenant (`Kapsul.id`)

**Versi Dokumen:** 2.0 (Production Final — Marketing Landing Page, `/orders`, Private `/admin`, & Multi-Tenant Capsule `/[slug]`)  
**Arsitektur:** Single-Repo Multi-Tenant Web Application (Next.js App Router + Supabase PostgreSQL & Storage)

---

## 1. Pendahuluan

### 1.1. Tujuan Dokumen

Dokumen _Software Requirements Specification (SRS)_ ini mendefinisikan spesifikasi kebutuhan fungsional, non-fungsional, arsitektur rute, dan antarmuka sistem untuk platform **Kapsul.id** sesuai dengan prototipe final siap produksi (`app/page.tsx`). Dokumen ini menjadi acuan utama bagi pengembangan, pengujian (_QA_), dan rilis _production_.

### 1.2. Ruang Lingkup Sistem

**Kapsul.id** adalah platform web pembuatan dan penyajian hadiah digital interaktif berbasis tautan unik (`kapsul.id/[slug]`). Sistem terdiri dari empat rute/subsistem utama dalam satu basis kode (_single codebase_):

1. **Marketing Landing Page (`/`):** Halaman depan persuasif bertema _Love_ dengan dukungan _Light/Dark Mode_, animasi interaktif bertema cinta di setiap bagian, pratinjau amplop 3D langsung, _Interactive Mood Switcher_, serta katalog tema (_Warm Amber_ & _Soft Rose_) yang mengarahkan calon pembeli ke `/orders`.
2. **Portal Pemesanan Pelanggan (`/orders`):** Formulir kustomisasi identitas kapsul, editor teks 6 kartu surat, pembayaran QRIS Rp 49.000, dan unggah screenshot bukti transfer.
3. **Private Owner Dashboard (`/admin`):** Rute privat yang disembunyikan dari navigasi publik, dilindungi gerbang autentikasi (_Login Gate_), dilengkapi fitur pencarian cepat, filter status, dan paginasi untuk menangani ratusan pesanan, verifikasi mutasi pembayaran, publikasi `/[slug]`, serta generator pesan serah terima WhatsApp.
4. **Aplikasi Kapsul Penerima (`/[slug]`):** Halaman interaktif dilindungi PIN 4-digit yang menyajikan animasi pembukaan amplop 3D, 6 kartu surat sesuai suasana hati (_mood_), pemutar lagu, pengisi energi karakter, kupon traktiran WhatsApp, dan _Worry Shredder 3D_.

---

## 2. Deskripsi Umum & Karakteristik Pengguna (Aktor)

| Aktor                               | Deskripsi & Hak Akses                                                                                                                                                                                                                                                                |
| :---------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Pengunjung & Pembeli (Customer)** | Pengunjung publik yang menjelajahi Landing Page (`/`), mencoba pratinjau amplop 3D/demo, lalu mengisi formulir pemesanan di `/orders` dan mengunggah bukti bayar QRIS. Hanya memiliki izin `INSERT` pada tabel `orders` dengan status awal `pending` dan `payment_verified = false`. |
| **Operator / Owner**                | Pemilik sistem yang mengakses rute privat `/admin` (tidak ditampilkan di navbar publik) dan melakukan autentikasi sebelum memverifikasi mutasi pembayaran, mem-publish tautan `/[slug]`, serta mengirim pesan serah terima ke pembeli.                                               |
| **Penerima Kapsul (Recipient)**     | Pengguna akhir yang membuka tautan `kapsul.id/[slug]` menggunakan PIN 4-digit untuk membaca surat dan berinteraksi dengan seluruh fitur di dalamnya. Hanya memiliki izin `SELECT` pada baris `orders` yang berstatus `published`.                                                    |

---

## 3. Kebutuhan Fungsional (Functional Requirements)

### 3.1. Modul 1 — Marketing Landing Page (`/`) & Preferensi Tampilan

- **FR-01 (Navigasi Publik Bersih & Pengalihan ke `/orders`):** Bilah navigasi utama hanya menampilkan tautan publik (**Beranda**, **Demo Kapsul**, tombol ganti tema **Light/Dark**, dan tombol CTA **Buat Kapsul** menuju `/orders`). Tautan menuju `/admin` disembunyikan dari navigasi utama dan hanya diakses secara privat.
- **FR-02 (Dukungan Light Mode & Dark Mode):** Sistem menyediakan tombol sakelar tema (_Sun/Moon_) yang otomatis mendeteksi preferensi sistem operasi (`prefers-color-scheme`) dan mengubah seluruh permukaan halaman (`/`, `/orders`, dan `/admin`) secara konsisten.
- **FR-03 (Pratinjau Amplop 3D & Interactive Mood Switcher):** Pengunjung dapat langsung menguji animasi pembukaan amplop 3D dari kartu _Hero_ serta mengeksplorasi tiga interaksi utama kapsul (_Amplop 3D Satu per Satu_, _Kupon Traktiran ke WA_, dan _Penghancur Overthinking_) melalui tab interaktif.
- **FR-04 (Pemilihan Tema Langsung ke Pemesanan):** Mengklik kartu pilihan tema pada Landing Page (**Warm Amber** untuk pasangan atau **Soft Rose** untuk sahabat) akan mengarahkan pengguna langsung ke `/orders` dengan tema yang sudah terpilih otomatis.

### 3.2. Modul 2 — Formulir Pemesanan & Pembayaran Pelanggan (`/orders`)

- **FR-05 (Konfigurasi Tema, URL Kustom & Keamanan):** Pembeli memilih tema (`pasangan` atau `sahabat`), menentukan _custom URL_ (`kapsul.id/[slug]` dengan sanitasi otomatis _kebab-case_), nama panggilan penerima, nama pengirim, PIN rahasia 4 digit (`^\d{4}$`), nomor WhatsApp tujuan kupon (`628...`), dan lagu latar.
- **FR-06 (Editor Wording 6 Kartu Kustom):** Sistem menyediakan antarmuka tab untuk mengubah judul dan isi pesan pada 6 kategori kartu (`kangen`, `capek`, `lapar`, `malam`, `debat`, `special`), dilengkapi tombol _Reset Template_ dan _Auto-Isi Contoh_ untuk simulasi cepat.
- **FR-07 (Pembayaran QRIS & Unggah Bukti Transfer):** Sistem menampilkan kode QRIS nominal Rp 49.000, kolom nama pengirim rekening/e-wallet, dan unggah screenshot bukti transfer (`PNG`/`JPG`) ke Supabase Storage bucket `payment-receipts`.
- **FR-08 (Konfirmasi Pesanan & Salin Format WA Admin):** Setelah pengiriman berhasil (`payment_verified = false`, `status = 'pending'`), sistem menampilkan ringkasan kode pesanan (`ORD-xxx`), tautan pesanan, PIN, serta tombol salin pesan konfirmasi ke WhatsApp Admin.

### 3.3. Modul 3 — Private Owner Dashboard (`/admin`)

- **FR-09 (Private Route & Login Gate):** Rute `/admin` wajib menampilkan layar kunci autentikasi (_Email Owner_ & _Password / Master Key_) sebelum menampilkan data pesanan, dan menyediakan tombol **Kunci Dashboard** untuk mengunci sesi kembali.
- **FR-10 (Ringkasan Metrik Real-Time):** Dasbor menampilkan 3 indikator utama: jumlah pelanggan yang sudah transfer (_Sudah Transfer_), akumulasi dana masuk (_Total Dana Masuk_), dan jumlah tautan kapsul yang sudah aktif (_URL Kapsul Aktif_).
- **FR-11 (Daftar Order Skalabel — Search, Filter & Pagination):** Untuk menangani volume pesanan yang banyak tanpa memakan ruang layar berlebih, daftar pesanan menggunakan kontainer bergulir (_max-height_ terkunci) dengan baris ringkas, pencarian real-time (berdasarkan `/slug`, nama penerima/pengirim, atau kode `ORD`), tab filter status (**Semua**, **Cek Bukti**, **Live**), serta kontrol paginasi halaman (`←` / `→`).
- **FR-12 (Inspeksi Bukti Transfer & Verifikasi Mutasi):** Operator dapat memperbesar gambar bukti transfer (_lightbox zoom_) dan menekan tombol **Verifikasi Mutasi** untuk mengubah status pembayaran menjadi valid (`payment_verified = true`).
- **FR-13 (Inspeksi 6 Kartu, Publikasi `/[slug]` & Serah Terima WA):** Operator dapat memeriksa seluruh isi 6 kartu kustom, menyalin _JSON snippet_, mengaktifkan rute `/[slug]` (`status = 'published'`) setelah pembayaran terverifikasi, serta menyalin pesan serah terima WhatsApp berisi link aktif dan PIN 4-digit.

### 3.4. Modul 4 — Aplikasi Kapsul Penerima (`/[slug]`)

- **FR-14 (Passcode Gate 4-Digit):** Halaman kapsul menampilkan layar kunci dengan karakter pendamping dan _keypad_ virtual 4-digit sebelum membuka isi kapsul.
- **FR-15 (Animasi Pembukaan Amplop 3D Interaktif):** Saat salah satu dari 6 kartu dipilih:
  1. Muncul amplop tertutup dengan segel hati dan tombol petunjuk **`Tap amplop untuk membuka`**.
  2. Setelah di-tap, tutup atas amplop berputar terbuka secara 3D (`rotateX(180deg)`) dan kertas surat meluncur keluar dari celah amplop.
  3. Kertas surat meluncur maju mendekati layar dalam perspektif 3D (`translateZ`) sebelum menampilkan modal isi surat lengkap.
- **FR-16 (Interaksi Spesifik per Kartu):**
  - _Kartu Kangen:_ Pemutar lagu spesial dan tombol kirim pelukan virtual (partikel hati melayang).
  - _Kartu Capek (Recharge Energi):_ Tombol ketuk kepala karakter (`+30%` per ketukan) hingga mencapai `100%` untuk membuka pose spesial _Love Doll_.
  - _Kartu Lapar / Bad Mood:_ Input makanan/jajanan kustom dan tombol klaim kupon yang membuka _deep link_ WhatsApp (`https://wa.me/{wa_number}?text=...`) ke nomor pengirim.
  - _Kartu Tengah Malam (Worry Shredder 3D):_ Area teks _ephemeral_ (tidak pernah disimpan ke database maupun penyimpanan lokal) untuk menuliskan pikiran berisik yang kemudian dihancurkan menjadi ledakan **`DESTROYED!!`** dan bertransisi 3D menjadi kartu afirmasi **`"I am here for u ❤️"`**.

---

## 4. Kebutuhan Non-Fungsional (Non-Functional Requirements)

| Kategori                  | Kode   | Spesifikasi & Target Kinerja                                                                                                                                                             |
| :------------------------ | :----- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Performa & Aset**       | NFR-01 | Menggunakan ikon vektor SVG _inline_ yang ringan dan kompatibel dengan React 18+ tanpa ketergantungan bundel eksternal yang berat, dengan target _First Contentful Paint_ `< 1.8 detik`. |
| **Keamanan & Privasi**    | NFR-02 | Kebijakan _Row Level Security (RLS)_ wajib aktif di Supabase. Data _Worry Shredder_ bersifat sementara di memori RAM sesi browser dan dihapus otomatis setelah animasi selesai.          |
| **Skalabilitas UI Admin** | NFR-03 | Antarmuka daftar pesanan di `/admin` harus tetap stabil dan ringkas pada skala ratusan pesanan melalui kombinasi pencarian, filter status, dan paginasi klien/server.                    |
| **Kompatibilitas & Tema** | NFR-04 | Responsif penuh pada layar mobile (`360px`) hingga desktop (`1440px`), mendukung _Light Mode_ dan _Dark Mode_ dengan kontras teks yang nyaman dibaca.                                    |

---

## 5. Kriteria Penerimaan (_Acceptance Criteria_) Rilis Production

1. **AC-01:** Pengunjung di Landing Page (`/`) dapat beralih antara _Light Mode_ dan _Dark Mode_, menguji animasi amplop 3D langsung di _Hero_, dan diarahkan ke `/orders` saat menekan tombol CTA atau kartu tema.
2. **AC-02:** Pembeli di `/orders` dapat mengedit 6 kartu, mengunggah bukti transfer QRIS, dan melihat pesan konfirmasi sukses beserta opsi salin pesan konfirmasi WA Admin.
3. **AC-03:** Rute `/admin` tidak muncul di navigasi publik, meminta autentikasi sebelum membuka dasbor, dan mendukung pencarian, filter, paginasi, zoom bukti transfer, verifikasi mutasi, serta publikasi `/[slug]`.
4. **AC-04:** Penerima di `/[slug]` dapat membuka kapsul dengan PIN 4-digit, menjalankan animasi pembukaan amplop 3D pada setiap kartu, mengisi ulang energi hingga `100%`, mengirim kupon traktiran ke WhatsApp, dan menghancurkan _overthinking_ menjadi kartu 3D `"I am here for u ❤️"`.
