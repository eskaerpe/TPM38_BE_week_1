// Buat id unik sederhana dari waktu sekarang ditambah angka acak.
export function createId() {
	return 'plant-' + Date.now() + '-' + Math.floor(Math.random() * 10000);
}

// Ubah angka jadi format Rupiah, contoh 150000 menjadi "Rp 150.000".
export function formatRupiah(value) {
	return new Intl.NumberFormat('id-ID', {
		style: 'currency',
		currency: 'IDR',
		maximumFractionDigits: 0,
	}).format(value);
}

// Ubah tanggal "2026-12-10" jadi "10 Des 2026" supaya lebih mudah dibaca.
export function formatDate(isoDate) {
	if (!isoDate) {
		return '-';
	}

	// Tambahan T00:00:00 membuat tanggal dibaca sebagai waktu lokal, bukan UTC.
	const date = new Date(isoDate + 'T00:00:00');

	// Kalau tanggal tidak valid, tampilkan "-" daripada "Invalid Date".
	if (Number.isNaN(date.getTime())) {
		return '-';
	}

	return new Intl.DateTimeFormat('id-ID', {
		day: 'numeric',
		month: 'short',
		year: 'numeric',
	}).format(date);
}

// Validasi isi form.
// Hasilnya object berisi pesan error per field.
// Kalau object-nya kosong, artinya semua input sudah valid.
export function validatePlant(data) {
	// Destructuring dengan nilai default, jadi aman kalau ada field yang belum diisi.
	const { nama = '', harga = 0, kategori = '', tanggal = '' } = data;
	const errors = {};

	if (!nama.trim() || nama.trim().length < 2) {
		errors.nama = 'Nama tanaman minimal 2 karakter.';
	}

	// Number.isNaN menangkap input yang sama sekali bukan angka.
	const price = Number(harga);
	if (!harga || Number.isNaN(price) || price <= 0) {
		errors.harga = 'Harga harus berupa angka lebih dari 0.';
	}

	if (!kategori) {
		errors.kategori = 'Pilih salah satu kategori.';
	}

	if (!tanggal) {
		errors.tanggal = 'Tanggal perawatan wajib diisi.';
	}

	return errors;
}
