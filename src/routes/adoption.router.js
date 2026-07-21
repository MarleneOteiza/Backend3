import { Router } from 'express';
import {
  getPets,
  getPet,
  createNewPet,
  updatePet,
  deletePet,
  adoptPet,
} from '../controllers/pets.controller.js';

const router = Router();

router.get('/', getPets);
router.get('/:pid', getPet);
router.post('/', createNewPet);
router.put('/:pid', updatePet);
router.delete('/:pid', deletePet);
router.put('/:pid/adopt', adoptPet);

export default router;
