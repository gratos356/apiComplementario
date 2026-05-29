import express from 'express';
const router = express.Router();
import pqrsController from '../controller/pqrs.controller.js';

// Definición de Endpoints
router.get('/', pqrsController.getPQRS);
router.get('/:id', pqrsController.getPQRSById);
router.post('/', pqrsController.createPQRS);
router.put('/:id', pqrsController.updatePQRS);
router.delete('/:id', pqrsController.deletePQRS);

export default router;