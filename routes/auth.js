import express from 'express';
import { login, register, logout } from '../controllers/authController.js';
import { refreshToken } from '../controllers/refreshController.js';

const router = express.Router();

// Register a new user
router.post('/register', register);

// Login and get access + refresh tokens
router.post('/login', login);

// Logout (invalidate refresh token)
router.post('/logout', logout);

// Refresh access token using refresh token
router.post('/refresh-token', refreshToken);

export default router;