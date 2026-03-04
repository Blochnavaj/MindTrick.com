import express from "express";
import {
  saveGallerySettings,
  getGallerySettings,
} from "../controllers/GallerySettingsController.js";

const router = express.Router();

router.post("/save", saveGallerySettings);
router.get("/", getGallerySettings);

export default router;