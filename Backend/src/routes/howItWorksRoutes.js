import express from "express";
import {
  createSlide,
  getSlides,
  updateSlide,
  deleteSlide,
} from "../controllers/howItWorks.controller.js";
import upload  from "../middleware/upload.js";
// import {verifyFirebaseToken} from '../middleware/authMiddleware.js'

const ModeWorkRouter = express.Router();

ModeWorkRouter.post("/",  upload.single("image"), createSlide);
ModeWorkRouter.get("/", getSlides);
ModeWorkRouter.put("/:id",   upload.single("image"), updateSlide);
ModeWorkRouter.delete("/:id" ,deleteSlide);

export default ModeWorkRouter;
