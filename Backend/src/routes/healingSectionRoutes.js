 import express from "express";
import upload from "../middleware/upload.js";
import {
  createHealingSection,
  getHealingSections,
  deleteHealingSection,
} from "../controllers/healingSectionController.js";

const router = express.Router();

router.post("/", upload.single("image"), createHealingSection);
router.get("/", getHealingSections);
router.delete("/:id", deleteHealingSection);

export default router;