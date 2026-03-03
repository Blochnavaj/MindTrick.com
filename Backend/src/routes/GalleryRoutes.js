 import express from "express";
import upload from "../middleware/upload.js";

import {
  addGalleryImages,
  getAllGalleryImages,
  deleteGalleryImage,
} from "../controllers/GalleryController.js";

const router = express.Router();

router.post("/upload", upload.array("images", 10), addGalleryImages);
router.get("/all", getAllGalleryImages);
router.delete("/delete/:id", deleteGalleryImage);

export default router;