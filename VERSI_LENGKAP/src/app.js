import {
	addPlant,
	deletePlant,
	findPlant,
	getPlants,
	seedPlants,
	updatePlant,
} from './data/state.js';
import { validatePlant } from './utils/helpers.js';
import { loadPlants, savePlant } from './utils/asyncSim.js';
import {
	clearFieldErrors,
	renderLoading,
	renderPlants,
	setStatus,
	showFieldErrors,
	updateSummary,
} from './ui/render.js';

// Kumpulan elemen HTML yang dipakai terus-menerus.
// Disimpan di variabel supaya tidak perlu query ulang setiap kali.
const form = document.querySelector('#plant-form');
const listBody = document.querySelector('#plant-list');
const summary = document.querySelector('#summary');
const statusEl = document.querySelector('#form-status');
const searchInput = document.querySelector('#search');
const submitBtn = document.querySelector('#submit-btn');
const cancelBtn = document.querySelector('#cancel-btn');
const simulateError = document.querySelector('#simulate-error');

// null berarti form sedang dipakai untuk menambah data baru.
// Kalau berisi id, artinya form sedang dalam mode edit.
let editingId = null;

// Ambil isi form lalu ubah tipenya sesuai kebutuhan.
// Number() dipakai karena value dari input selalu berupa teks.
function getFormData() {
	return {
		nama: form.elements.nama.value.trim(),
		harga: Number(form.elements.harga.value),
		kategori: form.elements.kategori.value,
		tanggal: form.elements.tanggal.value,
	};
}

// Baca data dari state, saring sesuai kata kunci, lalu gambar ulang tabel.
function renderList() {
	const plants = getPlants();
	const keyword = searchInput.value.trim().toLowerCase();

	// Kalau kolom pencarian kosong, semua data ditampilkan.
	const filtered = keyword
		? plants.filter(function (plant) {
			return plant.nama.toLowerCase().includes(keyword) || plant.kategori.toLowerCase().includes(keyword);
		})
		: plants;

	renderPlants(listBody, filtered, { onEdit: startEdit, onDelete: removePlant });
	updateSummary(summary, { total: plants.length, shown: filtered.length });
}

// Kembalikan form ke kondisi tambah data.
function resetForm() {
	form.reset();
	clearFieldErrors(form);
	editingId = null;
	submitBtn.textContent = 'Tambah tanaman';
	cancelBtn.hidden = true;
}

// Isi form dengan data tanaman yang mau diedit.
// Id-nya disimpan di editingId supaya saat submit tahu baris mana yang diubah.
function startEdit(id) {
	const plant = findPlant(id);

	if (!plant) {
		return;
	}

	// Destructuring: ambil field dari object supaya tidak menulis plant.nama terus.
	const { nama, harga, kategori, tanggal } = plant;
	form.elements.nama.value = nama;
	form.elements.harga.value = harga;
	form.elements.kategori.value = kategori;
	form.elements.tanggal.value = tanggal;

	editingId = id;
	submitBtn.textContent = 'Simpan perubahan';
	cancelBtn.hidden = false;
	form.elements.nama.focus();
}

// Hapus satu row data setelah user setuju lewat confirm().
function removePlant(id) {
	const plant = findPlant(id);

	if (!plant) {
		return;
	}

	if (!window.confirm(`Hapus "${plant.nama}" dari daftar?`)) {
		return;
	}

	deletePlant(id);

	// Kalau yang dihapus sedang diedit, form harus direset.
	if (editingId === id) {
		resetForm();
	}

	renderList();
	setStatus(statusEl, `"${plant.nama}" dihapus.`, 'success');
}

// Kunci tombol submit selama proses simpan berjalan.
function setBusy(busy) {
	submitBtn.disabled = busy;

	if (busy) {
		submitBtn.textContent = 'Menyimpan...';
		return;
	}

	submitBtn.textContent = editingId ? 'Simpan perubahan' : 'Tambah tanaman';
}

// Alur utama saat tombol submit ditekan.
async function handleSubmit(event) {
	event.preventDefault();
	clearFieldErrors(form);

	const data = getFormData();
	const errors = validatePlant(data);

	// Kalau ada error, tampilkan pesan dan hentikan proses.
	if (Object.keys(errors).length > 0) {
		showFieldErrors(form, errors);
		setStatus(statusEl, 'Periksa kembali isian form.', 'error');
		return;
	}

	const isEditing = editingId !== null;
	setBusy(true);
	setStatus(statusEl, isEditing ? 'Menyimpan perubahan...' : 'Menyimpan tanaman...', 'loading');

	// try berisi proses normal, catch menangkap error, finally selalu dijalankan.
	try {
		await savePlant(data, { shouldFail: simulateError.checked });

		if (isEditing) {
			updatePlant(editingId, data);
		} else {
			addPlant(data);
		}

		resetForm();
		renderList();
		setStatus(statusEl, isEditing ? 'Perubahan tersimpan.' : 'Tanaman ditambahkan.', 'success');
	} catch (error) {
		setStatus(statusEl, error.message, 'error');
	} finally {
		setBusy(false);
	}
}

// Batalkan mode edit tanpa menyimpan apa pun.
function handleCancel() {
	resetForm();
	setStatus(statusEl, 'Edit dibatalkan.', 'info');
}

// Muat data contoh saat halaman pertama kali dibuka.
async function init() {
	renderLoading(listBody);
	setStatus(statusEl, 'Memuat data contoh...', 'loading');

	try {
		const items = await loadPlants();
		seedPlants(items);
		renderList();
		setStatus(statusEl, '', 'info');
	} catch (error) {
		setStatus(statusEl, `Gagal memuat data: ${error.message}`, 'error');
		renderList();
	}
}

// Hubungkan elemen HTML dengan fungsi yang sudah dibuat di atas.
form.addEventListener('submit', handleSubmit);
searchInput.addEventListener('input', renderList);
cancelBtn.addEventListener('click', handleCancel);

init();
