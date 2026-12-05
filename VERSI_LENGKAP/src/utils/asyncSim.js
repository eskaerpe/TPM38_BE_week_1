import { createId } from './helpers.js';

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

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
