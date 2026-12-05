# Koleksi Tanaman Hias

Mini Project 1 Back End (TPM38) — aplikasi web interaktif untuk mencatat koleksi tanaman hias. Dibuat dengan HTML, CSS, dan Vanilla JavaScript (ES Modules) tanpa framework.

## Tema

Koleksi Tanaman Hias: pengguna mencatat nama tanaman, harga, kategori (Indoor, Outdoor, Sukulen, Herbal), dan tanggal perawatan berikutnya. Data disimpan sementara di memori (array of objects).

## Fitur

- Form dengan empat tipe input: teks, angka, select, dan date, lengkap dengan label.
- Validasi per field dengan pesan error di bawah input.
- Daftar tanaman dirender dinamis lewat DOM (`createElement`, `textContent`), tanpa `innerHTML` dari input pengguna.
- Tambah, edit, dan hapus data in-memory.
- Pencarian berdasarkan nama atau kategori.
- Simulasi asynchronous (`async/await` + `setTimeout`) untuk memuat data awal dan menyimpan data, dengan status loading dan `try...catch`.
- Checkbox "Simulasikan gagal simpan" untuk mendemokan penanganan error saat penyimpanan.
- State kosong saat pencarian tidak menemukan hasil.

## Struktur Folder

Ada dua versi proyek dengan perilaku yang sama.

**VERSI_LENGKAP** — modular penuh, mengikuti struktur folder yang direkomendasikan:

```
VERSI_LENGKAP/
├── index.html
├── css/
│   └── style.css
├── src/
│   ├── data/
│   │   └── state.js
│   ├── utils/
│   │   ├── helpers.js
│   │   └── asyncSim.js
│   ├── ui/
│   │   └── render.js
│   └── app.js
└── .gitignore
```

- `src/data/state.js` — state aplikasi dan operasi CRUD.
- `src/utils/helpers.js` — format Rupiah/tanggal, generator id, validasi form.
- `src/utils/asyncSim.js` — simulasi delay dengan Promise dan `setTimeout`.
- `src/ui/render.js` — semua manipulasi DOM.
- `src/app.js` — penghubung event form, state, dan render.

**VERSI_SIMPLE** — tanpa folder `data/`, `utils/`, dan `ui/`; semua logika ada di dua modul:

```
VERSI_SIMPLE/
├── index.html
├── css/
│   └── style.css
└── src/
    ├── store.js
    └── app.js
```

- `src/store.js` — state, CRUD, format, validasi, dan simulasi async.
- `src/app.js` — manipulasi DOM dan event handler.

## Gaya Penulisan Kode

Proyek ini sengaja ditulis dengan aturan yang sama di kedua versi, supaya mudah dibaca pemula:

- Indentasi memakai 1 tab (setara 4 spasi).
- Semua fungsi memakai `function` biasa, bukan arrow function, supaya bentuknya mirip materi dasar JavaScript.
- Setiap blok kode diberi komentar singkat: apa fungsinya dan kenapa ditulis begitu.
- Nama variabel memakai istilah yang dekat dengan form (`nama`, `harga`, `kategori`), sedangkan istilah teknis tetap bahasa Inggris (`state`, `render`, `validate`).

## Cara Menjalankan

Aplikasi memakai ES Modules (`import` / `export`), jadi **wajib** lewat local server. Membuka `index.html` dengan double-click (`file://`) membuat browser memblokir modul dan form tidak berfungsi.

Pilih **satu** cara di bawah. Perintah dijalankan dari dalam folder versi yang dipakai (`VERSI_SIMPLE` atau `VERSI_LENGKAP`).

### 1. Live Server (VS Code)

1. Buka folder versi di VS Code.
2. Install ekstensi **Live Server** (Ritwick Dey).
3. Klik kanan `index.html` → **Open with Live Server**.

Browser terbuka di `http://127.0.0.1:5500`.

### 2. Python

```bash
cd VERSI_SIMPLE
python3 -m http.server 5500
```

Buka `http://localhost:5500`. Windows: ganti `python3` dengan `py`.

### 3. Node.js

```bash
cd VERSI_SIMPLE        # atau: cd VERSI_LENGKAP
npx serve .
```

Buka URL yang dicetak di terminal, misalnya `http://localhost:3000`. Port bisa berbeda kalau `3000` sedang dipakai.

Tidak perlu `npm install` atau `package.json`; `npx` mengunduh `serve` saat pertama dijalankan. Perintahnya sama untuk kedua versi.

### Hentikan server

`Ctrl + C` di terminal server.

### Cek berhasil

Tabel menampilkan tiga tanaman contoh, dan URL tetap di `http://localhost:...` setelah menekan **Tambah tanaman**. Kalau URL berubah jadi `index.html?nama=...`, halaman dibuka lewat `file://`; lihat **Troubleshooting**.

## Alur Uji Cepat

1. Halaman menampilkan status "Memuat data contoh..." lalu tiga tanaman contoh.
2. Submit form kosong: muncul pesan error di setiap field.
3. Isi form valid lalu submit: status "Menyimpan..." tampil, data masuk ke tabel.
4. Klik **Edit** pada salah satu baris, ubah harga, simpan.
5. Centang "Simulasikan gagal simpan" lalu submit: muncul pesan error dari blok `catch`.
6. Klik **Hapus**, konfirmasi, baris hilang.
7. Ketik kata kunci di kolom pencarian: tabel terfilter.

## Troubleshooting

**Klik "Tambah tanaman" tapi tidak terjadi apa-apa, URL berubah jadi `index.html?nama=&harga=&kategori=&tanggal=`, dan DevTools menampilkan CORS error.**

Itu tanda `index.html` dibuka lewat `file://` (double-click), bukan lewat local server. Browser memblokir `import` pada ES Modules untuk protokol `file:`, sehingga `app.js` gagal dimuat, handler `submit` tidak pernah terpasang, dan tombol submit jatuh ke perilaku bawaan form HTML (mengirim data ke URL).

Solusinya jalankan lewat local server seperti pada bagian **Cara Menjalankan**. Kalau tetap dibuka lewat `file://`, halaman sekarang menampilkan peringatan di atas form.

Perilaku yang benar: setelah submit, data muncul sebagai baris baru di tabel "Daftar tanaman" dan URL tetap `http://localhost:5500/`. URL **tidak** boleh berisi data form.
