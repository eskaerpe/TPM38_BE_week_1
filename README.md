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
├── .gitignore
└── package.json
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


## Alur Uji Cepat

1. Halaman menampilkan status "Memuat data contoh..." lalu tiga tanaman contoh.
2. Submit form kosong: muncul pesan error di setiap field.
3. Isi form valid lalu submit: status "Menyimpan..." tampil, data masuk ke tabel.
4. Klik **Edit** pada salah satu baris, ubah harga, simpan.
5. Centang "Simulasikan gagal simpan" lalu submit: muncul pesan error dari blok `catch`.
6. Klik **Hapus**, konfirmasi, baris hilang.
7. Ketik kata kunci di kolom pencarian: tabel terfilter.
"# TPM38_BE_week_1" 
