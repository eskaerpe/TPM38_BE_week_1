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

const form = document.querySelector('#plant-form');
const listBody = document.querySelector('#plant-list');
const summary = document.querySelector('#summary');
const statusEl = document.querySelector('#form-status');
const searchInput = document.querySelector('#search');
const submitBtn = document.querySelector('#submit-btn');
const cancelBtn = document.querySelector('#cancel-btn');
const simulateError = document.querySelector('#simulate-error');

let editingId = null;

const getFormData = () => ({
  nama: form.elements.nama.value.trim(),
  harga: Number(form.elements.harga.value),
  kategori: form.elements.kategori.value,
  tanggal: form.elements.tanggal.value,
});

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

  renderPlants(listBody, filtered, { onEdit: startEdit, onDelete: removePlant });
  updateSummary(summary, { total: plants.length, shown: filtered.length });
};

const resetForm = () => {
  form.reset();
  clearFieldErrors(form);
  editingId = null;
  submitBtn.textContent = 'Tambah tanaman';
  cancelBtn.hidden = true;
};

const startEdit = (id) => {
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
};

const removePlant = (id) => {
  const plant = findPlant(id);
  if (!plant) return;

  if (!window.confirm(`Hapus "${plant.nama}" dari daftar?`)) return;

  deletePlant(id);
  if (editingId === id) resetForm();
  renderList();
  setStatus(statusEl, `"${plant.nama}" dihapus.`, 'success');
};

const setBusy = (busy) => {
  submitBtn.disabled = busy;
  submitBtn.textContent = busy
    ? 'Menyimpan...'
    : editingId
      ? 'Simpan perubahan'
      : 'Tambah tanaman';
};

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  clearFieldErrors(form);

  const data = getFormData();
  const errors = validatePlant(data);

  if (Object.keys(errors).length > 0) {
    showFieldErrors(form, errors);
    setStatus(statusEl, 'Periksa kembali isian form.', 'error');
    return;
  }

  const isEditing = editingId !== null;
  setBusy(true);
  setStatus(statusEl, isEditing ? 'Menyimpan perubahan...' : 'Menyimpan tanaman...', 'loading');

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
});

searchInput.addEventListener('input', renderList);

cancelBtn.addEventListener('click', () => {
  resetForm();
  setStatus(statusEl, 'Edit dibatalkan.', 'info');
});

const init = async () => {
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
};

init();
