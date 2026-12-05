import { formatDate, formatRupiah } from '../utils/helpers.js';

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

export const renderPlants = (tbody, plants, handlers) => {
  tbody.replaceChildren();

  if (plants.length === 0) {
    tbody.append(createMessageRow('Belum ada tanaman yang cocok. Tambahkan lewat form di atas.', 'empty'));
    return;
  }

  plants
    .map((plant) => createRow(plant, handlers))
    .forEach((row) => tbody.append(row));
};

export const renderLoading = (tbody) => {
  tbody.replaceChildren(createMessageRow('Memuat data tanaman...', 'empty'));
};

export const showFieldErrors = (form, errors) => {
  Object.entries(errors).forEach(([field, message]) => {
    const errorEl = form.querySelector(`[data-error-for="${field}"]`);
    const input = form.elements[field];

    if (errorEl) errorEl.textContent = message;
    if (input) input.setAttribute('aria-invalid', 'true');
  });
};

export const clearFieldErrors = (form) => {
  form.querySelectorAll('[data-error-for]').forEach((el) => {
    el.textContent = '';
  });
  form.querySelectorAll('[aria-invalid]').forEach((el) => {
    el.removeAttribute('aria-invalid');
  });
};

export const setStatus = (el, message, type = 'info') => {
  el.textContent = message;
  el.dataset.type = type;
};

export const updateSummary = (el, { total, shown }) => {
  el.textContent =
    shown === total
      ? `${total} tanaman tercatat`
      : `Menampilkan ${shown} dari ${total} tanaman`;
};
