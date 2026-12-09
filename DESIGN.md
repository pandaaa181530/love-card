# DESIGN.md — Kapsul.id (Romantic Editorial Landing Page, Studio Ops & 3D Capsule)

**Versi Dokumen:** 2.1 (Final Production Delta — Price Anchoring Micro-Note & 3-Grid Printable Polaroid Flip)

---

## 0. Delta Context — Ringkasan Perubahan Desain & UI/UX (v2.0 → v2.1)

Bagian ini merangkum **perubahan visual dan interaksi spesifik** yang diterapkan pada rilis final (`app/page.tsx`) sebagai panduan langsung saat implementasi UI/UX:

1. **Landing Page (`/`) — Penempatan Harga Coret (*Price Anchoring Micro-Note*):**
   * **Perubahan:** Menghapus teks harga coret dari dalam tombol CTA Hero agar ukuran tombol tetap proporsional, bersih, dan elegan (`Buat Kapsul Cinta`).
   * **Posisi Baru:** Harga coret (`Sekali bayar ~~Rp 200.000~~ Rp 49.000 • Tautan aktif selamanya`) diletakkan sebagai catatan mikro tepat di bawah tombol CTA Hero, serta pada badge promo di bawah judul section **Pilih teman kecilnya** (`Sekali bayar ~~Rp 200.000~~ Rp 49.000 • Hemat 75% (Promo Terbatas)`).
2. **Form Pemesanan (`/orders` → Tab `6. Hari Spesial`) — Editor Time-Lock & 3-Grid Polaroid:**
   * **Perubahan:** Menambahkan panel konfigurasi khusus di bawah editor judul & isi Kartu #6 yang terdiri dari input `datetime-local` (*Tanggal & Jam Kapsul Terbuka*), pemilih 4 template bingkai Polaroid, 3 slot unggah foto (`Foto #1`, `Foto #2`, `Foto #3`) dengan pratinjau langsung, serta input *Caption Bawah Strip* dan *Pesan Rahasia di Balik Foto*.
3. **Kapsul Penerima (`/capsule` → Kartu #6 `special`) — Time-Locked Countdown, 3D Strip Flip & Download Siap Cetak:**
   * **State Terkunci (*Before Anniversary Date*):** Kartu #6 menampilkan badge amber `Time-Locked`. Saat dibuka, modal menampilkan kotak hitung mundur 4 kolom (**Hari, Jam, Menit, Detik**) dan tombol **`Simulasi Waktu Tiba (Buka Sekarang)`**.
   * **State Terbuka (*After Anniversary Date*):** Menampilkan **3-Grid Vertical Photobooth Polaroid Strip** (`max-w-[270px] h-[440px]`) dengan 4 pilihan tema bingkai (*Rose Love Film*, `Warm Amber Vintage`, `Midnight Starlight`, `Minimalist Cream`). Mengetuk strip memicu animasi rotasi 3D `180°` (`rotateY(180deg)`) yang memperlihatkan catatan rahasia tulisan tangan di sisi belakang, disertai tombol **`Download Polaroid (Siap Cetak PNG)`** di bawah strip.

---

## 1. Filosofi Desain & Arsitektur Tiga Permukaan

**Kapsul.id** dirancang dengan pendekatan **Three-Surface UI/UX Architecture** yang menyelaraskan emosi romantis di halaman depan, efisiensi tinggi di ruang kerja operasional, dan keceriaan interaktif di kapsul penerima:

1. **Seamless Romantic Editorial Landing Page (`/`):**
   * Mengusung nuansa tema **"Love"** yang hangat, intim, dan modern tanpa garis pemisah (*divider*) yang kaku antar-section. Seluruh bagian mengalir di atas satu kanvas bergradasi lembut (*soft blush-to-ivory* pada *Light Mode* dan *deep plum-charcoal* pada *Dark Mode*) dengan pendar cahaya radial organik dan wadah *glassmorphism*.
2. **Minimalist Adaptive Ops (`/orders` & Private `/admin`):**
   * Mengadopsi tata letak bersih berstruktur (*hairline borders* `1px`, kontras tinggi, dan kepadatan data optimal) yang sepenuhnya mendukung **Light Mode** dan **Dark Mode**, lengkap dengan kontrol pencarian dan paginasi pada `/admin` agar tetap hemat ruang saat pesanan berjumlah ratusan.
3. **Expressive & Playful Multi-Tenant Capsule (`/[slug]`):**
   * Menghadirkan pengalaman personal yang hidup melalui palet warna cerah sesuai tema (*Warm Amber* / *Soft Rose*), maskot interaktif, **3D Interactive Envelope Opening**, *Worry Shredder 3D*, serta **Time-Locked 3-Grid Polaroid Strip**.

---

## 2. Tipografi & Hierarki Editorial

* **Editorial Serif (`Playfair Display` & `Cormorant Infant`):** Digunakan khusus pada judul utama (`h1`, `h2`, `h3`) dan *wordmark* `kapsul.id` dengan lekuk serif tegas dan ekor huruf panjang yang estetik (tanpa tanda titik di akhir header agar terasa ringan).
* **Calligraphy Script (`Great Vibes`):** Digunakan sebagai aksen tulisan tangan kaligrafi pada **kata kunci emosional di setiap header section** pada Landing Page:
  * Hero: *"Simpan **cintamu** untuk hari saat kamu tidak di sebelahnya"*
  * Alur Singkat: *"Dari ceritamu, jadi **tautan rahasia** berdua"*
  * Fitur Kapsul: *"Tiga **interaksi** saat ia membuka kapsulmu"*
  * Pilihan Tema: *"Pilih **teman kecilnya**"*
* **Clean Modern Sans-Serif (`Plus Jakarta Sans`):** Digunakan untuk seluruh teks paragraf, isi surat di dalam kartu, kutipan penutup, tombol aksi, dan formulir pemesanan agar nyaman dibaca di layar ponsel maupun desktop.
* **Monospace (`JetBrains Mono` / system mono):** Digunakan untuk URL `kapsul.id/[slug]`, kode pesanan (`ORD-xxx`), indikator PIN 4-digit, timer hitung mundur, dan *JSON snippet*.

---

## 3. Sistem Warna (Light Mode & Dark Mode & Polaroid Templates)

### 3.1. Landing Page & Studio Adaptive Tokens

| Elemen | Light Mode (`colorScheme = 'light'`) | Dark Mode (`colorScheme = 'dark'`) |
| :--- | :--- | :--- |
| **Kanvas Utama** | `#FAFAF9` / Gradasi `#FFF6F8` → `#FFFDFD` | `#0C0C0E` / Gradasi `#130D11` → `#0E0B0D` |
| **Permukaan Kartu** | `#FFFFFF` / `bg-white/95` (`border-zinc-200/80`) | `#18181B` / `bg-zinc-900/90` (`border-zinc-800`) |
| **Teks Utama** | `#18181B` (`zinc-900`) | `#FFFFFF` / `#F4F4F5` (`zinc-100`) |
| **Teks Sekunder** | `#71717A` (`zinc-500`) | `#A1A1AA` (`zinc-400`) |
| **Aksen Romantis** | Rose `#E11D48` (`rose-600`) & Blush `#FFE4E6` | Rose `#FB7185` (`rose-400`) & Amber `#FCD34D` |
| **Glassmorphism** | `bg-white/45` + `backdrop-blur-md` + `border-white/80` | `bg-rose-950/25` + `backdrop-blur-md` + `border-rose-500/20` |

### 3.2. Consumer Capsule Theme Tokens (`/[slug]`)

| Token | Tema A: Warm Amber (`pasangan`) | Tema B: Soft Rose (`sahabat`) |
| :--- | :--- | :--- |
| `pageBg` | `#FFFDF5` (Warm Cream) | `#FFF5F9` (Sakura Blush) |
| `cardSoftBg` | `#FFF9E6` (Butter Cream) | `#FCE7F3` (Pastel Pink) |
| `borderColor` | `#D97706` / `#3E2723` | `#EC4899` / `#500724` |
| `accentMain` | `#FFD93D` (Warm Amber) | `#F472B6` (Soft Rose) |
| `heroGradient` | `linear-gradient(135deg, #FFD93D, #FDE047)` | `linear-gradient(135deg, #F9A8D4, #F472B6)` |

### 3.3. Empat Template Bingkai Polaroid 3-Grid (`POLAROID_TEMPLATES`)

| Template Key | Nama Tampilan | Palet Bingkai & Teks |
| :--- | :--- | :--- |
| `rose-love` | **Rose Love Film** | Gradasi pastel mawar (`#FFF1F5` → `#FFD6E3`), border `rose-300`, teks `rose-950`. |
| `warm-amber` | **Warm Amber Vintage** | Gradasi krem-amber hangat (`#FFFDF5` → `#FDE68A`), border `amber-300`, teks `amber-950`. |
| `midnight-star` | **Midnight Starlight** | Gradasi biru malam indigo (`#1E1B4B` → `#312E81`), border `indigo-400/70`, teks `indigo-50`. |
| `minimal-cream` | **Minimalist Cream** | Gradasi putih klasik (`#FFFFFF` → `#F4F4F5`), border `zinc-300`, teks `zinc-900`. |

---

## 4. Koreografi Animasi & Mikrointeraksi

### 4.1. Animasi Interaktif Kursor & Hover
* **Cursor-Following Glowing Heart:** Ikon hati lembut berpendar (`drop-shadow` rose) dan berdetak mengikuti koordinat kursor pengguna di seluruh layar tanpa menghalangi klik (`pointer-events-none`).
* **Glitter Sparkle Hover:** Saat kursor menyentuh (*hover*) tombol CTA utama, kartu tema, atau strip Polaroid, sistem memunculkan partikel kilau emas dan mawar (`Sparkles`) yang melayang naik dan menghilang halus.

### 4.2. Lima Animasi Bertema Cinta per Section di Landing Page (`/`)
1. **Section 1 (Hero) — Cupid Arrow Shooting Heart:** Panah Cupid melesat dari kiri bawah menembus hati, memicu reaksi pantulan lembut pada hati.
2. **Section 2 (Alur Singkat Timeline) — Orbiting Twin Hearts:** Dua hati kecil saling mengorbit mengelilingi titik pusat di samping *connected dashed timeline* (`1` → `2` → `3`).
3. **Section 3 (Tiga Interaksi Kapsul) — Floating Love Envelope:** Amplop surat dengan segel hati berdetak yang mengambang naik-turun di samping *Interactive Mood Switcher*.
4. **Section 4 (Pilih Teman Kecilnya) — Sparkling Beating Heart:** Hati yang berdenyut mengikuti ritme detak jantung alami disertai kilau bintang di sudut section.
5. **Section 5 (Closing Quote Card) — Radiating Love Ripple:** Gelombang cincin hati yang memancar keluar tepat di atas kartu kutipan penutup (*border `1px` light grey* dengan *box-shadow* tipis).

### 4.3. 3D Interactive Envelope Opening & 3D Polaroid Strip Flip
* **3D Envelope Opening (`/[slug]` & Hero Demo):**
  1. Amplop tertutup muncul dengan segel hati (`stage: 'closed'`).
  2. Tutup atas berputar terbuka `180°` pada sumbu atas (`rotateX(180deg)`), sementara lembaran surat meluncur naik keluar dari celah amplop (`stage: 'opening'`).
  3. Kertas meluncur maju mendekati layar dalam ruang perspektif 3D (`perspective: 1200px`, `translateZ(280px)`) sebelum menampilkan isi surat (`stage: 'zooming'`).
* **3D Polaroid Strip Flip & Printable Export (`/[slug]` — Kartu #6):**
  * Menggunakan kontainer `.polaroid-3d-scene` (`perspective: 1100px`) dan `.polaroid-3d-inner` (`transform-style: preserve-3d`). Saat di-tap, kelas `.is-flipped` memutar kartu `rotateY(180deg)` sehingga sisi belakang (`SECRET NOTE • POLAROID BACK`) tampil menggantikan sisi depan (3 foto vertikal).
  * Tombol **`Download Polaroid (Siap Cetak PNG)`** menjalankan fungsi *client-side canvas rendering* beresolusi `720px` (dengan rasio foto *cover-crop*, bingkai bertema, dan caption bawah) untuk diunduh langsung ke perangkat penerima.

---

## 5. Arsitektur Rute & Navigasi

```
kapsul.id
├── /                 ──► Marketing Landing Page (Public • Seamless Love Theme + Price Anchor Micro-Note)
├── /orders           ──► Form Pemesanan Pembeli (Public • 6-Card Editor + Time-Lock & 3-Grid Polaroid + QRIS)
├── /capsule (/[slug])──► Kapsul Penerima (Public • 4-Digit PIN + 3D Envelope + Countdown & Printable Polaroid)
└── /admin            ──► Private Owner Dashboard (Hidden Route • Login Gate + Search/Filter/Pagination)
```