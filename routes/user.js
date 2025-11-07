import express from 'express';
import { getAllUsers } from '../controllers/userController.js';
import { authenticateUser } from '../middleware/authMiddleware.js';
import { authorizeAdmin } from '../middleware/roleMiddleware.js';

const router = express.Router();

// Route to get all users (Admin only)
router.get('/',authenticateUser, authorizeAdmin,  getAllUsers);

export default router;