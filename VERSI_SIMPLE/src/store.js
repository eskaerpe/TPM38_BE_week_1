const plants = [];
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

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

export const getPlants = () => [...plants];

export const findPlant = (id) => plants.find((plant) => plant.id === id);

export const addPlant = (data) => {
  const plant = { id: createId(), ...data };
  plants.push(plant);
  return plant;
};

export const updatePlant = (id, data) => {
  const index = plants.findIndex((plant) => plant.id === id);
  if (index === -1) return null;

  plants[index] = { ...plants[index], ...data };
  return plants[index];
};

export const deletePlant = (id) => {
  const index = plants.findIndex((plant) => plant.id === id);
  if (index === -1) return false;

  plants.splice(index, 1);
  return true;
};

export const seedPlants = (items) => {
  plants.push(...items);
};

export const loadPlants = async () => {
  await delay(600);

  return [
    { id: createId(), nama: 'Monstera Deliciosa', harga: 150000, kategori: 'Indoor', tanggal: '2026-12-10' },
    { id: createId(), nama: 'Lidah Mertua', harga: 85000, kategori: 'Indoor', tanggal: '2026-12-15' },
    { id: createId(), nama: 'Lavender', harga: 45000, kategori: 'Outdoor', tanggal: '2026-12-08' },
  ];
};

export const savePlant = async (data, { shouldFail = false } = {}) => {
  await delay(800);

  if (shouldFail) {
    throw new Error('Simulasi gagal menyimpan data. Silakan coba lagi.');
  }

  return data;
};
