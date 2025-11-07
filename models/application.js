import mongoose, { Types } from "mongoose";

const applicationSchema = new mongoose.Schema({
    job: {
        Type: mongoose.Schema.Types.ObjectId,
        ref: "Job",
        required: true
    },
    applicant: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }
}, { timestamps: true });

const Application = mongoose.model("Application", applicationSchema);

export default Application;