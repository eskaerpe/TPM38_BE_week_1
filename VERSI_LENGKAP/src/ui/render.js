import { formatDate, formatRupiah } from '../utils/helpers.js';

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
export function renderPlants(tbody, plants, handlers) {
	tbody.replaceChildren();

	if (plants.length === 0) {
		tbody.append(createMessageRow('Belum ada tanaman yang cocok. Tambahkan lewat form di atas.', 'empty'));
		return;
	}

	plants
		.map(function (plant) {
			return createRow(plant, handlers);
		})
		.forEach(function (row) {
			tbody.append(row);
		});
}

// Tampilkan teks loading selagi data belum siap.
export function renderLoading(tbody) {
	tbody.replaceChildren(createMessageRow('Memuat data tanaman...', 'empty'));
}

// Tulis pesan error di bawah setiap input yang salah.
// Template literal dipakai untuk menyusun selector sesuai nama field.
export function showFieldErrors(form, errors) {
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
export function clearFieldErrors(form) {
	form.querySelectorAll('[data-error-for]').forEach(function (el) {
		el.textContent = '';
	});

	form.querySelectorAll('[aria-invalid]').forEach(function (el) {
		el.removeAttribute('aria-invalid');
	});
}

// Tulis pesan status di bawah form.
// data-type dipakai CSS untuk mengubah warna sesuai jenis pesan.
export function setStatus(el, message, type = 'info') {
	el.textContent = message;
	el.dataset.type = type;
}

// Tulis ringkasan jumlah data di atas tabel.
export function updateSummary(el, info) {
	const { total, shown } = info;

	if (shown === total) {
		el.textContent = `${total} tanaman tercatat`;
		return;
	}

	el.textContent = `Menampilkan ${shown} dari ${total} tanaman`;
}
