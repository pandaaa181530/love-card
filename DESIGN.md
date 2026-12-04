# DESIGN.md — Kapsul.id (Romantic Editorial Landing Page, Studio Ops & 3D Capsule)

## 1. Filosofi Desain & Arsitektur Tiga Permukaan

**Kapsul.id** dirancang dengan pendekatan **Three-Surface UI/UX Architecture** yang menyelaraskan emosi romantis di halaman depan, efisiensi tinggi di ruang kerja operasional, dan keceriaan interaktif di kapsul penerima:

1. **Seamless Romantic Editorial Landing Page (`/`):**
   - Mengusung nuansa tema **"Love"** yang hangat, intim, dan modern tanpa garis pemisah (_divider_) yang kaku antar-section. Seluruh bagian mengalir di atas satu kanvas bergradasi lembut (_soft blush-to-ivory_ pada _Light Mode_ dan _deep plum-charcoal_ pada _Dark Mode_) dengan pendar cahaya radial organik dan wadah _glassmorphism_.
2. **Minimalist Adaptive Ops (`/orders` & Private `/admin`):**
   - Mengadopsi tata letak bersih berstruktur (_hairline borders_ `1px`, kontras tinggi, dan kepadatan data optimal) yang sepenuhnya mendukung **Light Mode** dan **Dark Mode**, lengkap dengan kontrol pencarian dan paginasi pada `/admin` agar tetap hemat ruang saat pesanan berjumlah ratusan.
3. **Expressive & Playful Multi-Tenant Capsule (`/[slug]`):**
   - Menghadirkan pengalaman personal yang hidup melalui palet warna cerah sesuai tema (_Warm Amber_ / _Soft Rose_), maskot interaktif, **3D Interactive Envelope Opening**, dan _Worry Shredder 3D_.

---

## 2. Tipografi & Hierarki Editorial

Kombinasi tiga keluarga huruf digunakan untuk menciptakan kontras antara keanggunan surat cinta dan keterbacaan antarmuka modern:

- **Editorial Serif (`Playfair Display` & `Cormorant Infant`):** Digunakan khusus pada judul utama (`h1`, `h2`, `h3`) dan _wordmark_ `kapsul.id` dengan lekuk serif tegas dan ekor huruf panjang yang estetik (tanpa tanda titik di akhir header agar terasa ringan).
- **Calligraphy Script (`Great Vibes`):** Digunakan sebagai aksen tulisan tangan kaligrafi pada **kata kunci emosional di setiap header section** pada Landing Page:
  - Hero: _"Simpan **cintamu** untuk hari saat kamu tidak di sebelahnya"_
  - Alur Singkat: _"Dari ceritamu, jadi **tautan rahasia** berdua"_
  - Fitur Kapsul: _"Tiga **interaksi** saat ia membuka kapsulmu"_
  - Pilihan Tema: _"Pilih **teman kecilnya**"_
- **Clean Modern Sans-Serif (`Plus Jakarta Sans`):** Digunakan untuk seluruh teks paragraf, isi surat di dalam kartu, kutipan penutup, tombol aksi, dan formulir pemesanan agar nyaman dibaca di layar ponsel maupun desktop.
- **Monospace (`JetBrains Mono` / system mono):** Digunakan untuk URL `kapsul.id/[slug]`, kode pesanan (`ORD-xxx`), indikator PIN 4-digit, dan _JSON snippet_.

---

## 3. Sistem Warna (Light Mode & Dark Mode)

### 3.1. Landing Page & Studio Adaptive Tokens

| Elemen              | Light Mode (`colorScheme = 'light'`)                   | Dark Mode (`colorScheme = 'dark'`)                           |
| :------------------ | :----------------------------------------------------- | :----------------------------------------------------------- |
| **Kanvas Utama**    | `#FAFAF9` / Gradasi `#FFF6F8` → `#FFFDFD`              | `#0C0C0E` / Gradasi `#130D11` → `#0E0B0D`                    |
| **Permukaan Kartu** | `#FFFFFF` / `bg-white/95` (`border-zinc-200/80`)       | `#18181B` / `bg-zinc-900/90` (`border-zinc-800`)             |
| **Teks Utama**      | `#18181B` (`zinc-900`)                                 | `#FFFFFF` / `#F4F4F5` (`zinc-100`)                           |
| **Teks Sekunder**   | `#71717A` (`zinc-500`)                                 | `#A1A1AA` (`zinc-400`)                                       |
| **Aksen Romantis**  | Rose `#E11D48` (`rose-600`) & Blush `#FFE4E6`          | Rose `#FB7185` (`rose-400`) & Amber `#FCD34D`                |
| **Glassmorphism**   | `bg-white/45` + `backdrop-blur-md` + `border-white/80` | `bg-rose-950/25` + `backdrop-blur-md` + `border-rose-500/20` |

### 3.2. Consumer Capsule Theme Tokens (`/[slug]`)

| Token          | Tema A: Warm Amber (`pasangan`)             | Tema B: Soft Rose (`sahabat`)               |
| :------------- | :------------------------------------------ | :------------------------------------------ |
| `pageBg`       | `#FFFDF5` (Warm Cream)                      | `#FFF5F9` (Sakura Blush)                    |
| `cardSoftBg`   | `#FFF9E6` (Butter Cream)                    | `#FCE7F3` (Pastel Pink)                     |
| `borderColor`  | `#D97706` / `#3E2723`                       | `#EC4899` / `#500724`                       |
| `accentMain`   | `#FFD93D` (Warm Amber)                      | `#F472B6` (Soft Rose)                       |
| `heroGradient` | `linear-gradient(135deg, #FFD93D, #FDE047)` | `linear-gradient(135deg, #F9A8D4, #F472B6)` |

---

## 4. Koreografi Animasi & Mikrointeraksi

### 4.1. Animasi Interaktif Kursor & Hover

- **Cursor-Following Glowing Heart:** Ikon hati lembut berpendar (`drop-shadow` rose) dan berdetak mengikuti koordinat kursor pengguna di seluruh layar tanpa menghalangi klik (`pointer-events-none`).
- **Glitter Sparkle Hover:** Saat kursor menyentuh (_hover_) tombol CTA utama, kartu tema, atau artefak interaktif, sistem memunculkan partikel kilau emas dan mawar (`Sparkles`) yang melayang naik dan menghilang halus.

### 4.2. Lima Animasi Bertema Cinta per Section di Landing Page (`/`)

Setiap bagian pada halaman depan memiliki satu elemen visual bertema cinta di dalam kapsul _glassmorphism_ agar halaman terasa hidup namun tetap seimbang:

1. **Section 1 (Hero) — Cupid Arrow Shooting Heart:** Panah Cupid melesat dari kiri bawah menembus hati, memicu reaksi pantulan lembut pada hati.
2. **Section 2 (Alur Singkat Timeline) — Orbiting Twin Hearts:** Dua hati kecil saling mengorbit mengelilingi titik pusat di samping _connected dashed timeline_ (`1` → `2` → `3`).
3. **Section 3 (Tiga Interaksi Kapsul) — Floating Love Envelope:** Amplop surat dengan segel hati berdetak yang mengambang naik-turun di samping _Interactive Mood Switcher_.
4. **Section 4 (Pilih Teman Kecilnya) — Sparkling Beating Heart:** Hati yang berdenyut mengikuti ritme detak jantung alami disertai kilau bintang di sudut section.
5. **Section 5 (Closing Quote Card) — Radiating Love Ripple:** Gelombang cincin hati yang memancar keluar tepat di atas kartu kutipan penutup (_border `1px` light grey_ dengan _box-shadow_ tipis).

### 4.3. 3D Interactive Envelope Opening Sequence (`/[slug]` & Hero Demo)

1. **Tahap 1 — Amplop Tertutup (`stage: 'closed'`):** Amplop muncul dengan segel hati di tengah dan tombol **`Tap amplop untuk membuka`**. Kertas surat berada tersembunyi di dalam kantong amplop (`translateY(34px) scale(0.84)`).
2. **Tahap 2 — Flap Terbuka & Kertas Meluncur Keluar (`stage: 'opening'`):** Tutup atas berputar terbuka `180°` pada sumbu atas (`rotateX(180deg)`), sementara lembaran surat meluncur naik keluar dari celah amplop (`translateY(-96px) rotateX(14deg) translateZ(26px)`).
3. **Tahap 3 — 3D Glide Forward (`stage: 'zooming'`):** Kertas terlepas ke lapisan depan (`z-index: 40`) dan meluncur maju mendekati layar dalam ruang perspektif 3D (`perspective: 1200px`, `translateZ(280px)`, `scale(1.36)`) sebelum membuka modal isi surat.

### 4.4. Worry Shredder 3D & Energy Recharge 100%

- **Worry Shredder 3D:** Tulisan pikiran berisik meledak menjadi **`💥 DESTROYED!!`** lalu bertransisi dengan rotasi perspektif 3D (`rotateX(-58deg) rotateY(22deg)` → `0deg`) menjadi kartu afirmasi **`"I am here for u ❤️"`**.
- **Energy Recharge 100%:** Mengetuk kepala karakter menaikkan baterai semangat (`+30%`) hingga penuh `100%` dan membuka pose spesial **Love Doll** yang memeluk hati.

---

## 5. Arsitektur Rute & Navigasi

```
kapsul.id
├── /                 ──► Marketing Landing Page (Public • Seamless Love Theme • CTA ke /orders)
├── /orders           ──► Form Pemesanan Pembeli (Public • 6-Card Editor + QRIS Upload)
├── /capsule (/[slug])──► Kapsul Penerima (Public • 4-Digit PIN + 3D Envelope + WA Coupon)
└── /admin            ──► Private Owner Dashboard (Hidden Route • Login Gate + Search/Filter/Pagination)
```
