// Semua data tanaman disimpan di array ini.
// Karena hanya di memori, isinya hilang kalau halaman di-refresh.
const plants = [];

// Fungsi bantuan untuk membuat jeda.
// Promise akan selesai setelah setTimeout habis, inilah yang membuat await menunggu.
function delay(ms) {
	return new Promise(function (resolve) {
		setTimeout(resolve, ms);
	});
}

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

// Ambil salinan daftar tanaman.
// Salinan dipakai supaya kode tampilan tidak bisa mengubah array asli secara langsung.
export function getPlants() {
	return [...plants];
}

// Cari satu tanaman berdasarkan id.
// Hasilnya undefined kalau id tidak ditemukan.
export function findPlant(id) {
	return plants.find(function (plant) {
		return plant.id === id;
	});
}

// Tambah satu tanaman baru ke akhir array.
// Spread (...) menggabungkan id baru dengan semua field dari form.
export function addPlant(data) {
	const plant = { id: createId(), ...data };
	plants.push(plant);
	return plant;
}

// Ini untuk update satu row data.
// findIndex mencari posisi tanaman di dalam array.
// Spread dipakai supaya field lama yang tidak diubah tetap ada.
export function updatePlant(id, data) {
	const index = plants.findIndex(function (plant) {
		return plant.id === id;
	});

	if (index === -1) {
		return null;
	}

	plants[index] = { ...plants[index], ...data };
	return plants[index];
}

// Ini untuk hapus satu row data.
// splice(index, 1) membuang 1 item mulai dari posisi index.
export function deletePlant(id) {
	const index = plants.findIndex(function (plant) {
		return plant.id === id;
	});

	if (index === -1) {
		return false;
	}

	plants.splice(index, 1);
	return true;
}

// Isi array dengan data contoh saat aplikasi pertama kali dibuka.
export function seedPlants(items) {
	plants.push(...items);
}

// Simulasi mengambil data dari server.
// await delay membuat prosesnya terasa seperti request jaringan yang butuh waktu.
export async function loadPlants() {
	await delay(600);

	return [
		{ id: createId(), nama: 'Monstera Deliciosa', harga: 150000, kategori: 'Indoor', tanggal: '2026-12-10' },
		{ id: createId(), nama: 'Lidah Mertua', harga: 85000, kategori: 'Indoor', tanggal: '2026-12-15' },
		{ id: createId(), nama: 'Lavender', harga: 45000, kategori: 'Outdoor', tanggal: '2026-12-08' },
	];
}

// Simulasi menyimpan data ke server.
// Parameter kedua memakai nilai default supaya fungsi tetap bisa dipanggil tanpa opsi.
export async function savePlant(data, options = {}) {
	const { shouldFail = false } = options;

	await delay(800);

	// throw menghentikan proses normal dan memindahkan alur ke blok catch di app.js.
	if (shouldFail) {
		throw new Error('Simulasi gagal menyimpan data. Silakan coba lagi.');
	}

	return data;
}
