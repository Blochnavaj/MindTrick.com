// routes/authRoutes.js
import express from "express";
import { firebaseLogin } from "../controllers/authController.js";
import { verifyFirebaseToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/firebase-login", verifyFirebaseToken, firebaseLogin);

export default router;
