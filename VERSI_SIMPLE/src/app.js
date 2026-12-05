import {
	addPlant,
	deletePlant,
	findPlant,
	formatDate,
	formatRupiah,
	getPlants,
	loadPlants,
	savePlant,
	seedPlants,
	updatePlant,
	validatePlant,
} from './store.js';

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

// Buat satu <td> berisi teks.
// textContent dipakai, bukan innerHTML, supaya isian user tidak bisa jadi kode HTML.
function createCell(text) {
	const cell = document.createElement('td');
	cell.textContent = text;
	return cell;
}

// Buat tombol aksi (Edit atau Hapus).
// Id tanaman disimpan lewat closure supaya tombol tahu baris mana yang dipilih.
function createActionButton(label, id, className, onClick) {
	const button = document.createElement('button');
	button.type = 'button';
	button.className = className;
	button.textContent = label;
	button.addEventListener('click', function () {
		onClick(id);
	});
	return button;
}

// Susun satu <tr> dari satu object tanaman.
// Destructuring dipakai untuk mengambil field yang dibutuhkan saja.
function createRow(plant, handlers) {
	const { id, nama, harga, kategori, tanggal } = plant;
	const { onEdit, onDelete } = handlers;
	const row = document.createElement('tr');

	const actions = document.createElement('td');
	actions.className = 'actions-cell';
	actions.append(
		createActionButton('Edit', id, 'link-btn', onEdit),
		createActionButton('Hapus', id, 'link-btn danger', onDelete),
	);

	row.append(
		createCell(nama),
		createCell(kategori),
		createCell(formatRupiah(harga)),
		createCell(formatDate(tanggal)),
		actions,
	);

	return row;
}

// Baris pesan yang memenuhi seluruh kolom tabel.
// Dipakai untuk kondisi kosong dan kondisi loading.
function createMessageRow(text, className) {
	const row = document.createElement('tr');
	const cell = document.createElement('td');
	cell.colSpan = 5;
	cell.className = className;
	cell.textContent = text;
	row.append(cell);
	return row;
}

// Tampilkan daftar tanaman ke tabel.
// replaceChildren mengosongkan tabel dulu supaya hasil lama tidak menumpuk.
function renderPlants(plants, handlers) {
	listBody.replaceChildren();

	if (plants.length === 0) {
		listBody.append(createMessageRow('Belum ada tanaman yang cocok. Tambahkan lewat form di atas.', 'empty'));
		return;
	}

	plants
		.map(function (plant) {
			return createRow(plant, handlers);
		})
		.forEach(function (row) {
			listBody.append(row);
		});
}

// Tampilkan teks loading selagi data belum siap.
function renderLoading() {
	listBody.replaceChildren(createMessageRow('Memuat data tanaman...', 'empty'));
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

	renderPlants(filtered, { onEdit: startEdit, onDelete: removePlant });
	updateSummary(plants.length, filtered.length);
}

// Tulis pesan error di bawah setiap input yang salah.
// Template literal dipakai untuk menyusun selector sesuai nama field.
function showFieldErrors(errors) {
	Object.keys(errors).forEach(function (field) {
		const errorEl = form.querySelector(`[data-error-for="${field}"]`);
		const input = form.elements[field];

		if (errorEl) {
			errorEl.textContent = errors[field];
		}

		if (input) {
			input.setAttribute('aria-invalid', 'true');
		}
	});
}

// Hapus semua pesan error sebelum form divalidasi ulang.
function clearFieldErrors() {
	form.querySelectorAll('[data-error-for]').forEach(function (el) {
		el.textContent = '';
	});

	form.querySelectorAll('[aria-invalid]').forEach(function (el) {
		el.removeAttribute('aria-invalid');
	});
}

// Tulis pesan status di bawah form.
// data-type dipakai CSS untuk mengubah warna sesuai jenis pesan.
function setStatus(message, type = 'info') {
	statusEl.textContent = message;
	statusEl.dataset.type = type;
}

// Tulis ringkasan jumlah data di atas tabel.
function updateSummary(total, shown) {
	if (shown === total) {
		summary.textContent = `${total} tanaman tercatat`;
		return;
	}

	summary.textContent = `Menampilkan ${shown} dari ${total} tanaman`;
}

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

// Kunci tombol submit selama proses simpan berjalan.
function setBusy(busy) {
	submitBtn.disabled = busy;

	if (busy) {
		submitBtn.textContent = 'Menyimpan...';
		return;
	}

	submitBtn.textContent = editingId ? 'Simpan perubahan' : 'Tambah tanaman';
}

// Kembalikan form ke kondisi tambah data.
function resetForm() {
	form.reset();
	clearFieldErrors();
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
	setStatus(`"${plant.nama}" dihapus.`, 'success');
}

// Alur utama saat tombol submit ditekan.
async function handleSubmit(event) {
	event.preventDefault();
	clearFieldErrors();

	const data = getFormData();
	const errors = validatePlant(data);

	// Kalau ada error, tampilkan pesan dan hentikan proses.
	if (Object.keys(errors).length > 0) {
		showFieldErrors(errors);
		setStatus('Periksa kembali isian form.', 'error');
		return;
	}

	const isEditing = editingId !== null;
	setBusy(true);
	setStatus(isEditing ? 'Menyimpan perubahan...' : 'Menyimpan tanaman...', 'loading');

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
		setStatus(isEditing ? 'Perubahan tersimpan.' : 'Tanaman ditambahkan.', 'success');
	} catch (error) {
		setStatus(error.message, 'error');
	} finally {
		setBusy(false);
	}
}

// Batalkan mode edit tanpa menyimpan apa pun.
function handleCancel() {
	resetForm();
	setStatus('Edit dibatalkan.', 'info');
}

// Muat data contoh saat halaman pertama kali dibuka.
async function init() {
	renderLoading();
	setStatus('Memuat data contoh...', 'loading');

	try {
		const items = await loadPlants();
		seedPlants(items);
		renderList();
		setStatus('');
	} catch (error) {
		setStatus(`Gagal memuat data: ${error.message}`, 'error');
		renderList();
	}
}

// Hubungkan elemen HTML dengan fungsi yang sudah dibuat di atas.
form.addEventListener('submit', handleSubmit);
searchInput.addEventListener('input', renderList);
cancelBtn.addEventListener('click', handleCancel);

init();
