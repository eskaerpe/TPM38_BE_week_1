export const createId = () =>
  `plant-${Date.now()}-${Math.floor(Math.random() * 10000)}`;

export const formatRupiah = (value) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(value);

export const formatDate = (isoDate) => {
  if (!isoDate) return '-';

  const date = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(date.getTime())) return '-';

  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date);
};

export const validatePlant = ({ nama = '', harga = 0, kategori = '', tanggal = '' }) => {
  const errors = {};

  if (!nama.trim() || nama.trim().length < 2) {
    errors.nama = 'Nama tanaman minimal 2 karakter.';
  }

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
};
