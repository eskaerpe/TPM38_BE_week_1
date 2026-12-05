import { createId } from '../utils/helpers.js';

const plants = [];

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
