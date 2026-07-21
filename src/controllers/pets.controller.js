import {
  getAllPets,
  getPetById,
  createPet,
  updatePetById,
  deletePetById,
} from '../repositories/pets.repository.js';

import { createError } from '../utils/createError.js';
import { successResponse } from '../utils/apiResponse.js';

export async function getPets(req, res, next) {
  try {
    const pets = await getAllPets();

    return successResponse(res, {
      message: 'Pets retrieved successfully',
      payload: pets,
    });
  } catch (error) {
    next(error);
  }
}

export async function getPet(req, res, next) {
  try {
    const { pid } = req.params;

    const pet = await getPetById(pid);
    if (!pet) {
      return next(createError('Pet not found', 404));
    }

    return successResponse(res, {
      message: 'Pet found',
      payload: pet,
    });
  } catch (error) {
    next(error);
  }
}

export async function createNewPet(req, res, next) {
  try {
    const { name, species, breed, age, status } = req.body;

    if (!name || !species) {
      return next(createError('Name and species are required', 400));
    }

    const pet = await createPet({ name, species, breed, age, status });

    return successResponse(res, {
      statusCode: 201,
      message: 'Pet created successfully',
      payload: pet,
    });
  } catch (error) {
    next(error);
  }
}

export async function updatePet(req, res, next) {
  try {
    const { pid } = req.params;
    const { name, species, breed, age, status } = req.body;

    const pet = await updatePetById(pid, { name, species, breed, age, status });

    if (!pet) {
      return next(createError('Pet not found', 404));
    }

    return successResponse(res, {
      message: 'Pet updated successfully',
      payload: pet,
    });
  } catch (error) {
    next(error);
  }
}

export async function deletePet(req, res, next) {
  try {
    const { pid } = req.params;

    const pet = await deletePetById(pid);

    if (!pet) {
      return next(createError('Pet not found', 404));
    }

    return successResponse(res, {
      message: 'Pet deleted successfully',
      payload: pet,
    });
  } catch (error) {
    next(error);
  }
}

export async function adoptPet(req, res, next) {
  try {
    const { pid } = req.params;

    const pet = await getPetById(pid);
    if (!pet) {
      return next(createError('Pet not found', 404));
    }

    if (pet.status === 'adopted') {
      return next(createError('Pet is already adopted', 400));
    }

    const updatedPet = await updatePetById(pid, { ...pet, status: 'adopted' });

    return successResponse(res, {
      message: 'Pet adopted successfully',
      payload: updatedPet,
    });
  } catch (error) {
    next(error);
  }
}
