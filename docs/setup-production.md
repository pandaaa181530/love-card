# Menjalankan Kapsul Digital

## Pembaruan alur Desember 2026

Landing page berada di `/`, form pemesanan di `/orders`, dan `/order` mengalihkan ke form baru. Pilihan tema dari landing dibawa melalui `?theme=pasangan` atau `?theme=sahabat`. Setelah submit berhasil, pembeli melihat kode pesanan, tautan kapsul, PIN, dan pesan konfirmasi yang bisa disalin untuk Admin. Tautan baru aktif sesudah pembayaran diverifikasi dan pesanan dipublikasikan.

Dashboard hanya diakses dengan mengetik `/admin`; tidak ada tautan dashboard di navbar publik. Login dan otorisasi API tetap wajib. Preferensi light/dark disimpan pada perangkat dan berlaku untuk landing, form, dan admin.

Untuk database yang sudah menjalankan skema lama, jalankan `supabase/migrations/20261204_reserve_orders_route.sql` agar slug `orders` menjadi nama rute yang dicadangkan. Jika sudah ada pesanan dengan slug tersebut, selesaikan konflik slug sebelum migrasi; migrasi tidak mengganti pesanan pelanggan secara otomatis. Database baru cukup menjalankan `supabase/schema.sql`.

Kode memakai Supabase untuk pesanan dan autentikasi, Cloudinary untuk lagu dan bukti bayar. Belum ada layanan cloud yang dibuat atau diaktifkan dari workspace ini.

## 1. Supabase

1. Buat project Supabase, buka SQL Editor, jalankan `supabase/schema.sql` sekali pada database baru.
2. Di Authentication → Users, buat akun operator dengan email dan password sendiri. Jangan memakai password simulasi.
3. Di Settings → API Keys → Publishable and secret API keys, salin Publishable key ke `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` dan Secret key ke `SUPABASE_SECRET_KEY` dalam `.env.local`. Project URL dari dialog Connect masuk ke `NEXT_PUBLIC_SUPABASE_URL`. Secret key hanya untuk server, jangan diberi awalan `NEXT_PUBLIC_`. Nama lama `NEXT_PUBLIC_SUPABASE_ANON_KEY` dan `SUPABASE_SERVICE_ROLE_KEY` tetap didukung sebagai fallback.
4. Isi `ADMIN_EMAIL` dengan email operator tersebut. Akun lain ditolak API meskipun berhasil login Supabase.

Tabel dilindungi RLS dan tidak dapat dibaca/ditulis langsung oleh browser. API server memvalidasi input dan operator. Isi surat dan nomor WA baru dikirim ke penerima setelah PIN benar; bukti bayar hanya dikirim ke operator. Ini sengaja lebih ketat daripada SELECT publik pada SRS yang dapat membocorkan PIN dan surat.

## 2. Cloudinary

1. Buat akun dan Product Environment di Cloudinary.
2. Buka API Keys, salin cloud name, API key, dan API secret ke environment server sesuai `.env.example`.
3. Tidak perlu unsigned upload preset. API aplikasi membuat signature upload dengan folder dan tipe `authenticated`.
4. Browser mengunggah langsung ke Cloudinary: PNG/JPEG hingga 5 MB untuk bukti bayar, MP3 hingga 20 MB untuk lagu default.
5. Aplikasi menyimpan referensi aset dan menghasilkan signed delivery URL hanya untuk operator atau penerima yang memasukkan PIN benar. Jangan ubah receipt menjadi public upload.

Jika form gagal setelah upload, aset yang belum terhubung dengan order dapat tertinggal. Periksa folder `kapsul/receipts` dan `kapsul/audio` secara berkala sebelum volume pesanan membesar.

## 3. QRIS dan lagu

1. Setelah memiliki QRIS bisnis asli, simpan sebagai file gambar di `public/qris.png` atau hosting gambar tepercaya.
2. Isi `NEXT_PUBLIC_QRIS_IMAGE_URL=/qris.png` (atau URL HTTPS gambar). Aplikasi tidak menerima pesanan sebelum nilai ini diisi. Gambar QR contoh dari simulasi tidak dipakai untuk pembayaran.
3. Operator memeriksa mutasi sebenarnya sebelum Verifikasi Mutasi. Gambar bukti bayar tidak otomatis dianggap pembayaran valid.
4. Pembeli dapat mengunggah lagu default. Penerima tetap dapat memilih lagu lokal, tanpa mengubah lagu tersimpan. Pastikan izin penggunaan lagu untuk layanan komersial; file lagu bawaan perlu ditinjau sebelum peluncuran.

## 4. Vercel

1. Isi seluruh environment dari `.env.example` di Settings → Environment Variables.
2. Deploy ulang. Root `/` mengarahkan ke `/order`; operator masuk melalui `/admin`.
3. Kirim order percobaan, periksa pesanan pending dan pastikan URL belum tersedia. Login operator, periksa bukti, verifikasi mutasi, lalu Publish.
4. Buka URL dari tombol operator. Sebelum PIN benar, surat tidak dikirim ke browser. Uji empat digit PIN, keenam kartu, audio, reset progres, kupon WhatsApp, dan Worry Shredder.
5. Generator serah terima memakai origin situs aktif, sehingga tidak memerlukan domain `kapsul.id` untuk pengujian.

PIN mengikuti SRS terbaru: empat digit per pesanan. Progres kartu dan energi disimpan per slug pada perangkat penerima; PIN dan worry tidak disimpan di localStorage. Login operator memakai cookie Supabase SSR; `proxy.ts` memvalidasi dan memperbarui sesi pada halaman admin serta API pesanan. API memverifikasi user dan email operator sebelum memberi akses. Dashboard mengambil data ulang setiap 15 detik. Tombol Logout menghapus sesi Supabase.

## Pemeriksaan

### Harga dinamis

Jalankan `supabase/migrations/20261205_dynamic_pricing.sql` pada database lama sebelum menerima pesanan baru. Database baru memakai `supabase/schema.sql` yang sudah memuat tabel `pricing_settings`. Nilai awal adalah harga jual Rp49.000 dan harga acuan Rp199.000 (75% OFF setelah pembulatan). Login `/admin`, lalu ubah bagian **Harga & promo kapsul**. Harga acuan boleh dikosongkan untuk menyembunyikan coretan dan diskon. Acuan tidak boleh lebih rendah daripada harga jual.

Landing dan form membaca harga melalui `/api/pricing`; hanya operator yang dapat mengubahnya. Nominal pesanan tersimpan di `payment_amount` dan tidak mengikuti perubahan berikutnya. Server menolak checkout dengan harga yang sudah berubah dan meminta pembeli meninjau ulang nominal. Jika database harga belum tersedia, landing menampilkan nilai awal, sementara checkout dinonaktifkan. QRIS statis bisnis harus mendukung nominal yang dimasukkan pembeli; jika gambar QRIS mengunci nominal, perbarui QRIS ketika mengubah harga.

Transisi tema memakai View Transition API dengan penyebaran melingkar dari tombol. Preferensi reduced motion dan browser tanpa dukungan API memakai pergantian tema biasa. Semua pilihan dropdown aktif menggunakan komponen `components/ui/select.tsx` dengan keyboard, fokus, serta item ber-padding.

Frontend aktif dipisahkan di `components/marketing` (section landing dan demo) serta `components/capsule` (form, admin, penerima, amplop, surat, dan state controller). `components/ui/icons.tsx` dan maskot dipakai ulang. `nailong_open_when_digital_capsule_next_js.tsx` tetap menjadi referensi desain, bukan entry aplikasi. View admin, penerima, dan modal dimuat dinamis; efek kursor memakai requestAnimationFrame tanpa state React per gerakan. Tailwind hanya memindai `app` dan `components` agar file referensi/simulasi tidak menambah utility CSS produksi.

`npm run build` memeriksa kompilasi dan TypeScript. `node tests/smoke.mjs` memeriksa rute publik dan penolakan akses API tanpa login, dengan build yang sudah ada. Uji integrasi cloud dan pembayaran nyata wajib diselesaikan setelah environment diisi. Target FCP SRS belum diukur.

Konfigurasi anniversary tersimpan di JSONB `cards.special`; tidak memerlukan migrasi database. Tanggal dan waktu dipilih melalui React DatePicker berbahasa Indonesia yang mengikuti tema serta zona waktu perangkat pembeli, lalu dikirim sebagai ISO dengan zona waktu. Foto PNG/JPEG di atas 5 MB otomatis diperkecil di frontend menjadi JPEG di bawah 5 MB, dengan sisi terpanjang maksimal 2560 px dan rasio aspek tetap. Foto kecil tidak diubah. Kompresi JPEG dapat mengurangi detail; transparansi diratakan ke putih. Status pemrosesan terlihat per slot dan pengiriman pesanan menunggu proses selesai. Reset atau pergantian tema membatalkan penerapan hasil foto yang masih diproses. File diunggah langsung ke folder authenticated `kapsul/photos` di Cloudinary. Server tetap memverifikasi signature, folder, format, dan ukuran maksimal 5 MB sebelum menyimpan URL, lalu menandatangani URL pengiriman setelah PIN benar. Pesanan lama tanpa field anniversary tetap dapat dibuka.

Countdown dan tombol **Simulasi Waktu Tiba** mengikuti referensi v2.1. Time-lock merupakan interaksi tampilan yang dapat disimulasikan oleh penerima; bukan pembatas akses server berdasarkan tanggal. Surat tetap dilindungi gerbang PIN yang ada. Polaroid diunduh sebagai PNG 720 × 1442 px; slot foto kosong menampilkan placeholder. Resolusi hasil cetak juga bergantung pada kualitas foto yang diunggah. Jalankan `node tests/anniversary.mjs` untuk pemeriksaan countdown, zona waktu, dan validasi metadata.
