import express from 'express';
import {getBands, getBandById, postBand, putBand, deleteBand } from '../controllers/bandController.js';

const router = express.Router();

router.get('/', getBands);
router.get('/:id', getBandById);
router.post('/', postBand);
router.put('/:id', putBand);
router.delete('/:id', deleteBand);

export default router;