import { createId } from './helpers.js';

// Fungsi bantuan untuk membuat jeda.
// Promise akan selesai setelah setTimeout habis, inilah yang membuat await menunggu.
function delay(ms) {
	return new Promise(function (resolve) {
		setTimeout(resolve, ms);
	});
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
