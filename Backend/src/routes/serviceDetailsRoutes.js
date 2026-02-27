import express from 'express';
import { createService, updateService, deleteService, getAllServices } from '../controllers/serviceDetails.controllers.js';
import upload from '../middleware/upload.js'


const router = express.Router();

router.post("/create", upload.single("image"), createService);
router.get("/all", getAllServices);
router.put("/update/:id", upload.single("image"), updateService);
router.delete("/delete/:id", deleteService);

export default router;