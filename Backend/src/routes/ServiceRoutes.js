import express from "express";
import {
  createService,
  getServices,
  updateService,
  deleteService,
} from "../controllers/Service.controller.js";
import upload from '../middleware/upload.js';

const servicesRouter = express.Router();

servicesRouter.post("/", upload.single("icon"), createService);
servicesRouter.get("/", getServices);
servicesRouter.put("/:id", upload.single("icon"), updateService);
servicesRouter.delete("/:id", deleteService);

export default servicesRouter;
