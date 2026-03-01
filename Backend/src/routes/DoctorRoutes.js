import express from "express";
import { getDoctor, updateDoctor } from "../controllers/DoctorController.js";
import upload from "../middleware/upload.js";

const router = express.Router();

// Get doctor
router.get("/", getDoctor);

// Update doctor (with image upload)
router.put("/", upload.single("image"), updateDoctor);

export default router;