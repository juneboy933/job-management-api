import express from 'express';
import { createJob, getAllJobs, getJobById, updateJobById, deleteJobById } from '../controllers/jobController.js';
import { authenticateUser } from '../middleware/authMiddleware.js';
import { authorizeAdmin } from '../middleware/roleMiddleware.js';

const router = express.Router();

// create a new job post
router.post('/',authenticateUser, createJob);

// Everyone can view all job posts and individual job posts
// get all job posts
router.get('/', getAllJobs);
// get a job post by ID
router.get('/:id', getJobById);

// Only authenticated users can update and delete job posts
// update a job post by ID
router.put('/:id', authenticateUser, updateJobById);
// delete a job post by ID
router.delete('/:id',authenticateUser,deleteJobById);

// Only admin users can delete job posts
router.delete('/admin/:id', authenticateUser, authorizeAdmin, deleteJobById);

export default router;