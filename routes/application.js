import { applyToJob } from "../controllers/application";
import express from "express";
import { authenticatedUser } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/:jobId", authenticatedUser, applyToJob);

export default router;