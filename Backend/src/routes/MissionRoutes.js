import express from "express";
import {
  getMission,
  updateMission,
} from "../controllers/MissionController.js";

import upload from "../middleware/upload.js";
 
const router = express.Router();

router.get("/", getMission);

router.put(
  "/update",
 
  upload.array("images", 20), // admin can upload up to 20 images
  updateMission
);

export default router;