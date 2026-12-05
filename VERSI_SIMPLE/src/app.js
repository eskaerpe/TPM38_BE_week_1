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

const form = document.querySelector('#plant-form');
const listBody = document.querySelector('#plant-list');
const summary = document.querySelector('#summary');
const statusEl = document.querySelector('#form-status');
const searchInput = document.querySelector('#search');
const submitBtn = document.querySelector('#submit-btn');
const cancelBtn = document.querySelector('#cancel-btn');
const simulateError = document.querySelector('#simulate-error');

let editingId = null;

const createCell = (text) => {
  const cell = document.createElement('td');
  cell.textContent = text;
  return cell;
};

const createActionButton = (label, id, className, onClick) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = className;
  button.textContent = label;
  button.addEventListener('click', () => onClick(id));
  return button;
};

const createRow = ({ id, nama, harga, kategori, tanggal }, { onEdit, onDelete }) => {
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
};

const createMessageRow = (text, className) => {
  const row = document.createElement('tr');
  const cell = document.createElement('td');
  cell.colSpan = 5;
  cell.className = className;
  cell.textContent = text;
  row.append(cell);
  return row;
};

const renderPlants = (plants, handlers) => {
  listBody.replaceChildren();

  if (plants.length === 0) {
    listBody.append(createMessageRow('Belum ada tanaman yang cocok. Tambahkan lewat form di atas.', 'empty'));
    return;
  }

  plants
    .map((plant) => createRow(plant, handlers))
    .forEach((row) => listBody.append(row));
};

const renderLoading = () => {
  listBody.replaceChildren(createMessageRow('Memuat data tanaman...', 'empty'));
};

const renderList = () => {
  const plants = getPlants();
  const keyword = searchInput.value.trim().toLowerCase();

  const filtered = keyword
    ? plants.filter(
        ({ nama, kategori }) =>
          nama.toLowerCase().includes(keyword) ||
          kategori.toLowerCase().includes(keyword),
      )
    : plants;

  renderPlants(filtered, { onEdit: startEdit, onDelete: removePlant });

  summary.textContent =
    filtered.length === plants.length
      ? `${plants.length} tanaman tercatat`
      : `Menampilkan ${filtered.length} dari ${plants.length} tanaman`;
};

const showFieldErrors = (errors) => {
  Object.entries(errors).forEach(([field, message]) => {
    const errorEl = form.querySelector(`[data-error-for="${field}"]`);
    const input = form.elements[field];

    if (errorEl) errorEl.textContent = message;
    if (input) input.setAttribute('aria-invalid', 'true');
  });
};

const clearFieldErrors = () => {
  form.querySelectorAll('[data-error-for]').forEach((el) => {
    el.textContent = '';
  });
  form.querySelectorAll('[aria-invalid]').forEach((el) => {
    el.removeAttribute('aria-invalid');
  });
};

const setStatus = (message, type = 'info') => {
  statusEl.textContent = message;
  statusEl.dataset.type = type;
};

const getFormData = () => ({
  nama: form.elements.nama.value.trim(),
  harga: Number(form.elements.harga.value),
  kategori: form.elements.kategori.value,
  tanggal: form.elements.tanggal.value,
});

const setBusy = (busy) => {
  submitBtn.disabled = busy;
  submitBtn.textContent = busy
    ? 'Menyimpan...'
    : editingId
      ? 'Simpan perubahan'
      : 'Tambah tanaman';
};

const resetForm = () => {
  form.reset();
  clearFieldErrors();
  editingId = null;
  submitBtn.textContent = 'Tambah tanaman';
  cancelBtn.hidden = true;
};

function startEdit(id) {
  const plant = findPlant(id);
  if (!plant) return;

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

function removePlant(id) {
  const plant = findPlant(id);
  if (!plant) return;

  if (!window.confirm(`Hapus "${plant.nama}" dari daftar?`)) return;

  deletePlant(id);
  if (editingId === id) resetForm();
  renderList();
  setStatus(`"${plant.nama}" dihapus.`, 'success');
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  clearFieldErrors();

  const data = getFormData();
  const errors = validatePlant(data);

  if (Object.keys(errors).length > 0) {
    showFieldErrors(errors);
    setStatus('Periksa kembali isian form.', 'error');
    return;
  }

  const isEditing = editingId !== null;
  setBusy(true);
  setStatus(isEditing ? 'Menyimpan perubahan...' : 'Menyimpan tanaman...', 'loading');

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
});

searchInput.addEventListener('input', renderList);

cancelBtn.addEventListener('click', () => {
  resetForm();
  setStatus('Edit dibatalkan.', 'info');
});

const init = async () => {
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
};

init();
