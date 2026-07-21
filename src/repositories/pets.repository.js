import mongoose from 'mongoose';
import { PetModel } from '../models/pet.model.js';

export async function getAllPets() {
  return PetModel.find().select('-createdAt -updatedAt').lean();
}

export async function getPetById(id) {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return null;
  }

  return PetModel.findById(id).select('-createdAt -updatedAt').lean();
}

export async function createPet(data) {
  const { name, species, breed, age, status } = data;

  const pet = await PetModel.create({ name, species, breed, age, status });

  return {
    _id: pet._id,
    name: pet.name,
    species: pet.species,
    breed: pet.breed,
    age: pet.age,
    status: pet.status,
  };
}

export async function updatePetById(id, data) {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return null;
  }

  const { name, species, breed, age, status } = data;

  return PetModel.findByIdAndUpdate(
    id,
    { name, species, breed, age, status },
    { returnDocument: 'after', runValidators: true }
  )
    .select('-createdAt -updatedAt')
    .lean();
}

export async function deletePetById(id) {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return null;
  }

  return PetModel.findByIdAndDelete(id).select('-createdAt -updatedAt').lean();
}
