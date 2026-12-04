# IMPLEMENTATION_PLAN.md — Eksekusi Bisnis Kapsul.id (Model B "Done-For-You" → Model A SaaS)

Dokumen ini adalah panduan langkah demi langkah untuk membawa **Kapsul.id** dari prototipe siap pakai menuju lingkungan **Production** dengan biaya infrastruktur minimal (Rp 0 – Rp 150.000 di fase awal) dan alur verifikasi pembayaran yang aman.

---

## Fase 1: Persiapan Infrastruktur Production (Hari 1–2)

Target fase ini adalah menyiapkan **1 repositori Next.js Multi-Tenant** dan **1 database Supabase** agar seluruh pesanan pelanggan berjalan di atas satu domain utama (misal: `kapsul.id/[slug]`).

### 1.1. Setup Database & Storage di Supabase (Tier Gratis)

1. Buat project baru di [supabase.com](https://supabase.com) (pilih region _Singapore_ untuk latensi tercepat di Indonesia).
2. Buka **SQL Editor → New Query**, tempelkan seluruh isi file **`supabase/schema.sql`**, lalu klik **Run**.
3. Pastikan komponen berikut sudah aktif:
   - Tabel **`public.orders`** untuk menyimpan `slug`, `theme`, `pin`, `wa_number`, `cards` (`JSONB`), `payer_name`, `payment_verified`, dan `status`.
   - View **`public.operator_revenue_summary`** untuk memantau jumlah pelanggan yang sudah transfer dan total omzet.
   - Storage Bucket **`payment-receipts`** untuk menyimpan gambar screenshot bukti transfer QRIS.
4. Salin **`NEXT_PUBLIC_SUPABASE_URL`** dan **`NEXT_PUBLIC_SUPABASE_ANON_KEY`** ke file `.env.local`.

### 1.2. Arsitektur Dynamic Route Next.js (`Single-Repo Multi-Tenant`)

Jangan membuat project Vercel baru untuk setiap pembeli. Gunakan satu codebase Next.js dengan struktur:

- `app/order/page.tsx` → Halaman **Form Pembeli** (kustomisasi 6 kartu + scan QRIS + upload bukti transfer ke Supabase Storage).
- `app/admin/page.tsx` → Halaman **Dashboard Operator** (dilindungi Supabase Auth login khusus kamu untuk verifikasi mutasi & mengubah `status` menjadi `'published'`).
- `app/[slug]/page.tsx` → Halaman **Kapsul Pelanggan** yang mengambil data dari tabel `orders` berdasarkan parameter `params.slug` di mana `status = 'published'`.

### 1.3. Hosting & Domain

- Deploy repositori ke **Vercel (Hobby / Free Tier)**—sudah mencukupi untuk puluhan ribu pengunjung bulanan.
- Hubungkan custom domain pendek yang mudah diingat (contoh: `.my.id` ~Rp 15.000/tahun atau `.id` / `.com` ~Rp 150.000–220.000/tahun).

---

## Fase 2: Operasional Model B "Done-For-You" (Minggu 1–4)

Target fase ini adalah **validasi pasar & meraih 30–50 penjualan pertama** dengan margin keuntungan >90%.

### 2.1. Skema Harga & Paket Penjualan

- **Paket Reguler (Rp 49.000):**
  - Pilih tema (_Dino Kuning_ atau _K-Pop Pink_).
  - Bebas tentukan URL kustom (`kapsul.id/nama-dia`), PIN 4-digit, dan nomor WhatsApp tujuan kupon.
  - Kustomisasi penuh teks untuk 6 kartu surat + fitur _Worry Shredder 3D_ & _Recharge Energi_.
- **Add-on Opsional (+Rp 15.000):**
  - Upload file lagu MP3 pilihan sendiri ke Supabase Storage / Cloudflare R2.

### 2.2. SOP Pemrosesan Order (SLA < 10 Menit)

1. **Notifikasi Masuk:** Sambungkan **Supabase Database Webhook** ke **Telegram Bot** pribadi kamu agar setiap kali ada baris baru di `public.orders` (`INSERT`), HP kamu langsung berbunyi lengkap dengan link gambar bukti transfernya.
2. **Verifikasi Mutasi (30 Detik):** Cek mutasi QRIS / e-wallet / m-Banking. Jika nominal Rp 49.000 sudah masuk, buka `/admin` dan klik **Verifikasi Mutasi & Publish**.
3. **Serah Terima:** Salin pesan template WhatsApp berisi tautan `https://kapsul.id/[slug]` beserta PIN 4-digit dan kirimkan ke pembeli.

---

## Fase 3: Strategi Akuisisi Pelanggan (TikTok, Reels & Shopee)

### 3.1. Konten Video Pendek (Organic Viral Hooks)

Rekam layar HP saat menjalankan interaksi paling emosional dari aplikasi:

- **Hook 1 (Worry Shredder 3D):** _"POV: Pacar/bestie kamu hobi overthinking jam 2 pagi, bikinin website yang bisa ngancurin pikiran berisiknya jadi 'I am here for u ❤️'..."_
- **Hook 2 (3D Envelope & Kupon WA):** _"Kado digital Rp 49 ribuan yang ada amplop 3D-nya dan tombol kupon makanan yang langsung masuk ke WhatsApp kamu..."_
- **Hook 3 (Edisi Sahabat K-Pop Pink):** _"Kirim link rahasia ini ke bestie kamu yang lagi burnout kerja/kuliah..."_

### 3.2. Kanal Distribusi

- **TikTok & Instagram Reels:** Arahkan bio link langsung ke `kapsul.id/order`.
- **Shopee / Tokopedia (Kategori Produk Digital):** Buka etalase jasa pembuatan kado digital untuk menangkap pembeli yang mencari _"kado anniversary unik"_ atau _"kado ulang tahun sahabat"_.

---

## Fase 4: Skalabilitas ke Model A Self-Service SaaS (Bulan ke-2+)

Begitu antrean order harian melebihi 15–20 pesanan/hari, gunakan pendapatan dari Model B untuk mengotomatisasi sistem sepenuhnya:

| Komponen             | Sebelum (Model B)                          | Sesudah (Model A Full SaaS)                                                                        |
| :------------------- | :----------------------------------------- | :------------------------------------------------------------------------------------------------- |
| **Verifikasi Bayar** | Upload screenshot QRIS + cek mutasi manual | Integrasi **Midtrans Snap / Xendit / Pakasir** (QRIS otomatis via Webhook)                         |
| **Aktivasi Link**    | Operator klik _Publish_ di `/admin`        | Webhook payment otomatis mengubah `payment_verified = true` & `status = 'published'` dalam 2 detik |
| **Pengiriman Link**  | Operator copy-paste pesan ke WhatsApp      | Halaman _Payment Success_ langsung menampilkan link aktif + QR Code siap bagikan                   |
| **Katalog Tema**     | 2 Tema Utama (_Dino Kuning_, _K-Pop Pink_) | Tambah 4+ tema musiman (_Retro Y2K_, _Midnight Galaxy_, _Matcha Minimalist_, _Graduation_)         |

---

## Checklist Kesiapan Go-Live Hari Ini

- [ ] Jalankan `supabase/schema.sql` di SQL Editor Supabase.
- [ ] Ganti gambar QRIS statis di `app/order/page.tsx` dengan QRIS Merchant / GoPay / Dana Bisnis milikmu.
- [ ] Uji coba 1 alur lengkap dari submit form → upload bukti → verifikasi di dashboard → buka `kapsul.id/[slug]` di HP.
- [ ] Siapkan 3 video pendek demonstrasi fitur (Amplop 3D, Kupon WA, dan Worry Shredder) untuk diunggah ke TikTok & Reels.
