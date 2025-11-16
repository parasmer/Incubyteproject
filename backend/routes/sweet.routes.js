import express from 'express';
import {
  createSweet,
  getAllSweets,
  searchSweets,
  getSweetById,
  updateSweet,
  deleteSweet,
  purchaseSweet,
  restockSweet,
} from '../controllers/sweet.controller.js';
import { authenticate } from '../middleware/auth.middleware.js';
import { isAdmin } from '../middleware/auth.middleware.js';

const router = express.Router();

// All routes require authentication
router.use(authenticate);

// Public routes (authenticated users)
router.get('/', getAllSweets);
router.get('/search', searchSweets);
router.get('/:id', getSweetById);
router.post('/:id/purchase', purchaseSweet);

// Admin only routes
router.post('/', isAdmin, createSweet);
router.put('/:id', isAdmin, updateSweet);
router.delete('/:id', isAdmin, deleteSweet);
router.post('/:id/restock', isAdmin, restockSweet);

export default router;

