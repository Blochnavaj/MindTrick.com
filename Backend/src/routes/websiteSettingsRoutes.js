// routes/websiteSettingsRoutes.js

import express from "express";
import {
  getWebsiteSettings,
  updateWebsiteSettings,
} from "../controllers/websiteSettingsController.js";

const router = express.Router();

router.get("/", getWebsiteSettings);
router.put("/update", updateWebsiteSettings);

export default router;