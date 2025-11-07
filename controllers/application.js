import { Application } from '../models/application.js';
import Job from '../models/job.js';

export const applyToJob = async (req, res) => {
    const userId = req.user.id;
    const { jobId } = req.params;

    try {
        const job = await Job.findById(jobId);
        if(!job){
            return res.status(404).json({
                success:false,
                message: "Job not found"
            });
        }
        const existingapplication = await Application.findOne({ job: jobId, applicant: userId });
        if(existingapplication) {
            return res.status(400).json({
                success: false,
                message: "You have already applied to this job"
            });
        }
        const application = new Application({
            job: jobId,
            applicant: userId,
        });
        const savedApplication = await application.save();
        return  res.status(201).json({
            success: true,
            message: "Application submitted successfully",
            data: savedApplication
        });
    } catch (error) {
        console.error("Error applying to job:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
}