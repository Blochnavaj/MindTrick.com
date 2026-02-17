import express from "express";
import { verifyFirebaseToken } from "../middleware/authMiddleware.js";
import { isAdmin } from "../middleware/isAdmin.js";

const AdminRouter = express.Router();

AdminRouter.get("/dashboard", verifyFirebaseToken, isAdmin, (req, res) => {
  res.json({ message: "Welcome Admin" });
});

export default AdminRouter;
