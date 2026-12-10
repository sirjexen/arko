# ARKO — Discipline in Every Second

Website brand fiktif ARKO, chronograph olive bergaya militer premium, untuk Project UAS Media Sosial dan Periklanan, Universitas Budi Luhur.

## Cara membuka

Situs ini statis: buka `index.html` di browser, atau jalankan server lokal dari folder ini (`python3 -m http.server 3000`) lalu buka `http://localhost:3000`. Untuk fitur install/offline (PWA), buka lewat `http://localhost` atau `https://` — bukan `file://`.

## Isi folder

- `index.html` — seluruh halaman: splash, hero, Field Time (jam live, stopwatch, panel zona waktu, tantangan 60 detik), putar produk 360°, manifesto, detail empat zoom komponen + anatomi hotspot, konfigurator strap + preview ukiran, galeri, bagian media sosial, teaser VOLT + strip detail, enam platform kampanye + simulator + dashboard metrik, countdown Menuju Akhir Tahun, caption + CTA, footer.
- `assets/` — foto final: hero (`arko-hero`), tiga varian strap dengan crop identik (`arko-strap-olive`, `arko-strap-hitam`, `arko-strap-coklat`), empat zoom komponen (`arko-zoom-kaca`, `arko-zoom-bezel`, `arko-zoom-crown`, `arko-zoom-strap`), poster kampanye (`arko-poster`, `arko-poster-terjun`), foto profil (`arko-profil`), set VOLT (`arko-volt-depan`, `arko-volt-samping`, `arko-volt-sensor`, `arko-volt-pergelangan`, `arko-volt-layar`, `arko-volt-crown`), sudut putar (`arko-angle-left`, `arko-angle-right`), caseback (`arko-caseback`), lifestyle (`arko-wrist`), wordmark transparan `arko-logo.png`, favicon `arko-favicon.png`, ikon PWA `icon-192.png` + `icon-512.png`, dan enam font self-hosted Archivo + Oswald.
- `manifest.webmanifest`, `sw.js` — manifest dan service worker PWA.

## Fitur interaktif

- **Splash sinematik** — ±2 detik, logo transparan + slogan + garis loading + hitungan detik; bisa dilewati dengan klik dan tidak menghalangi konten bila JavaScript gagal.
- **Field Time** — jam live mengikuti zona waktu perangkat; jarum detik sweep halus dari milidetik nyata (`requestAnimationFrame`).
- **Stopwatch chronograph** — Start / Stop / Reset, jarum subdial dan angka sampai perseratus detik dari milidetik nyata; saat berhenti hasil akhirnya terkunci dan berlabel "Disiplin berjalan" selama berjalan.
- **Tantangan Disiplin 60 detik** — lingkaran progres presisi di atas stopwatch yang sama; di akhir muncul hasil dan gelar disiplin, bisa diulang dan dibagikan sebagai teks caption yang dapat disalin.
- **Suara detak** — tombol mati/hidup, tanpa autoplay (WebAudio baru dibuat setelah klik), detak mengikuti detik nyata, volume rendah, dan berhenti total saat dimatikan.
- **Putar produk 360°** — drag ke kiri/kanan atau tombol panah untuk memutar tampilan; pantulan cahaya ikut bergeser. `touch-action: pan-y` menjaga scroll vertikal di ponsel tetap normal. Bisa dioperasikan dengan tombol panah saat fokus pada panggung.
- **Panel komando zona waktu** — Jakarta, Tokyo, London, New York; offset UTC dihitung ulang dari zona masing-masing.
- **Anatomi produk** — lima hotspot (bezel, subdial, crown & pusher, strap, casing) dengan panel yang bertukar halus tanpa menggeser layout; target sentuh 44 px di ponsel.
- **Konfigurator strap** — Canvas Olive, Canvas Hitam, Kulit Coklat, memakai tiga foto dengan crop, skala, dan posisi jam yang identik. Chronograph, dial, casing, subdial, dan logo tidak berubah; hanya strap.
- **Detail empat zoom** — kaca, bezel, crown, dan strap difoto terpisah dari jarak dekat, ditampilkan satu per satu.
- **Media sosial** — Instagram, X, YouTube, TikTok, dan Facebook @arkochronograph, ditautkan di bagian sendiri dan di footer, plus video pertama di YouTube.
- **Kontak** — email bisnis `arkowatch@proton.me` di bagian Pemesanan (di samping tombol WhatsApp Business) dan di footer.
- **Teaser VOLT** — lini kedua (smartwatch) dengan foto depan, samping, sensor belakang, layar, crown, dan pergelangan; ARKO tetap pusat brand.
- **Preview ukiran** — ketik maksimal 14 karakter untuk melihat preview tipografi pada caseback. Ini preview konsep, bukan produk final.
- **Enam platform, satu nada** — daftar platform sekaligus simulatornya dalam satu blok: klik baris YouTube, TikTok, Threads/X, LinkedIn, WhatsApp Business, atau Google Ads untuk melihat mockup format, caption, durasi, tujuan funnel, dan metrik utama. Navigasi baris bisa dengan panah atas/bawah.
- **Dashboard metrik** — reach, engagement, CTR, conversion bergerak halus dengan grafik kecil per platform. Label jelas: simulasi target kampanye, bukan data asli.
- **Mode Disiplin (easter egg)** — ketik `DISCIPLINE` atau klik logo lima kali: cahaya olive lebih pekat, jarum Field Time bronze, slogan tampil lebih besar. Keluar lewat tombol "Keluar" atau tombol Escape.
- **Countdown akhir tahun** — 31 Desember 2026, 23.59 WIB (target mudah diubah pada blok `Countdown menuju akhir tahun` di akhir skrip).
- **Kirim pesan** — tombol salin menyalin pesan pemesanan resmi; tanpa nomor WhatsApp palsu dan tanpa harga final.

## PWA

- `manifest.webmanifest` memakai ikon `assets/icon-192.png` dan `assets/icon-512.png` (termasuk maskable), `start_url` relatif, theme/background `#111312`.
- `sw.js` memakai cache bernama (`arko-v9`), menghapus cache versi lama saat aktivasi, dan strategi network-first untuk navigasi + cache-first untuk aset. Naikkan nama cache setiap rilis agar tidak mengunci versi lama.
- Service worker hanya didaftarkan pada `http`/`https`; membuka `index.html` langsung dari disk tetap berjalan penuh tanpa PWA.

## Catatan teknis

- Palet: Arko Black #111312, Deep Field Olive #3F4633, Field Olive #5A6148, Bone White #F2EFE6, Desert Tan #B49A72 (aksen; sedikit lebih hangat pada pagi dan sore).
- Suasana mengikuti jam lokal perangkat (`data-daypart`): cahaya latar dan aksen berubah pagi, siang, sore, malam; badge Field Time ikut menyesuaikan. Identitas hitam-olive tetap dominan.
- Splash ±2 detik, bisa dilewati dengan klik. Tanpa JavaScript, splash disembunyikan otomatis oleh CSS (3,2 detik) dan seluruh konten tetap tampil.
- Animasi (parallax, tilt 3D, cursor glow, magnetic button, glow berdenyut, marquee, reveal) otomatis mati saat `prefers-reduced-motion: reduce` dan tidak aktif pada layar sentuh.
