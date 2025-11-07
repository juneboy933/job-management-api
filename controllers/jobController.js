import Job from '../models/job.js';

// Create new job post
export const createJob = async (req, res) => {
    try {
        const { title, description, salary, location } = req.body;
        const userId = req.user._id;
        const newJob = new Job({
            title,
            description,
            salary,
            location,
            user: userId,
        });
        const savedJob = await newJob.save();
        return res.status(201).json({
            success: true,
            message: 'job created successfully',
            data: savedJob,
        });
    } catch (error) {
        console.error('Error creating job:', error);
        return res.status(500).json({
            success: false,
            message: 'Internal server error',
        });
    }
}

// Get all job posts
export const getAllJobs = async (req, res) => {
    try {
        const jobs = await Job.find();
        return res.status(200).json({
            success: true,
            message: 'Jobs retrieved successfully',
            data: jobs,
        });
    } catch (error) {
        console.error('Error retrieving jobs:', error);
        return res.status(500).json({
            success: false,
            message: 'Internal server error',
        });
    }
}

// Get job post by ID
export const getJobById = async (req, res) => {
    try {
        const jobId = req.params.id;
        const job = await Job.findById(jobId);
        if(!job) {
            return res.status(404).json({
                success: false,
                message: 'Job not found',
            });
        } 
        return res.status(200).json({
            success: true,
            message: 'Job retrieved successfully',
            data: job,
        });
    } catch (error) {
        console.error('Error retrieving job:', error);
        return res.status(500).json({
            success: false,
            message: 'Internal server error',
        });
    }
}

// Delete job post by ID
export const deleteJobById = async (req, res) => {
    try {
        const jobId = req.params.id;
        const deletedJob = await Job.findByIdAndDelete(jobId);
        if(!deletedJob) {
            return res.status(404).json({
                success: false,
                message: 'Job not found',
            });
        }
        return res.status(200).json({
            success: true,
            message: 'Job deleted successfully',
            data: deletedJob,
        });
    } catch (error) {
        console.error('Error deleting job:', error);
        return res.status(500).json({
            success: false,
            message: 'Internal server error',
        });
    }
}

// Update job post by ID
export const updateJobById = async (req, res) => {
    try {
        const jobId = req.params.id;
        const updates = req.body;
        const updatedJob = await Job.findByIdAndUpdate(jobId, updates, { new: true});
        if(!updatedJob) {
            return res.status(404).json({
                success: false,
                message: 'Job not found',
            });
        }
        return res.status(200).json({
            success: true,
            message: 'Job updated successfully',
            data: updatedJob,
        });
    } catch (error) {
        console.error('Error updating job:', error);
        return res.status(500).json({
            success: false,
            message: 'Internal server error',
        });
    }
}
