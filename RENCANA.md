# Rencana web Notte

Status: demo beranda (tahap 1) sudah dibuat 25 Desember 2026, menunggu review. Belum ditawarkan ke pihak Notte. Jalankan dengan `npm run dev`.

## 1. Ringkasan

Web resmi Notte sebagai **satu pintu** ke Shopee, Tokopedia, WhatsApp, TikTok, dan Instagram, dengan katalog yang bisa dilihat sebelum membeli.

Bukan e-commerce: tidak ada keranjang, pembayaran, atau akun pembeli. Transaksi tetap di marketplace atau WhatsApp.

### Yang diketahui tentang Notte

Dari halaman publik (Beacons, katalog PDF, Tokopedia, X, statistik TikTok). Isi Instagram belum terbaca.

- Merchandise K-pop multifandom dari Jakarta, berdiri 2017.
- Custom tanpa minimum order, ada harga grosir dan channel affiliate.
- Banyak produk pre-order per batch, dan mereka juga membuat event (fun run, birthday cafe).
- Saat ini pusat tautannya Beacons, katalognya PDF 5 halaman di Google Drive.
- Form PO dan event meminta login Google.

### Pengunjung

Perempuan dan penggemar K-pop, terutama BTS. Kemungkinan besar datang dari HP lewat link di bio.

### Yang harus bisa mereka lakukan

1. Melihat produk dan harga.
2. Langsung ke barangnya di Shopee atau Tokopedia.
3. Pesan custom lewat WhatsApp.
4. Tahu PO dan event yang sedang buka.

## 2. Arah desain

Ramai, ceria, dan feminin. Referensi: halaman Golden Sweet Creations (Divi Pixel) dan Nutella Biscuits yang dikirim pada diskusi.

| Diambil dari referensi | Diterapkan di Notte |
|---|---|
| Judul sangat besar dan gemuk | Judul hero memenuhi lebar layar HP |
| Blok warna penuh per bagian | Tiap bagian beranda punya warna sendiri |
| Pinggiran meleleh atau bergelombang | Gelombang renda sebagai pemisah bagian |
| Foto produk dipotong dan melayang | Produk dipotong dari latar, dengan garis tepi putih seperti stiker |
| Cap bulat dengan teks melingkar | Cap "custom tanpa minimum order" |
| Teks berjalan | Deretan nama kategori produk |

**Ciri khas:** stiker produk bertepi putih, ditemani maskot alpaka. Hiasan lain dibuat seperlunya.

### Warna

Usulan awal. Cocokkan dengan kode warna resmi Notte kalau ada.

| Nama | Kode | Pakai untuk |
|---|---|---|
| Raspberry | `#CE2F66` | Hero, tombol utama |
| Lilac | `#C9B8F5` | Katalog, nuansa campaign BTS |
| Peach | `#FFC7A6` | Custom order, sambungan ke katalog lama |
| Susu | `#FFF6EE` | Latar dasar |
| Cokelat | `#4A2E2A` | Teks dan logo |

### Huruf

| Peran | Huruf | Catatan |
|---|---|---|
| Judul | Lilita One | Gemuk dan bulat |
| Isi | Nunito | Mudah dibaca di HP |
| Aksen kecil | Caveat | Hanya untuk tulisan tangan di samping produk |

Logo tetap memakai file asli Notte.

### Gerak

- Saat halaman dibuka, stiker produk masuk dan "menempel" satu kali.
- Teks berjalan di satu tempat saja.
- Di desktop, kartu produk terangkat sedikit saat kursor di atasnya. Di HP tidak ada efek hover.
- Semua gerak mati kalau pengguna memilih kurangi gerakan.

### Dihindari

- Gradasi ungu, efek kaca, cahaya neon.
- Semua bagian berbentuk kartu seragam.
- Emoji sebagai ikon.
- Testimoni atau angka karangan.
- Logo BTS atau foto resmi artis sebagai hiasan.

## 3. Halaman

**6 halaman.** Halaman detail produk adalah satu template yang dipakai semua produk.

| No | Halaman | Alamat | Isi |
|---|---|---|---|
| 1 | Beranda | `/` | Ringkasan semua hal utama |
| 2 | Katalog | `/katalog` | Semua produk, filter kategori dan fandom |
| 3 | Detail produk | `/katalog/[slug]` | Foto, harga, tombol Shopee, Tokopedia, WhatsApp |
| 4 | Custom order | `/custom` | Cara pesan, pilihan produk, jumlah, lanjut ke WhatsApp |
| 5 | PO dan event | `/po-event` | PO yang buka, jadwal, link daftar, arsip singkat |
| 6 | Tentang | `/tentang` | Cerita sejak 2017, reseller dan grosir, semua kontak |

### Susunan beranda (tampilan HP)

```
[ Logo                          Menu ]
[ HERO raspberry                     ]
[   judul besar                      ]
[   stiker produk melayang           ]
[   Lihat katalog | Custom order     ]
~~~~~~~~~~~~ gelombang ~~~~~~~~~~~~~~~
[ PO yang sedang buka + tanggal tutup]
[ teks berjalan: pouch, piyama, ...  ]
[ Produk unggulan (lilac)            ]
~~~~~~~~~~~~ gelombang ~~~~~~~~~~~~~~~
[ Custom dalam 3 langkah (peach)     ]
[ Event terdekat                     ]
[ Shopee | Tokopedia | WA | TikTok | IG ]
```

Catatan: tiga langkah custom memang berurutan (pilih produk, kirim desain, konfirmasi di WhatsApp).

### Responsif

Dirancang mulai dari HP, lalu **disusun ulang** untuk layar lebar, bukan sekadar diperbesar.

| Ukuran | Lebar layar | Kolom katalog |
|---|---|---|
| HP | di bawah 640 px | 2 |
| Tablet | 640 sampai 1023 px | 3 |
| Desktop | 1024 px ke atas | 4 |

| Bagian | HP | Desktop |
|---|---|---|
| Menu | Tombol menu | Semua link tampil di atas |
| Hero | Judul, lalu stiker di bawahnya | Judul di kiri, kolase stiker lebih besar di kanan |
| Filter katalog | Baris yang bisa digeser | Panel tetap di sisi kiri |
| Detail produk | Foto di atas, info di bawah | Foto di kiri, info dan tombol di kanan |
| Custom order | Langkah ke bawah | Langkah ke samping dengan ringkasan pesanan |
| PO dan event | Satu kolom | Dua kolom |

- Blok warna dan gelombang memenuhi lebar layar, isinya dibatasi 1280 px.
- Ukuran judul mengikuti lebar layar dengan `clamp()`.
- Efek hover hanya tambahan. Semua fungsi tetap bisa dipakai dengan sentuhan.
- Diuji di lebar 360, 768, 1366, dan 1920 px.

### Susunan beranda (tampilan desktop)

```
[ Logo      Katalog  Custom  PO dan event  Tentang        WhatsApp ]
[ HERO raspberry                                                   ]
[   judul besar                    |      kolase stiker produk     ]
[   Lihat katalog | Custom order   |      dan alpaka               ]
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ gelombang ~~~~~~~~~~~~~~~~~~~~~~~~~~~~
[ PO yang sedang buka             |  Event terdekat                ]
[ teks berjalan                                                    ]
[ Produk unggulan: 4 kolom (lilac)                                 ]
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ gelombang ~~~~~~~~~~~~~~~~~~~~~~~~~~~~
[ Custom: langkah 1        langkah 2        langkah 3     (peach)  ]
[ Shopee | Tokopedia | WA | TikTok | IG                            ]
```

## 4. Teknis

| Bagian | Pilihan |
|---|---|
| Framework | Nuxt (versi stabil terbaru), berbasis Vue |
| Bahasa | Vue dengan TypeScript |
| Gaya | CSS biasa dengan variabel warna |
| Animasi | CSS, GSAP hanya kalau perlu |
| Data | Google Sheet yang diisi admin Notte |
| Hasil build | Halaman statis |
| Hosting | Cloudflare Pages |
| Folder | `A:\notte-web` |

### Kolom Google Sheet

`nama`, `slug`, `kategori`, `fandom`, `harga`, `foto`, `link_shopee`, `link_tokopedia`, `status_po`, `tanggal_tutup_po`

Harga dan status PO dibaca langsung dari sheet. Produk baru perlu build ulang supaya punya halaman sendiri.

### Susunan folder

```
notte-web/
  RENCANA.md
  nuxt.config.ts
  app/
    pages/
      index.vue
      katalog/index.vue
      katalog/[slug].vue
      custom.vue
      po-event.vue
      tentang.vue
    components/
    assets/
  public/img/
  data/produk.json      data contoh sebelum sheet tersambung
```

## 5. Tahapan

| Tahap | Kerjaan | Selesai kalau |
|---|---|---|
| 0 | Setujui rencana ini | Halaman dan arah desain disepakati |
| 1 | Demo beranda | Tampil baik di HP dan desktop |
| 2 | Tawarkan ke Notte | Mereka tertarik, harga dan cakupan disepakati tertulis |
| 3 | Kumpulkan bahan | Logo, foto, harga, link, dan izin sudah diterima |
| 4 | Bangun 6 halaman | Semua link benar, tes di HP lolos |
| 5 | Revisi (usulan: maksimal 2 putaran) | Disetujui pemilik |
| 6 | Rilis dan serah terima | Domain aktif, admin bisa mengisi sheet |

## 6. Belum diputuskan

- [ ] Toko Tokopedia mana yang resmi: `notteid` (saat dicek sedang upgrade) atau `Notte.id_NEW`?
- [ ] Domain: `notte.id` tidak punya catatan DNS saat dicek. Ketersediaannya perlu dicek di registrar (domain `.id` butuh KTP).
- [ ] Harga jasa, DP, dan biaya perawatan.
- [ ] Siapa mengisi data produk setelah rilis.
- [ ] Apakah Notte punya foto produk berlatar polos untuk dipotong.

## 7. Catatan hak pakai

- Foto, logo, dan maskot milik Notte. Untuk web asli, pakai setelah mereka setuju.
- Demo sebelum ada persetujuan: jangan dipublikasikan, beri tulisan "konsep, bukan situs resmi".
- Banyak produk memuat wajah idol. Pemilihan foto yang tampil diputuskan Notte.
- Katalog memuat foto anak. Jangan dipakai tanpa izin orang tuanya.
