# Portofolio Dimas Kartiko Aji

Website satu halaman, dibuat dengan React dan Vite.
Catatan kerja (konsep, aturan, dan tahapan) ada di `AGENTS.md`, hanya di laptop dan tidak ikut di-upload.

## Menjalankan

Butuh Node.js. Jalankan dari folder ini:

```
npm install      # sekali saja, saat pertama kali
npm run dev      # buka http://localhost:5173
npm test         # cek data di isi.js
npm run build    # hasil jadi ada di folder dist/
```

Animasi menyala untuk semua pengunjung. Yang perangkatnya meminta gerakan dikurangi (di Windows: Animation effects mati)
mendapat tombol "Turn off animations" di pojok kiri bawah. Untuk melihat versi diam, buka alamat dengan `?animation=off`.

## Isi folder

```
index.html              judul tab, deskripsi untuk Google, font
public/                 file yang dipakai apa adanya: logo, logos/, photos/, certificates/
src/
  isi.js                SEMUA TEKS WEBSITE
  App.jsx               susunan halaman dan daftar menu
  App.css               tata letak dan warna
  animasi.css           semua gerakan
  gerak.js              menentukan animasi jalan atau diam
  hooks.js              scroll halus, muncul saat scroll, menu aktif
  waktu.js              hitungan tanggal dan lama kerja
  isi.test.js           tes untuk isi.js dan waktu.js
  bagian/               satu file per bagian: Hero, Pengalaman, Pekerjaan, Pendidikan, Keahlian, Kegiatan, Sertifikat, Kontak
  components/
    Bagian.jsx          kerangka tiap bagian: setinggi layar, pemandangan di belakang, isi di depan
    Latar.jsx           pemandangan tiap bagian: awan, menara, gudang, kampus, kabel, rak, antena, ruang server
    Hujan.jsx           hujan dan petir di latar, dari 21st.dev
    Pembuka.jsx         terminal pembuka yang mengetik sendiri
    DiagramJaringan.jsx gambar rak server di hero
    Maskot.jsx          gambar teknisi berjas hujan
    MaskotPojok.jsx     maskot di kanan bawah dengan balon kata
    PillNav.jsx, .css   navbar dari React Bits, sebaiknya jangan diubah
```

## Mau mengubah apa?

| Yang diubah | Tempatnya |
|---|---|
| Teks, pengalaman, pendidikan, keahlian, kontak | `src/isi.js` |
| Instagram | Username ke `instagram` di `src/isi.js`, tanpa @ |
| Tambah skill | Logo SVG ke `public/logos/` (cari di [simpleicons.org](https://simpleicons.org)), lalu tambah satu baris di `keahlian` di `src/isi.js` |
| Kata kunci pengalaman, pendidikan, dan pekerjaan | `tag` di `src/isi.js`, paling banyak 4 |
| Penjelasan pekerjaan di balik "Details" | `tempat`, `poin`, dan `tiket` di `src/isi.js` |
| Proyek GitHub | Screenshot 960 x 600 ke `public/projects/`, lalu tambah di `proyek` di `src/isi.js` |
| Foto muka di hero | Gambar ke `public/photos/`, lalu isi `foto: '/photos/dimas.jpg'` di `profil` di `src/isi.js` |
| Maskot | Gambarnya di `src/components/Maskot.jsx`. Kata-katanya di `kataMaskot` di `src/isi.js`, ukurannya `--lebar` di `.pojok` di `src/App.css` |
| Foto sertifikat | Gambar ke `public/certificates/`, lalu isi `foto: '/certificates/nama.webp'` di `src/isi.js`. Enam pertama selalu tampil, sisanya di balik "Show all" |
| Link verifikasi sertifikat | Isi `tautan: 'https://...'` di `src/isi.js` |
| Tambah foto pekerjaan | Gambar ke `public/photos/`, lalu isi `foto` di `src/isi.js` (contohnya ada di sana) |
| Tambah cerita pekerjaan | Isi `tiket` di `src/isi.js` (contohnya ada di sana) |
| Font | Link Google Fonts di `index.html`, lalu `--head` (judul), `--mono` (angka dan terminal), dan `body` (teks biasa) di `src/App.css` |
| Warna tulisan, kartu, dan aksen | Bagian `:root` di `src/App.css` |
| Warna pemandangan tiap bagian | `--lantai` dan `--kabut` di bagian "Latar", `src/App.css` |
| Warna navbar | `barColor`, `textColor`, `highlightColor` di `src/App.jsx` |
| Jauhnya gerakan parallax | `--jauh` di `src/animasi.css`: `.jauh`, `.sedang`, `.dekat` untuk pemandangan, sisanya untuk judul dan isi |
| Kecepatan scroll halus | Di `src/hooks.js`: `110` untuk roda mouse, `1200` untuk klik menu (milidetik) |
| Bentuk pemandangan | `PEMANDANGAN` di `src/components/Latar.jsx` |
| Pemandangan yang dipakai satu bagian | `pemandangan` pada `<Bagian>` di file bagiannya |
| Baris di terminal pembuka | `BARIS` di `src/components/Pembuka.jsx`. Nama dan posisinya ikut `profil` di `src/isi.js` |
| Lama pembuka | `--pembuka` di `src/animasi.css`. Jeda hero ikut sendiri. Waktu tiap baris ada di `BARIS` |
| Banyaknya hujan | `jumlah` di `src/components/Hujan.jsx` |
| Seringnya petir | `JEDA_PETIR` di `src/components/Hujan.jsx` |
| Warna hujan dan petir | `.tirai-hujan`, `.kilat`, dan `.kilau` di `src/App.css` |
| Logo | `public/logo.svg` |

### Menambah bagian baru

1. Buat file di `src/bagian/`, contoh paling sederhana ada di `Sertifikat.jsx`. Bungkus dengan `<Bagian id="..." pemandangan="...">`, nama pemandangannya ada di `src/components/Latar.jsx`.
2. Pasang di `src/App.jsx`, di dalam `<main>`.
3. Kalau perlu masuk navbar, tambahkan ke `MENU` di `src/App.jsx`. `href` harus sama dengan `id` tadi.

## Hati-hati

- Semua file di `public/` bisa dibuka siapa saja setelah website online. Tutup nomor KTP, tanggal lahir, nomor registrasi, kode verifikasi, dan QR di sertifikat.
- `id` pekerjaan (`server`, `cctv`, `network`, `devices`) dipakai oleh gambar rak server di hero. Kalau diganti, `npm test` akan gagal.
