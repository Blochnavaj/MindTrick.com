import express from 'express';
import { createFAQ, updateFAQ, getAllFAQs, deleteFAQ } from '../controllers/FAQ.controller.js';

const router = express.Router();


router.post("/faq", createFAQ);
router.get("/faq", getAllFAQs);
router.put("/faq/:id", updateFAQ);
router.delete("/faq/:id", deleteFAQ);

export default router;