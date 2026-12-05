import { createId } from '../utils/helpers.js';

// Semua data tanaman disimpan di array ini.
// Karena hanya di memori, isinya hilang kalau halaman di-refresh.
const plants = [];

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
